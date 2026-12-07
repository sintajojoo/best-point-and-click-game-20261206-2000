# BUILD-REPORT — Warung Senja v1

Bounty: `best-point-and-click-game-20261206-2000` ("Make the best point and
click game", $100, 1st $20). Build-only, Senin 7 Des 2026, sesi builder dimulai
03:15 WIB (setelah bounty buka 03:00 WIB). Tema: warung kopi senja, NPC Mbah
Sari yang mengingat, puzzle radio → kunci → peti → surat → Mbah → pintu
belakang.

## Deliverable

Entry dir: `~/workspace/best-point-and-click-game-20261206-2000/entry-v1/`
Repo target: `sintajojoo/best-point-and-click-game-20261206-2000`
Judul submit: "Warung Senja v1: point-and-click story, 3 hotspots, remembering NPC"

- `game/` — 13 file sumber (53.402 byte): `index.html` + `src/` =
  config, random, scene, character, dialogue, inventory, puzzle, render,
  input, audio, shots, main (satu pekerjaan jelas tiap file).
- `main.ts` — Node 22 stdlib saja; menyalin game/ + screenshots/ dan menulis
  dossier via `vendor/makefun-game.ts` (salinan kit, tidak diubah). Sudah
  direvisi sekali setelah tulis pertama (validasi pra-dossier + ringkasan).
- `screenshots/` — 4 JPEG 1280×720, render asli kode sendiri di Chromium
  headless (Playwright `chromium-1255`), waktu animasi dibekukan per shot:
  - `1-cover.jpg` — 87.495 byte — gameplay tengah warung (cover)
  - `2-howto.jpg` — 96.605 byte — cara main + twist "Mbah mengingat"
  - `3-discovery.jpg` — 87.361 byte — peti terbuka, surat ditemukan
  - `4-ending.jpg` — 88.210 byte — pintu belakang terbuka, TAMAT skor 800
- `.makefun/owner.json` — wallet `C2TKQMk2UixvcSkW6iYW33jbxjC2Ym3NL9eMWi2z33xT`
- `README.md` — 3 badge live make.fun + About + topic makefun (diatur saat
  repo dibuat); `LICENSE` MIT; tanpa `$` di judul.

## Verifikasi yang dijalankan

- `node --check` semua 12 file JS: lolos.
- Logika puzzle (node, tanpa DOM): radio 100 → kunci 250 → peti/surat 450 →
  serah surat 600 → pintu/tamat 800; klik kucing sebelum radio = 0 (benar).
- Playthrough penuh di browser asli (CDP, klik sungguhan): radio → kucing →
  peti → Mbah → pintu, skor 0→100→250→450→600→800, layar TAMAT muncul.
  (Satu temuan uji: viewport headless default 1280×520, bukan 720 — koordinat
  klik harus dikalibrasi; BUKAN bug game. Setelah `setDeviceMetricsOverride`
  1280×720, semua klik tepat sasaran.)
- `main.ts` 2× byte-identik: `diff` kedua run kosong. dossier.json sha256
  `8d799a7bc283c45eb439b862ccf7a8015108b6d4bb55ea439f21b956a65d82a8`
  (536.114 byte < 1,5 MiB). Output total 949.187 byte.
- Tanpa referensi network di `game/`: grep `http:`/`https:` kosong.
- Cover dikecilkan ke 768×480 dan dibaca: kelima elemen kriteria 1 terbaca.

## Mock-judge (langkah 4 pipeline)

Juri menilai dari contact sheet (cover 768×480 di atas) + outline sumber.
Skor per kriteria: W = Warung Senja menang, margin 1–5.

### (a) Lawan starter / house game #2 (Block Dodger)

| Kriteria | Hasil |
|---|---|
| 1. P&C lengkap di screenshot | **W, margin 5** — starter 0/5 elemen (tanpa scene, karakter, hotspot, dialog, inventory); Warung Senja 5/5 dalam satu frame |
| 2. Fun & depth | **W, margin 5** — puzzle dari cerita + NPC mengingat 3 tahap; starter tanpa cerita |
| 3. Feel & polish | **W, margin 3** — kursor kata-kerja, klik langsung menjawab, suara synth; starter responsif tapi tanpa umpan balik dialog |
| 4. Look & originality | **W, margin 4** — adegan senja orisinal Indonesia, titik fokus jendela + lampu; starter warna datar generik |
| 5. Structure | **Seri** — starter juga file-per-job; Warung Senja 13 file bernama sesuai fungsi |

**Vonis (a): menang telak.** Kriteria 1 saja sudah memutuskan dengan margin 5.

### (b) Lawan cover space game kita ("Penjelajah Bintang", R1 2043/8971)

Cover space game itu padat bukti sebagai cover game (HUD lengkap, banner
penemuan, 6 planet berlabel, LOG PENEMUAN, badai) — tapi sebagai game
point-and-click ia 0/5 elemen kriteria 1: tanpa karakter, tanpa hotspot
berlabel, tanpa dialog, tanpa inventory.

| Kriteria | Hasil |
|---|---|
| 1. P&C lengkap di screenshot | **W, margin 4** — Warung Senja 5/5 terbaca di 768×480; space 0/5 elemen P&C |
| 2. Fun & depth | **W, margin 2** — NPC mengingat + puzzle cerita vs eksplorasi tanpa NPC |
| 3. Feel & polish | **W, margin 1** — kursor kata-kerja + dialog instan; space sebanding |
| 4. Look & originality | **Kalah tipis, margin 1** — art space game lebih detail; gambar Warung Senja lebih sederhana (bentuk kode, bukan lukisan) |
| 5. Structure | **Seri** — keduanya file-per-job |

**Vonis (b): menang pada kriteria 1 (yang memutuskan), margin 4.** Kekalahan
tipis di kriteria 4 tidak membalikkan karena kriteria 1 berbeda jauh lebih
besar — sesuai aturan juri ("kriteria pertama yang berbeda yang memutuskan,
kecuali kriteria belakangan berbeda jauh lebih besar").

## Kelemahan yang ditemukan (jujur)

1. **Label PINTU BELAKANG menabrak label RADIO TUA** di tangkapan pertama —
   DIPERBAIKI (label pintu dipindah ke bawah pintu), tangkap ulang 4 shot.
2. **Kucing terbaca sebagai gumpalan kecil** di 768×480; label BANTAL KUCING
   baru muncul sesudah radio (by design — hotspot tersembunyi), jadi cover
   tidak menunjukkannya. Masih bisa diterima; bukan elemen wajib.
3. **Wajah Mbah sederhana** (mata titik, senyum busur) — terbaca dari siluet
   (kerudung + celemek) tapi kurang ekspresif dibanding potret lukis.
4. **Tanpa gerakan/traversal** — satu ruangan, klik saja. Kriteria 3 menyebut
   "walking and using"; game satu-ruangan tidak punya pergerakan, bisa
   kehilangan sedikit di kriteria 3 melawan game dengan peta bergerak.
5. **Satu adegan saja** — tidak ada pergantian ruangan; nilai baca-ulang
   hanya dari detail (menu, kucing, debu senja) dan dialog 3 tahap.
6. **Cover memakai state tahap 4** (skor 450, dua benda di inventory) — ini
   state asli game (via `shots.js`, bukan tempelan), tapi momen penemuan
   ada di shot 3, bukan cover.
7. **Radio terpotong 4 px oleh HUD** (radio y=52, HUD sampai y=56) — tidak
   terlihat di screenshot, tapi tidak rapi.

## Screenshot yang dibaca

Keempat screenshot dibaca langsung (visual), plus cover versi 768×480.
Semua menampilkan game yang sama, konsisten HUD/dialog/inventory antar shot.
Tidak ada gambar edit/komposit/pinjaman.

## Kesimpulan

**SIAP untuk verifikasi main agent Senin 12:00–14:00.** Gate lokal yang bisa
dicek dari sandbox semuanya lolos (file, referensi, screenshot, dossier,
2× byte-identik, playthrough browser). Mock-judge menang telak lawan starter
dan menang kriteria 1 lawan cover space game. Kelemahan tersisa adalah soal
kedalaman/gerak (butir 3–5 di atas), bukan soal kelengkapan kriteria 1.
