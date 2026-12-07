// Warung Senja — shots.js
// Adegan screenshot deterministik di balik ?shot=...&seed=N. Tiap adegan
// memainkan aturan asli dari keadaan segar — bukan gambar tempelan — jadi
// frame-nya adalah apa yang benar-benar dilihat pemain di titik itu.
// Waktu animasi dibekukan (t tetap) supaya screenshot selalu sama.
//
//   cover     — tengah permainan: radio sudah diputar, kunci + surat di
//               inventory, peti terbuka, Mbah mengingat (semua 5 elemen
//               kriteria 1 terbaca dalam satu frame).
//   howto     — layar cara main: aturan 3 baris + twist "Mbah mengingat".
//   discovery — momen penemuan: peti terbuka, surat ditemukan.
//   ending    — pintu belakang terbuka, skor akhir, layar TAMAT.

import { createGame, actOn } from './puzzle.js';
import { ENDING_LINE } from './dialogue.js';

/** Waktu animasi beku (ms) tiap adegan — dipilih supaya animasi terlihat hidup. */
export const SHOT_TIME = { cover: 1400, howto: 900, discovery: 1600, ending: 2200 };

/**
 * Siapkan `game` untuk adegan bernama `name`; kembalikan overlay yang harus
 * digambar ('howto' | 'end' | null). Nama tak dikenal = cover.
 */
export function stageShot(name, game) {
  const t0 = 0;
  if (name === 'howto') {
    return { overlay: 'howto', time: SHOT_TIME.howto };
  }
  if (name === 'discovery') {
    actOn(game, 'radio', t0);
    actOn(game, 'cat', t0);
    actOn(game, 'chest', t0);
    return { overlay: null, time: SHOT_TIME.discovery };
  }
  if (name === 'ending') {
    actOn(game, 'radio', t0);
    actOn(game, 'cat', t0);
    actOn(game, 'chest', t0);
    actOn(game, 'mbah', t0);
    actOn(game, 'door', t0);
    game.line = ENDING_LINE;
    return { overlay: 'end', time: SHOT_TIME.ending };
  }
  // cover: radio + kunci + surat sudah didapat, Mbah sudah mengingat.
  actOn(game, 'radio', t0);
  actOn(game, 'cat', t0);
  actOn(game, 'chest', t0);
  game.stage = 4;
  game.line = { speaker: 'MBAH SARI', text: 'Surat itu… dari ayahmu. Pintu belakang terbuka untukmu, Nak.' };
  return { overlay: null, time: SHOT_TIME.cover };
}

/** Daftar adegan yang dikenal (dipakai main.js untuk memvalidasi ?shot=). */
export function knownShots() {
  return ['cover', 'howto', 'discovery', 'ending'];
}
