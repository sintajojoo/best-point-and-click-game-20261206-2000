// Warung Senja — config.js
// Satu-satunya tempat angka-angka dunia game tinggal: ukuran layar, palet senja,
// posisi hotspot, skor tiap langkah puzzle, dan teks HUD. Semua modul lain membaca
// dari sini supaya satu perubahan angka tidak perlu menyentuh logika.

export const VIEW = { width: 1280, height: 720 };

export const PALETTE = {
  wallTop: '#7a3b1e',
  wallMid: '#a85a28',
  wallLow: '#c97e3a',
  floor: '#6b4423',
  floorDark: '#54341b',
  counterTop: '#8a5a2b',
  counterFront: '#5d3a1a',
  woodDark: '#4a2c12',
  lampGlow: '#ffd27a',
  duskSkyTop: '#e8632c',
  duskSkyMid: '#f2a03d',
  duskSkyLow: '#f7cf6b',
  hudBg: '#2b1a0e',
  hudLine: '#d9a05b',
  panelBg: 'rgba(43, 26, 14, 0.92)',
  textCream: '#ffe9c4',
  textGold: '#ffcf7d',
  accent: '#ffb347',
  locked: '#c0392b',
};

export const HUD = {
  timeLabel: 'WAKTU SENJA',
  timeValue: '18:42',
  clueLabel: 'PETUNJUK',
  scoreLabel: 'SKOR',
};

/** Skor yang diberikan tiap langkah puzzle, dalam urutan cerita. */
export const SCORE = {
  radio: 100,
  key: 150,
  letter: 200,
  giveLetter: 150,
  ending: 200,
};

/**
 * Hotspot yang terlihat bisa dipakai. x/y/w/h dalam koordinat logis 1280x720.
 * verb = kata kerja yang ditunjukkan kursor saat mengarah ke hotspot itu.
 */
export const HOTSPOTS = {
  radio:   { id: 'radio',   label: 'RADIO TUA',     verb: 'Dengarkan', x: 148, y: 52,  w: 168, h: 84 },
  chest:   { id: 'chest',   label: 'PETI KAYU',     verb: 'Buka',      x: 296, y: 512, w: 196, h: 80 },
  window:  { id: 'window',  label: 'JENDELA SENJA', verb: 'Lihat',     x: 972, y: 88,  w: 252, h: 296 },
  cat:     { id: 'cat',     label: 'BANTAL KUCING', verb: 'Periksa',   x: 782, y: 418, w: 132, h: 62 },
  mbah:    { id: 'mbah',    label: 'MBAH SARI',     verb: 'Bicara',    x: 408, y: 238, w: 176, h: 236 },
  door:    { id: 'door',    label: 'PINTU BELAKANG', verb: 'Buka',     x: 36,  y: 168, w: 118, h: 304 },
};

/** Urutan tombol keyboard 1..6 memilih hotspot, sesuai urutan cerita. */
export const HOTKEY_ORDER = ['radio', 'cat', 'chest', 'window', 'mbah', 'door'];

/** Slot inventory: dua objek cerita, dalam urutan didapat. */
export const INVENTORY_SLOTS = [
  { id: 'key',    name: 'Kunci Kuningan', empty: 'Belum ditemukan' },
  { id: 'letter', name: 'Surat Lusuh',    empty: 'Belum ditemukan' },
];
