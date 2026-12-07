// Warung Senja — main.js
// Titik masuk game: siapkan canvas 1280x720, keadaan awal, loop gambar,
// dan masukan. Mode interaktif: klik hotspot menjawab langsung (animasi +
// dialog + suara). Mode screenshot: ?shot=cover|howto|discovery|ending&seed=N
// menyiapkan adegan lewat shots.js, membekukan waktu, lalu menandai
// window.__shotReady supaya alat screenshot tahu frame sudah jadi.

import { VIEW } from './config.js';
import { createGame, actOn } from './puzzle.js';
import { render } from './render.js';
import { attachInput } from './input.js';
import { playSound, ensureAudio } from './audio.js';
import { stageShot, knownShots } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');

canvas.width = VIEW.width;
canvas.height = VIEW.height;

let game = createGame();
const ui = { hovered: null, mx: -100, my: -100, overlay: null, t: 0 };
let frozenTime = null; // bukan null saat ?shot: waktu animasi dibekukan
let started = false; // overlay howto hilang sesudah klik pertama

function announce() {
  if (!statusEl) return;
  statusEl.textContent = `${game.line.speaker ? `${game.line.speaker}: ` : ''}${game.line.text} Petunjuk ${game.clues} dari 3. Skor ${game.score}.`;
}

function draw(now) {
  ui.t = frozenTime === null ? now : frozenTime;
  render(ctx, game, ui);
}

function frame(now) {
  draw(now);
  if (frozenTime === null) requestAnimationFrame(frame);
}

attachInput(canvas, {
  onHover(id, x, y) {
    ui.hovered = id;
    ui.mx = x;
    ui.my = y;
    if (frozenTime === null) draw(performance.now());
  },
  onActivate(id) {
    ensureAudio();
    if (!started) {
      started = true;
      ui.overlay = null;
    }
    const result = actOn(game, id, performance.now());
    if (result.sound) playSound(result.sound);
    if (result.ended) ui.overlay = 'end';
    announce();
    if (frozenTime === null) draw(performance.now());
  },
  onRestart() {
    game = createGame();
    ui.overlay = 'howto';
    started = false;
    announce();
    if (frozenTime === null) draw(performance.now());
  },
});

// Mode screenshot: ?shot=<nama>&seed=<n> menyiapkan adegan deterministik.
const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot && knownShots().includes(shot)) {
  const staged = stageShot(shot, game);
  ui.overlay = staged.overlay;
  frozenTime = staged.time;
  draw(frozenTime);
  announce();
  window.__shotReady = true;
} else {
  ui.overlay = 'howto';
  announce();
  requestAnimationFrame(frame);
}
