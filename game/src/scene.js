// Warung Senja — scene.js
// Ruangan warungnya: dinding senja, jendela, rak + radio, lampu gantung, papan
// menu, meja, peti kayu, dan pintu belakang. Semua digambar dengan kode (canvas
// 2D, tanpa gambar luar) supaya adegannya orisinal dan selalu sama di tiap run.
// File ini hanya menggambar ruangan; karakter tinggal di character.js, HUD dan
// panel tinggal di render.js.

import { PALETTE, HOTSPOTS } from './config.js';
import { scatterPoints } from './random.js';

const DUST = scatterPoints(20261206, 42, 60, 90, 1160, 380);

/** Gambar dinding + lantai ruangan (tanpa furnitur). */
export function drawRoom(ctx, w, h, t) {
  // Dinding: gradasi senja dari atas ke bawah.
  const wall = ctx.createLinearGradient(0, 56, 0, 480);
  wall.addColorStop(0, PALETTE.wallTop);
  wall.addColorStop(0.55, PALETTE.wallMid);
  wall.addColorStop(1, PALETTE.wallLow);
  ctx.fillStyle = wall;
  ctx.fillRect(0, 56, w, 424);

  // Lantai kayu.
  ctx.fillStyle = PALETTE.floor;
  ctx.fillRect(0, 480, w, 112);
  ctx.fillStyle = PALETTE.floorDark;
  for (let i = 0; i < 7; i += 1) {
    ctx.fillRect(0, 480 + i * 16, w, 2);
  }
  // Alur papan lantai.
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.18)';
  ctx.lineWidth = 1;
  for (let x = 90; x < w; x += 180) {
    ctx.beginPath();
    ctx.moveTo(x, 480);
    ctx.lineTo(x - 24, 592);
    ctx.stroke();
  }
}

/** Jendela senja di kanan: langit jingga, matahari, bukit, burung. */
export function drawWindow(ctx, t) {
  const r = HOTSPOTS.window;
  // Bingkai kayu.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(r.x - 10, r.y - 10, r.w + 20, r.h + 20);
  // Langit senja.
  const sky = ctx.createLinearGradient(0, r.y, 0, r.y + r.h);
  sky.addColorStop(0, PALETTE.duskSkyTop);
  sky.addColorStop(0.55, PALETTE.duskSkyMid);
  sky.addColorStop(1, PALETTE.duskSkyLow);
  ctx.fillStyle = sky;
  ctx.fillRect(r.x, r.y, r.w, r.h);
  // Matahari terbenam.
  const sunY = r.y + 150 + Math.sin(t / 2400) * 3;
  ctx.fillStyle = '#fff3c4';
  ctx.beginPath();
  ctx.arc(r.x + r.w / 2, sunY, 44, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 243, 196, 0.35)';
  ctx.beginPath();
  ctx.arc(r.x + r.w / 2, sunY, 62, 0, Math.PI * 2);
  ctx.fill();
  // Bukit.
  ctx.fillStyle = '#7a4a22';
  ctx.beginPath();
  ctx.moveTo(r.x, r.y + r.h);
  ctx.quadraticCurveTo(r.x + 70, r.y + 208, r.x + 140, r.y + 248);
  ctx.quadraticCurveTo(r.x + 200, r.y + 278, r.x + r.w, r.y + 262);
  ctx.lineTo(r.x + r.w, r.y + r.h);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#5d3617';
  ctx.beginPath();
  ctx.moveTo(r.x, r.y + r.h);
  ctx.quadraticCurveTo(r.x + 90, r.y + 258, r.x + 180, r.y + 282);
  ctx.lineTo(r.x + r.w, r.y + r.h);
  ctx.closePath();
  ctx.fill();
  // Burung pulang.
  ctx.strokeStyle = '#3d2410';
  ctx.lineWidth = 2;
  const flap = Math.sin(t / 300) * 3;
  for (const [bx, by] of [[r.x + 60, r.y + 60], [r.x + 96, r.y + 44], [r.x + 150, r.y + 72]]) {
    ctx.beginPath();
    ctx.moveTo(bx - 8, by + flap);
    ctx.quadraticCurveTo(bx - 2, by - 4, bx, by);
    ctx.quadraticCurveTo(bx + 2, by - 4, bx + 8, by + flap);
    ctx.stroke();
  }
  // Palang jendela.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(r.x + r.w / 2 - 4, r.y, 8, r.h);
  ctx.fillRect(r.x, r.y + r.h / 2 - 4, r.w, 8);
  // Tirai setengah terbuka.
  ctx.fillStyle = '#f3e2c2';
  ctx.fillRect(r.x - 10, r.y - 10, 26, r.h + 20);
  ctx.fillRect(r.x + r.w - 16, r.y - 10, 26, r.h + 20);
}

