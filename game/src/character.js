// Warung Senja — character.js
// Mbah Sari, pemilik warung: satu karakter yang digambar dan diingat.
// Siluetnya harus terbaca dari jauh — kerudung, sanggul, celemek, dan senyum —
// dan ekspresinya berubah mengikuti tahap cerita: menanti, lalu mengingat,
// lalu melepas. File ini hanya menggambar; ingatannya tinggal di dialogue.js
// dan puzzle.js.

/**
 * Gambar Mbah Sari di balik meja, di (cx, baseY): kepala di atas, badan di
 * bawah, tangan di atas meja. `mood` 0 menanti, 1 mendengar lagu, 2 mengingat.
 */
export function drawMbah(ctx, cx, baseY, mood, t) {
  const bob = Math.sin(t / 900) * 2;
  const y = baseY + bob;

  // Badan: kebaya gelap + celemek krem.
  ctx.fillStyle = '#5b2d4e';
  ctx.beginPath();
  ctx.moveTo(cx - 62, y);
  ctx.quadraticCurveTo(cx - 70, y - 96, cx - 44, y - 118);
  ctx.lineTo(cx + 44, y - 118);
  ctx.quadraticCurveTo(cx + 70, y - 96, cx + 62, y);
  ctx.closePath();
  ctx.fill();

  // Celemek krem.
  ctx.fillStyle = '#f3e2c2';
  ctx.beginPath();
  ctx.moveTo(cx - 38, y - 112);
  ctx.lineTo(cx + 38, y - 112);
  ctx.lineTo(cx + 30, y - 6);
  ctx.lineTo(cx - 30, y - 6);
  ctx.closePath();
  ctx.fill();
  // Tali celemek.
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx - 38, y - 112);
  ctx.lineTo(cx - 52, y - 88);
  ctx.moveTo(cx + 38, y - 112);
  ctx.lineTo(cx + 52, y - 88);
  ctx.stroke();

  // Lengan ke meja.
  ctx.strokeStyle = '#5b2d4e';
  ctx.lineWidth = 16;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - 52, y - 96);
  ctx.quadraticCurveTo(cx - 74, y - 52, cx - 58, y - 8);
  ctx.moveTo(cx + 52, y - 96);
  ctx.quadraticCurveTo(cx + 74, y - 52, cx + 58, y - 8);
  ctx.stroke();

  // Tangan di atas meja.
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.arc(cx - 58, y - 6, 10, 0, Math.PI * 2);
  ctx.arc(cx + 58, y - 6, 10, 0, Math.PI * 2);
  ctx.fill();

  // Leher + wajah.
  ctx.fillStyle = '#e8b98a';
  ctx.fillRect(cx - 10, y - 138, 20, 24);
  ctx.beginPath();
  ctx.arc(cx, y - 158, 34, 0, Math.PI * 2);
  ctx.fill();

  // Kerudung jingga menutupi rambut, sanggul di belakang.
  ctx.fillStyle = '#c65a1e';
  ctx.beginPath();
  ctx.arc(cx, y - 164, 38, Math.PI * 0.95, Math.PI * 2.05);
  ctx.quadraticCurveTo(cx + 40, y - 128, cx + 26, y - 122);
  ctx.lineTo(cx + 30, y - 150);
  ctx.quadraticCurveTo(cx + 12, y - 196, cx, y - 200);
  ctx.quadraticCurveTo(cx - 12, y - 196, cx - 30, y - 150);
  ctx.lineTo(cx - 26, y - 122);
  ctx.quadraticCurveTo(cx - 40, y - 128, cx - 38, y - 164);
  ctx.closePath();
  ctx.fill();
  // Sanggul.
  ctx.fillStyle = '#8a8a8a';
  ctx.beginPath();
  ctx.arc(cx, y - 196, 12, 0, Math.PI * 2);
  ctx.fill();

  // Mata — tertutup setengah saat mengingat (mood 2), terbuka saat menanti.
  ctx.fillStyle = '#2b1a0e';
  const eyeH = mood === 2 ? 2.5 : 4.5;
  ctx.beginPath();
  ctx.ellipse(cx - 13, y - 160, 4, eyeH, 0, 0, Math.PI * 2);
  ctx.ellipse(cx + 13, y - 160, 4, eyeH, 0, 0, Math.PI * 2);
  ctx.fill();
  // Alis.
  ctx.strokeStyle = '#6b4423';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 18, y - 170);
  ctx.quadraticCurveTo(cx - 13, y - 173, cx - 8, y - 170);
  ctx.moveTo(cx + 8, y - 170);
  ctx.quadraticCurveTo(cx + 13, y - 173, cx + 18, y - 170);
  ctx.stroke();

  // Senyum — makin lebar saat mengingat.
  ctx.strokeStyle = '#7a3b1e';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  const smile = mood === 2 ? 12 : mood === 1 ? 9 : 6;
  ctx.arc(cx, y - 146, smile, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();

  // Pipit / keriput senyum di pipi saat mood mengingat.
  if (mood >= 1) {
    ctx.strokeStyle = 'rgba(122, 59, 30, 0.55)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx - 26, y - 148);
    ctx.quadraticCurveTo(cx - 30, y - 144, cx - 26, y - 140);
    ctx.moveTo(cx + 26, y - 148);
    ctx.quadraticCurveTo(cx + 30, y - 144, cx + 26, y - 140);
    ctx.stroke();
  }
}

/**
 * Gambar kucing tidur di atas bantal, di (x, y). Ekor bergerak pelan;
 * `hasKey` false berarti kunci masih terselip di bawah bantal.
 */
export function drawCat(ctx, x, y, t, hasKey) {
  const tail = Math.sin(t / 700) * 6;
  // Bantal.
  ctx.fillStyle = '#b8452e';
  ctx.beginPath();
  ctx.ellipse(x + 62, y + 44, 66, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d96a4a';
  ctx.beginPath();
  ctx.ellipse(x + 62, y + 40, 58, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  // Badan kucing meringkuk.
  ctx.fillStyle = '#e8a34c';
  ctx.beginPath();
  ctx.ellipse(x + 62, y + 26, 46, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  // Kepala.
  ctx.beginPath();
  ctx.arc(x + 26, y + 18, 17, 0, Math.PI * 2);
  ctx.fill();
  // Telinga.
  ctx.beginPath();
  ctx.moveTo(x + 14, y + 8);
  ctx.lineTo(x + 18, y - 6);
  ctx.lineTo(x + 26, y + 6);
  ctx.moveTo(x + 30, y + 6);
  ctx.lineTo(x + 38, y - 6);
  ctx.lineTo(x + 40, y + 8);
  ctx.fill();
  // Mata tertutup (tidur) + kumis.
  ctx.strokeStyle = '#6b4423';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x + 16, y + 16);
  ctx.quadraticCurveTo(x + 20, y + 19, x + 24, y + 16);
  ctx.moveTo(x + 28, y + 16);
  ctx.quadraticCurveTo(x + 32, y + 19, x + 36, y + 16);
  ctx.stroke();
  // Ekor melingkar.
  ctx.strokeStyle = '#e8a34c';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 104, y + 34);
  ctx.quadraticCurveTo(x + 122, y + 30 + tail, x + 112, y + 14);
  ctx.stroke();
  // Kilau kunci bila masih terselip (petunjuk visual halus).
  if (!hasKey) {
    ctx.fillStyle = 'rgba(255, 210, 122, 0.9)';
    ctx.beginPath();
    ctx.arc(x + 96, y + 40, 3, 0, Math.PI * 2);
    ctx.fill();
  }
}
