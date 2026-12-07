// Warung Senja — puzzle.js
// Logika puzzle cerita: radio -> kunci -> peti -> surat -> Mbah -> pintu belakang.
// Satu-satunya tempat aturan "apa boleh dilakukan kapan" tinggal. Setiap aksi
// mengembalikan satu event { line, score, sound, ... } supaya render dan audio
// tinggal menjalankannya — tidak ada logika cerita di luar file ini.
//
// Tahap: 0 baru datang, 1 radio diputar, 2 kunci ditemukan, 3 surat ditemukan,
// 4 surat diserahkan ke Mbah, 5 pintu terbuka (ending).

import { SCORE } from './config.js';
import { addItem, hasItem } from './inventory.js';
import { EVENT_LINES, MBAH_LINES, ENDING_LINE } from './dialogue.js';

/** Keadaan awal permainan. */
export function createGame() {
  return {
    stage: 0,
    score: 0,
    clues: 0,
    inventory: { key: false, letter: false },
    radioOn: false,
    chestOpen: false,
    doorOpen: false,
    ended: false,
    line: { speaker: 'MBAH SARI', text: MBAH_LINES[0] },
    flash: null, // { hotspot, until } — sorotan sesaat sesudah klik berhasil
    justFound: null, // id benda yang baru ditemukan, untuk animasi inventory
  };
}

/** Jumlah petunjuk yang sudah ditemukan (0..3): radio, kunci, surat. */
function clueCount(game) {
  return (game.radioOn ? 1 : 0) + (game.inventory.key ? 1 : 0) + (game.inventory.letter ? 1 : 0);
}

function withScore(game, points) {
  game.score += points;
  game.clues = clueCount(game);
  return game;
}

function event(game, line, extra = {}) {
  game.line = line;
  return { game, line, ...extra };
}

/**
 * Satu klik pada hotspot bernama `id`. Mengembalikan event hasil aksi:
 * baris dialog baru, skor yang bertambah, suara yang harus dibunyikan.
 */
export function actOn(game, id, now) {
  game.flash = { hotspot: id, until: now + 900 };
  switch (id) {
    case 'radio': {
      if (!game.radioOn) {
        game.radioOn = true;
        game.stage = Math.max(game.stage, 1);
        withScore(game, SCORE.radio);
        return event(game, EVENT_LINES.radioFirst, { sound: 'tune', points: SCORE.radio });
      }
      return event(game, EVENT_LINES.radioAgain, { sound: 'tune' });
    }
    case 'cat': {
      if (!game.radioOn) return event(game, EVENT_LINES.keyTooSoon, { sound: 'tap' });
      if (hasItem(game.inventory, 'key')) {
        return event(game, { speaker: 'MBAH SARI', text: 'Kucing itu namanya Kopi. Ia menjaga kunci itu sejak kecil.' }, { sound: 'tap' });
      }
      addItem(game.inventory, 'key');
      game.stage = Math.max(game.stage, 2);
      game.justFound = 'key';
      withScore(game, SCORE.key);
      return event(game, EVENT_LINES.keyFound, { sound: 'chime', points: SCORE.key });
    }
    case 'chest': {
      if (game.chestOpen) {
        return event(game, { speaker: '', text: 'Peti itu sudah terbuka. Suratnya kini ada di tanganmu.' }, { sound: 'tap' });
      }
      if (!hasItem(game.inventory, 'key')) {
        return event(game, EVENT_LINES.chestLocked, { sound: 'locked' });
      }
      game.chestOpen = true;
      addItem(game.inventory, 'letter');
      game.stage = Math.max(game.stage, 3);
      game.justFound = 'letter';
      withScore(game, SCORE.letter);
      return event(game, EVENT_LINES.chestOpen, { sound: 'chime', points: SCORE.letter });
    }
    case 'window': {
      return event(game, EVENT_LINES.windowLook, { sound: 'tap' });
    }
    case 'mbah': {
      if (game.stage === 3 && hasItem(game.inventory, 'letter')) {
        game.stage = 4;
        withScore(game, SCORE.giveLetter);
        return event(game, EVENT_LINES.letterRead, { sound: 'chime', points: SCORE.giveLetter });
      }
      if (game.stage >= 4) {
        return event(game, { speaker: 'MBAH SARI', text: MBAH_LINES[4] }, { sound: 'tap' });
      }
      if (game.stage === 0) return event(game, EVENT_LINES.mbahHint, { sound: 'tap' });
      return event(game, { speaker: 'MBAH SARI', text: MBAH_LINES[game.stage] }, { sound: 'tap' });
    }
    case 'door': {
      if (game.stage < 4) return event(game, EVENT_LINES.doorLocked, { sound: 'locked' });
      if (!game.doorOpen) {
        game.doorOpen = true;
        game.ended = true;
        game.stage = 5;
        withScore(game, SCORE.ending);
        return event(game, ENDING_LINE, { sound: 'fanfare', points: SCORE.ending, ended: true });
      }
      return event(game, EVENT_LINES.doorOpen, { sound: 'tap' });
    }
    default:
      return event(game, game.line, { sound: 'tap' });
  }
}

/** Baris dialog Mbah saat ini, menurut tahap cerita. */
export function mbahLine(game) {
  return MBAH_LINES[Math.min(game.stage, 4)];
}

/** Apakah game sudah tamat. */
export function isEnded(game) {
  return game.ended === true;
}