/** Rak dinding kiri dengan radio tua, cangkir, dan toples. */
export function drawShelfAndRadio(ctx, t, radioOn) {
  // Rak.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(120, 132, 280, 12);
  ctx.fillRect(140, 144, 10, 22);
  ctx.fillRect(370, 144, 10, 22);
  // Toples kaca.
  ctx.fillStyle = 'rgba(255, 233, 196, 0.55)';
  ctx.fillRect(330, 92, 34, 40);
  ctx.fillRect(372, 96, 30, 36);
  ctx.fillStyle = '#8a5a2b';
  ctx.fillRect(330, 86, 34, 8);
  ctx.fillRect(372, 90, 30, 8);
  // Cangkir gantung.
  ctx.strokeStyle = '#f3e2c2';
  ctx.lineWidth = 3;
  for (const cx of [150, 178]) {
    ctx.beginPath();
    ctx.arc(cx, 116, 11, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Radio tua: kotak kayu, dua tombol putar, corong, dan jarum gelombang.
  const r = HOTSPOTS.radio;
  const glow = radioOn ? 0.5 + Math.sin(t / 240) * 0.25 : 0;
  ctx.save();
  ctx.shadowColor = '#ffb347';
  ctx.shadowBlur = radioOn ? 26 : 0;
  ctx.fillStyle = '#7a4a22';
  roundRect(ctx, r.x, r.y, r.w, r.h, 10);
  ctx.fill();
  ctx.restore();
  // Panel depan.
  ctx.fillStyle = '#a86a2e';
  roundRect(ctx, r.x + 10, r.y + 10, r.w - 20, r.h - 20, 7);
  ctx.fill();
  // Corong speaker (lingkaran).
  ctx.fillStyle = '#4a2c12';
  ctx.beginPath();
  ctx.arc(r.x + 44, r.y + 42, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#d9a05b';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(r.x + 44, r.y + 42, 17, 0, Math.PI * 2);
  ctx.arc(r.x + 44, r.y + 42, 9, 0, Math.PI * 2);
  ctx.stroke();
  // Gelombang berdenyut saat radio menyala.
  if (radioOn) {
    ctx.strokeStyle = `rgba(255, 210, 122, ${0.5 + glow * 0.5})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(r.x + 44, r.y + 42, 30 + Math.sin(t / 200) * 5, 0, Math.PI * 2);
    ctx.stroke();
  }
  // Jarum gelombang + tombol.
  ctx.fillStyle = '#ffe9c4';
  ctx.fillRect(r.x + 82, r.y + 20, 66, 12);
  ctx.fillStyle = '#c0392b';
  ctx.fillRect(r.x + 82 + (radioOn ? 44 : 8), r.y + 20, 8, 12);
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.arc(r.x + 100, r.y + 56, 10, 0, Math.PI * 2);
  ctx.arc(r.x + 130, r.y + 56, 10, 0, Math.PI * 2);
  ctx.fill();
  // Antena.
  ctx.strokeStyle = '#d9d9d9';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(r.x + r.w - 14, r.y + 8);
  ctx.lineTo(r.x + r.w + 18, r.y - 26);
  ctx.stroke();
  ctx.fillStyle = '#ff5a4e';
  ctx.beginPath();
  ctx.arc(r.x + r.w + 18, r.y - 26, 3, 0, Math.PI * 2);
  ctx.fill();
}

/** Lampu gantung di tengah, bergoyang pelan dengan cahaya hangat. */
export function drawLamp(ctx, t) {
  const cx = 640;
  const sway = Math.sin(t / 1600) * 6;
  // Cahaya.
  const glow = ctx.createRadialGradient(cx + sway, 150, 10, cx + sway, 150, 190);
  glow.addColorStop(0, 'rgba(255, 210, 122, 0.38)');
  glow.addColorStop(1, 'rgba(255, 210, 122, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(cx - 200, 56, 400, 340);
  // Tali + kap lampu.
  ctx.strokeStyle = '#2b1a0e';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx, 56);
  ctx.lineTo(cx + sway, 108);
  ctx.stroke();
  ctx.fillStyle = '#3d5a3a';
  ctx.beginPath();
  ctx.moveTo(cx + sway - 42, 116);
  ctx.lineTo(cx + sway + 42, 116);
  ctx.lineTo(cx + sway + 26, 84);
  ctx.lineTo(cx + sway - 26, 84);
  ctx.closePath();
  ctx.fill();
  // Bohlam.
  ctx.fillStyle = PALETTE.lampGlow;
  ctx.beginPath();
  ctx.arc(cx + sway, 128, 11, 0, Math.PI * 2);
  ctx.fill();
}

/** Papan menu di dinding tengah-kanan. */
export function drawMenuBoard(ctx) {
  ctx.fillStyle = '#2b2118';
  roundRect(ctx, 700, 96, 240, 128, 8);
  ctx.fill();
  ctx.strokeStyle = '#d9a05b';
  ctx.lineWidth = 3;
  roundRect(ctx, 706, 102, 228, 116, 6);
  ctx.stroke();
  ctx.fillStyle = '#ffe9c4';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('— MENU —', 820, 132);
  ctx.font = '16px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('Kopi Tubruk ....... 5rb', 722, 160);
  ctx.fillText('Teh Melati ......... 4rb', 722, 184);
  ctx.fillText('Pisang Goreng .. 6rb', 722, 208);
  ctx.textAlign = 'center';
  ctx.font = 'italic 13px Georgia, serif';
  ctx.fillStyle = '#ffcf7d';
  ctx.fillText('"Senja selalu jingga di sini."', 820, 232);
}

/** Meja/kounter panjang tempat Mbah berdiri di baliknya. */
export function drawCounter(ctx) {
  ctx.fillStyle = PALETTE.counterTop;
  ctx.fillRect(180, 452, 760, 18);
  ctx.fillStyle = PALETTE.counterFront;
  ctx.fillRect(180, 470, 760, 122);
  // Papan kayu depan.
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  for (let x = 260; x < 940; x += 80) {
    ctx.beginPath();
    ctx.moveTo(x, 470);
    ctx.lineTo(x, 592);
    ctx.stroke();
  }
  // Gelas + teko di atas meja.
  ctx.fillStyle = 'rgba(255, 233, 196, 0.6)';
  ctx.fillRect(620, 420, 22, 32);
  ctx.fillRect(660, 424, 18, 28);
  ctx.fillStyle = '#3d5a3a';
  ctx.beginPath();
  ctx.moveTo(700, 452);
  ctx.lineTo(700, 424);
  ctx.quadraticCurveTo(712, 412, 726, 424);
  ctx.lineTo(726, 452);
  ctx.closePath();
  ctx.fill();
}

/** Peti kayu di bawah meja, terkunci atau terbuka. */
export function drawChest(ctx, open, t) {
  const r = HOTSPOTS.chest;
  // Badan peti.
  ctx.fillStyle = '#6b4423';
  roundRect(ctx, r.x, r.y + 14, r.w, r.h - 14, 6);
  ctx.fill();
  ctx.strokeStyle = '#3d2410';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(r.x + 40, r.y + 14);
  ctx.lineTo(r.x + 40, r.y + r.h);
  ctx.moveTo(r.x + r.w - 40, r.y + 14);
  ctx.lineTo(r.x + r.w - 40, r.y + r.h);
  ctx.stroke();
  // Tutup peti: miring ke atas bila terbuka.
  ctx.save();
  ctx.translate(r.x + 8, r.y + 16);
  if (open) ctx.rotate(-0.5);
  ctx.fillStyle = '#8a5a2b';
  roundRect(ctx, -8, -14, r.w, 20, 8);
  ctx.fill();
  ctx.restore();
  // Isi bersinar bila terbuka.
  if (open) {
    const glow = ctx.createLinearGradient(0, r.y, 0, r.y + 30);
    glow.addColorStop(0, 'rgba(255, 210, 122, 0.85)');
    glow.addColorStop(1, 'rgba(255, 210, 122, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(r.x + 10, r.y - 6, r.w - 20, 26);
    // Surat di dalam peti.
    ctx.fillStyle = '#f7ecd2';
    ctx.save();
    ctx.translate(r.x + r.w / 2, r.y + 8);
    ctx.rotate(-0.12);
    ctx.fillRect(-26, -14, 52, 34);
    ctx.strokeStyle = '#7a5a3a';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-20, -4);
    ctx.lineTo(18, -4);
    ctx.moveTo(-20, 4);
    ctx.lineTo(10, 4);
    ctx.moveTo(-20, 12);
    ctx.lineTo(14, 12);
    ctx.stroke();
    ctx.restore();
  }
  // Gembok kuning bila terkunci.
  if (!open) {
    ctx.fillStyle = '#d9a441';
    ctx.fillRect(r.x + r.w / 2 - 14, r.y + 22, 28, 24);
    ctx.strokeStyle = '#8a6a1a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(r.x + r.w / 2, r.y + 22, 10, Math.PI, 0);
    ctx.stroke();
    ctx.fillStyle = '#5d3a1a';
    ctx.beginPath();
    ctx.arc(r.x + r.w / 2, r.y + 34, 4, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** Pintu belakang di dinding kiri: tertutup, atau terbuka dengan cahaya senja. */
export function drawDoor(ctx, open, t) {
  const r = HOTSPOTS.door;
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(r.x - 8, r.y - 8, r.w + 16, r.h + 8);
  if (open) {
    const glow = ctx.createLinearGradient(r.x, r.y, r.x + r.w, r.y);
    glow.addColorStop(0, '#f7cf6b');
    glow.addColorStop(1, '#e8632c');
    ctx.fillStyle = glow;
    ctx.fillRect(r.x, r.y, r.w, r.h);
    // Siluet jalan pulang + burung.
    ctx.fillStyle = '#7a4a22';
    ctx.beginPath();
    ctx.moveTo(r.x, r.y + r.h);
    ctx.quadraticCurveTo(r.x + 60, r.y + 220, r.x + r.w, r.y + 240);
    ctx.lineTo(r.x + r.w, r.y + r.h);
    ctx.closePath();
    ctx.fill();
    // Daun pintu terbuka ke dalam.
    ctx.fillStyle = '#5d3a1a';
    ctx.beginPath();
    ctx.moveTo(r.x, r.y);
    ctx.lineTo(r.x + 34, r.y + 12);
    ctx.lineTo(r.x + 34, r.y + r.h - 12);
    ctx.lineTo(r.x, r.y + r.h);
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.fillStyle = '#5d3a1a';
    ctx.fillRect(r.x, r.y, r.w, r.h);
    ctx.strokeStyle = 'rgba(0,0,0,0.3)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(r.x + r.w / 2, r.y);
    ctx.lineTo(r.x + r.w / 2, r.y + r.h);
    ctx.stroke();
    // Gagang + papan nama.
    ctx.fillStyle = '#d9a441';
    ctx.beginPath();
    ctx.arc(r.x + r.w - 18, r.y + r.h / 2, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f3e2c2';
    ctx.font = 'bold 13px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('PINTU', r.x + r.w / 2, r.y + 42);
    ctx.fillText('BELAKANG', r.x + r.w / 2, r.y + 60);
  }
}

/** Butiran debu melayang di cahaya senja. */
export function drawDust(ctx, t) {
  for (const p of DUST) {
    const yy = p.y + Math.sin(t / 1400 + p.x) * 6;
    ctx.fillStyle = `rgba(255, 220, 150, ${p.a})`;
    ctx.beginPath();
    ctx.arc(p.x, yy, p.r, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** Kotak sudut membulat (canvas tidak punya roundRect di semua browser lama). */
export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
