// Warung Senja — audio.js
// Semua suara game, disintesis langsung dengan WebAudio — tanpa file audio,
// tanpa network. Lagu kenangan radio adalah melodi pendek nada pentatonik;
// bunyi lain (klik, gembok, lonceng penemuan, fanfare tamat) adalah osilator
// sederhana dengan envelope. AudioContext dibuat saat interaksi pertama,
// supaya browser tidak memblokirnya.

let ctx = null;
let master = null;

/** Siapkan AudioContext + master gain (dipanggil dari interaksi pertama). */
export function ensureAudio() {
  if (ctx) {
    if (ctx.state === 'suspended') void ctx.resume();
    return true;
  }
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.16;
    master.connect(ctx.destination);
    return true;
  } catch {
    return false;
  }
}

/** Satu nada: frekuensi, durasi detik, bentuk gelombang, mulai pada `when`. */
function note(freq, dur, type, when, vol = 1) {
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, when);
  gain.gain.linearRampToValueAtTime(0.9 * vol, when + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, when + dur);
  osc.connect(gain);
  gain.connect(master);
  osc.start(when);
  osc.stop(when + dur + 0.05);
}

/** Nada-nada lagu kenangan radio (pentatonik C mayor, tempo pelan). */
const TUNE = [523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 440.0, 523.25];

/** Bunyikan efek bernama `name`: tune | chime | locked | tap | fanfare. */
export function playSound(name) {
  if (!ensureAudio() || !ctx) return;
  const now = ctx.currentTime + 0.02;
  switch (name) {
    case 'tune':
      TUNE.forEach((freq, i) => {
        note(freq, 0.42, 'triangle', now + i * 0.22);
        note(freq / 2, 0.42, 'sine', now + i * 0.22, 0.4);
      });
      break;
    case 'chime':
      [880, 1108.7, 1318.5].forEach((freq, i) => note(freq, 0.5, 'sine', now + i * 0.09));
      break;
    case 'locked':
      note(140, 0.16, 'square', now, 0.5);
      note(110, 0.2, 'square', now + 0.14, 0.5);
      break;
    case 'tap':
      note(660, 0.08, 'sine', now, 0.6);
      break;
    case 'fanfare':
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => note(freq, 0.6, 'triangle', now + i * 0.13));
      note(1046.5, 1.0, 'sine', now + 0.55, 0.6);
      break;
    default:
      note(440, 0.08, 'sine', now, 0.5);
  }
}
