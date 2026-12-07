// Warung Senja — dialogue.js
// Semua baris dialog game. Mbah Sari MENGINGAT: apa yang ia katakan berubah
// mengikuti tahap cerita (sebelum radio / sesudah radio / sesudah surat),
// jadi pemain yang mengulang percakapan tidak pernah mendengar kalimat yang sama
// untuk keadaan yang sudah lewat. Baris lain milik narator / penemuan benda.

export const SPEAKER_MBAH = 'MBAH SARI';
export const SPEAKER_YOU = 'KAMU';
export const SPEAKER_NARRATOR = '';

/**
 * Dialog Mbah menurut tahap cerita.
 * stage 0 = baru datang, 1 = radio sudah diputar, 2 = kunci ditemukan,
 * 3 = surat ditemukan (belum diserahkan), 4 = surat sudah diserahkan.
 */
export const MBAH_LINES = {
  0: 'Selamat datang, Nak. Duduklah… radio tua itu tahu di mana kuncinya.',
  1: 'Dengar lagunya? Itu lagu almarhum suamiku. Kunci terselip di bawah bantal kucing.',
  2: 'Kunci itu membuka peti di bawah meja. Di dalamnya ada yang kutunggu tiga puluh tahun.',
  3: 'Surat itu… bawa ke sini, Nak. Tanganku gemetar membacanya sendiri.',
  4: 'Dari ayahmu… katanya ia pulang lewat pintu belakang. Bukalah, Nak. Senja menunggumu.',
};

/** Baris narator / penemuan saat pemain berinteraksi dengan dunia. */
export const EVENT_LINES = {
  radioFirst: { speaker: SPEAKER_NARRATOR, text: 'Radio berderak… lalu mengalun lagu kenangan. Sebuah petunjuk tersembunyi dalam nadanya.' },
  radioAgain: { speaker: SPEAKER_NARRATOR, text: 'Lagu itu masih mengalun pelan. Mbah tersenyum sambil mengelap gelas.' },
  keyFound: { speaker: SPEAKER_YOU, text: 'Kunci Kuningan! Terselip di bawah bantal kucing, persis kata Mbah.' },
  keyTooSoon: { speaker: SPEAKER_NARRATOR, text: 'Kucing itu tidur pulas. Mbah belum memberi tahu apa yang dicari.' },
  chestLocked: { speaker: SPEAKER_NARRATOR, text: 'Peti Kayu terkunci rapat. Gembok kuningannya butuh kunci yang pas.' },
  chestOpen: { speaker: SPEAKER_YOU, text: 'Peti terbuka! Di dalamnya… sepucuk Surat Lusuh, terlipat rapi.' },
  letterRead: { speaker: SPEAKER_NARRATOR, text: 'Surat itu ditulis tangan ayahmu, tiga puluh tahun lalu: "Aku pulang lewat pintu belakang."' },
  windowLook: { speaker: SPEAKER_MBAH, text: 'Senja di sini selalu jingga, Nak. Dulu ayahmu suka duduk di jendela itu menunggu surat.' },
  doorLocked: { speaker: SPEAKER_NARRATOR, text: 'Pintu Belakang terkunci dari dalam. Mbah belum mengizinkanmu membukanya.' },
  doorOpen: { speaker: SPEAKER_MBAH, text: 'Pergilah, Nak. Senja sudah menunggumu di luar — dan ayahmu menunggumu pulang.' },
  mbahHint: { speaker: SPEAKER_MBAH, text: 'Coba dengarkan radio dulu, Nak. Semua jawaban di warung ini dimulai dari lagu.' },
};

/** Sapaan pembuka saat game dimulai. */
export const INTRO_LINE = { speaker: SPEAKER_MBAH, text: MBAH_LINES[0] };

/** Baris ending setelah pintu belakang terbuka. */
export const ENDING_LINE = {
  speaker: SPEAKER_MBAH,
  text: 'Pintu belakang terbuka — senja menyambutmu pulang. Terima kasih sudah mampir, Nak.',
};
