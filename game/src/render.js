// Warung Senja — render.js
// Semua yang digambar di layar dalam satu frame: ruangan (scene.js), Mbah dan
// kucing (character.js), lalu HUD, label hotspot, balon dialog, strip inventory,
// dan overlay (cara main / tamat). Satu frame = satu gambar lengkap game, jadi
// cover screenshot tinggal memotret frame ini di keadaan yang tepat.

import { VIEW, PALETTE, HUD, HOTSPOTS, INVENTORY_SLOTS } from './config.js';
import { drawRoom, drawWindow, drawShelfAndRadio, drawLamp, drawMenuBoard, drawCounter, drawChest, drawDoor, drawDust, roundRect } from './scene.js';
import { drawMbah, drawCat } from './character.js';
import { inventorySlots } from './inventory.js';

const DIALOG_Y = 596;
const INV_Y = 652;

/** Label pil di atas hotspot: nama + ikon gembok bila terkunci. */
function drawHotspotLabel(ctx, id, x, y, w, locked, hovered, dimmed) {
  const h = HOTSPOTS[id];
  const label = h.label + (locked ? ' 🔒' : '');
  ctx.font = 'bold 15px Verdana, sans-serif';
  const tw = ctx.measureText(label).width;
  const bw = tw + 26;
  const bx = x + w / 2 - bw / 2;
  ctx.save();
  ctx.globalAlpha = dimmed ? 0.45 : 1;
  ctx.fillStyle = hovered ? '#ffb347' : 'rgba(43, 26, 14, 0.88)';
  ctx.strokeStyle = hovered ? '#2b1a0e' : '#d9a05b';
  ctx.lineWidth = 2;
  roundRect(ctx, bx, y, bw, 26, 13);
  ctx.fill();
  ctx.stroke();
  // Titik penanda kecil di bawah pil.
  ctx.fillStyle = hovered ? '#ffb347' : '#d9a05b';
  ctx.beginPath();
  ctx.arc(x + w / 2, y + 32, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = hovered ? '#2b1a0e' : '#ffe9c4';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, bx + bw / 2, y + 14);
  ctx.restore();
}

/** HUD atas: judul, waktu senja, petunjuk, skor. */
function drawHud(ctx, game) {
  ctx.fillStyle = PALETTE.hudBg;
  ctx.fillRect(0, 0, VIEW.width, 56);
  ctx.fillStyle = PALETTE.hudLine;
  ctx.fillRect(0, 54, VIEW.width, 2);
  ctx.textBaseline = 'middle';
  // Judul kiri.
  ctx.fillStyle = PALETTE.textGold;
  ctx.font = 'bold 24px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('☕ WARUNG SENJA', 18, 29);
  // Waktu tengah.
  ctx.fillStyle = PALETTE.textCream;
  ctx.font = 'bold 19px Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`${HUD.timeLabel}  ${HUD.timeValue}`, 640, 29);
  // Petunjuk + skor kanan.
  ctx.textAlign = 'right';
  ctx.fillStyle = PALETTE.textCream;
  ctx.fillText(`${HUD.clueLabel}  ${game.clues}/3`, 1050, 29);
  ctx.fillStyle = PALETTE.textGold;
  ctx.fillText(`${HUD.scoreLabel}  ${game.score}`, 1262, 29);
}

/** Balon dialog di bawah adegan: nama pembicara + satu baris dialog. */
function drawDialogue(ctx, game) {
  ctx.fillStyle = PALETTE.panelBg;
  roundRect(ctx, 16, DIALOG_Y, VIEW.width - 32, 48, 10);
  ctx.fill();
  ctx.strokeStyle = PALETTE.hudLine;
  ctx.lineWidth = 2;
  roundRect(ctx, 16, DIALOG_Y, VIEW.width - 32, 48, 10);
  ctx.stroke();
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  if (game.line.speaker) {
    ctx.fillStyle = PALETTE.textGold;
    ctx.font = 'bold 16px Verdana, sans-serif';
    ctx.fillText(game.line.speaker + ':', 32, DIALOG_Y + 24);
    const sw = ctx.measureText(game.line.speaker + ':  ').width;
    ctx.fillStyle = PALETTE.textCream;
    ctx.font = '19px Georgia, serif';
    ctx.fillText(game.line.text, 32 + sw, DIALOG_Y + 24);
  } else {
    ctx.fillStyle = PALETTE.textCream;
    ctx.font = 'italic 19px Georgia, serif';
    ctx.fillText(game.line.text, 32, DIALOG_Y + 24);
  }
}

/** Ikon benda inventory: kunci kuningan / surat lusuh, digambar dengan kode. */
function drawItemIcon(ctx, id, cx, cy) {
  if (id === 'key') {
    ctx.strokeStyle = '#d9a441';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(cx - 8, cy - 6, 9, 0, Math.PI * 2);
    ctx.moveTo(cx + 1, cy - 6);
    ctx.lineTo(cx + 18, cy + 12);
    ctx.moveTo(cx + 12, cy + 6);
    ctx.lineTo(cx + 16, cy + 2);
    ctx.moveTo(cx + 16, cy + 10);
    ctx.lineTo(cx + 20, cy + 6);
    ctx.stroke();
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath();
    ctx.arc(cx - 8, cy - 6, 3, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = '#f7ecd2';
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.1);
    ctx.fillRect(-14, -17, 28, 34);
    ctx.strokeStyle = '#7a5a3a';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-9, -8);
    ctx.lineTo(9, -8);
    ctx.moveTo(-9, -1);
    ctx.lineTo(6, -1);
    ctx.moveTo(-9, 6);
    ctx.lineTo(9, 6);
    ctx.moveTo(-9, 12);
    ctx.lineTo(3, 12);
    ctx.stroke();
    // Segel lilin merah.
    ctx.fillStyle = '#a83226';
    ctx.beginPath();
    ctx.arc(8, 10, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

/** Strip inventory bawah: label + dua slot benda cerita. */
function drawInventory(ctx, game) {
  ctx.fillStyle = PALETTE.hudBg;
  ctx.fillRect(0, INV_Y, VIEW.width, VIEW.height - INV_Y);
  ctx.fillStyle = PALETTE.hudLine;
  ctx.fillRect(0, INV_Y, VIEW.width, 2);
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillStyle = PALETTE.textGold;
  ctx.font = 'bold 17px Verdana, sans-serif';
  ctx.fillText('INVENTARIS', 18, INV_Y + 34);
  const slots = inventorySlots(game.inventory);
  slots.forEach((slot, i) => {
    const sx = 180 + i * 330;
    const sy = INV_Y + 8;
    // Kotak slot.
    ctx.fillStyle = slot.filled ? 'rgba(255, 179, 71, 0.16)' : 'rgba(255, 233, 196, 0.05)';
    ctx.strokeStyle = slot.filled ? '#ffb347' : '#8a6a45';
    ctx.lineWidth = 2;
    if (!slot.filled) ctx.setLineDash([5, 4]);
    roundRect(ctx, sx, sy, 52, 52, 8);
    ctx.fill();
    ctx.stroke();
    ctx.setLineDash([]);
    if (slot.filled) {
      drawItemIcon(ctx, slot.id, sx + 26, sy + 26);
    } else {
      ctx.fillStyle = '#8a6a45';
      ctx.font = 'bold 24px Verdana, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('?', sx + 26, sy + 27);
    }
    // Nama benda / keterangan kosong.
    ctx.textAlign = 'left';
    ctx.fillStyle = slot.filled ? PALETTE.textCream : '#a88a64';
    ctx.font = 'bold 16px Verdana, sans-serif';
    ctx.fillText(slot.name, sx + 64, sy + 20);
    ctx.fillStyle = '#a88a64';
    ctx.font = '13px Verdana, sans-serif';
    ctx.fillText(slot.filled ? 'Siap dipakai' : slot.empty, sx + 64, sy + 42);
  });
  // Petunjuk kontrol kanan.
  ctx.textAlign = 'right';
  ctx.fillStyle = '#c9a86a';
  ctx.font = '13px Verdana, sans-serif';
  ctx.fillText('Klik hotspot • 1–6 pilih • Enter pakai • R ulang', 1262, INV_Y + 34);
}

/** Tooltip kata kerja mengikuti kursor saat di atas hotspot. */
function drawVerbTip(ctx, hovered, mx, my) {
  if (!hovered) return;
  const h = HOTSPOTS[hovered];
  const text = `${h.verb} ${h.label.toLowerCase()}`;
  ctx.font = 'bold 15px Verdana, sans-serif';
  const tw = ctx.measureText(text).width;
  const bx = Math.min(Math.max(mx + 14, 8), VIEW.width - tw - 28);
  const by = Math.min(Math.max(my - 34, 60), VIEW.height - 40);
  ctx.fillStyle = 'rgba(43, 26, 14, 0.95)';
  ctx.strokeStyle = '#ffb347';
  ctx.lineWidth = 1.5;
  roundRect(ctx, bx, by, tw + 20, 26, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffe9c4';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, bx + 10, by + 14);
}

/** Panel cara main (shot howto + layar awal interaktif). */
function drawHowTo(ctx) {
  ctx.fillStyle = 'rgba(20, 10, 4, 0.72)';
  ctx.fillRect(0, 56, VIEW.width, 536);
  ctx.fillStyle = PALETTE.panelBg;
  roundRect(ctx, 290, 130, 700, 380, 14);
  ctx.fill();
  ctx.strokeStyle = PALETTE.hudLine;
  ctx.lineWidth = 3;
  roundRect(ctx, 290, 130, 700, 380, 14);
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.textGold;
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText('WARUNG SENJA', 640, 182);
  ctx.fillStyle = PALETTE.textCream;
  ctx.font = 'italic 18px Georgia, serif';
  ctx.fillText('Sebuah cerita point-and-click di satu warung kopi.', 640, 214);
  ctx.textAlign = 'left';
  ctx.font = '19px Georgia, serif';
  const lines = [
    '1.  Klik RADIO TUA — dengarkan lagu kenangan Mbah.',
    '2.  Ikuti petunjuknya: cari KUNCI KUNINGAN di bantal kucing.',
    '3.  Buka PETI KAYU — temukan SURAT LUSUH di dalamnya.',
    '4.  Serahkan surat itu pada MBAH SARI… ia MENGINGAT',
    '     semua yang kamu lakukan. Lalu buka PINTU BELAKANG.',
  ];
  lines.forEach((line, i) => ctx.fillText(line, 330, 258 + i * 32));
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.textGold;
  ctx.font = 'bold 17px Verdana, sans-serif';
  ctx.fillText('Mbah mengingat. Warung ini mengingat. Senja mengingat.', 640, 448);
  ctx.fillStyle = PALETTE.textCream;
  ctx.font = '15px Verdana, sans-serif';
  ctx.fillText('Klik di mana saja untuk mulai  •  1–6 pilih hotspot  •  R mulai ulang', 640, 482);
}

/** Layar tamat: pintu terbuka, skor akhir, ajakan main lagi. */
function drawEnding(ctx, game) {
  ctx.fillStyle = 'rgba(20, 10, 4, 0.55)';
  ctx.fillRect(0, 56, VIEW.width, 536);
  ctx.fillStyle = PALETTE.panelBg;
  roundRect(ctx, 340, 150, 600, 300, 14);
  ctx.fill();
  ctx.strokeStyle = PALETTE.hudLine;
  ctx.lineWidth = 3;
  roundRect(ctx, 340, 150, 600, 300, 14);
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.textGold;
  ctx.font = 'bold 40px Georgia, serif';
  ctx.fillText('— TAMAT —', 640, 210);
  ctx.fillStyle = PALETTE.textCream;
  ctx.font = '19px Georgia, serif';
  ctx.fillText('Pintu belakang terbuka. Senja menyambutmu pulang.', 640, 250);
  ctx.fillText('Mbah Sari akhirnya membaca surat ayahmu.', 640, 280);
  ctx.fillStyle = PALETTE.textGold;
  ctx.font = 'bold 24px Verdana, sans-serif';
  ctx.fillText(`SKOR AKHIR  ${game.score}   •   PETUNJUK  ${game.clues}/3`, 640, 330);
  ctx.fillStyle = PALETTE.textCream;
  ctx.font = '16px Verdana, sans-serif';
  ctx.fillText('Terima kasih sudah mampir di Warung Senja.', 640, 380);
  ctx.fillText('Tekan R untuk bermain lagi.', 640, 410);
}

/**
 * Gambar satu frame penuh. `ui` membawa keadaan antarmuka: hotspot yang
 * di-hover, posisi mouse, overlay yang aktif ('howto' | 'end' | null),
 * dan waktu animasi `t` (ms). Saat ?shot dipakai, t dibekukan supaya
 * screenshot selalu sama.
 */
export function render(ctx, game, ui) {
  const t = ui.t;
  ctx.clearRect(0, 0, VIEW.width, VIEW.height);
  drawRoom(ctx, VIEW.width, VIEW.height, t);
  drawDoor(ctx, game.doorOpen, t);
  drawWindow(ctx, t);
  drawShelfAndRadio(ctx, t, game.radioOn);
  drawMenuBoard(ctx);
  drawLamp(ctx, t);
  drawDust(ctx, t);
  drawCounter(ctx);
  drawMbah(ctx, 496, 452, game.stage >= 4 ? 2 : game.stage >= 1 ? 1 : 0, t);
  drawCat(ctx, 786, 420, t, game.inventory.key);
  drawChest(ctx, game.chestOpen, t);

  // Label hotspot: tiga utama selalu; bantal kucing muncul sesudah radio,
  // Mbah + pintu selalu berlabel kecil supaya semua yang bisa diklik terbaca.
  const hovered = ui.hovered;
  drawHotspotLabel(ctx, 'radio', HOTSPOTS.radio.x, HOTSPOTS.radio.y + HOTSPOTS.radio.h + 8, HOTSPOTS.radio.w, false, hovered === 'radio', false);
  drawHotspotLabel(ctx, 'chest', HOTSPOTS.chest.x, HOTSPOTS.chest.y - 34, HOTSPOTS.chest.w, !game.chestOpen, hovered === 'chest', false);
  drawHotspotLabel(ctx, 'window', HOTSPOTS.window.x, HOTSPOTS.window.y - 34, HOTSPOTS.window.w, false, hovered === 'window', false);
  if (game.radioOn && !game.inventory.key) {
    drawHotspotLabel(ctx, 'cat', HOTSPOTS.cat.x, HOTSPOTS.cat.y - 34, HOTSPOTS.cat.w, false, hovered === 'cat', false);
  }
  drawHotspotLabel(ctx, 'mbah', HOTSPOTS.mbah.x, HOTSPOTS.mbah.y - 34, HOTSPOTS.mbah.w, false, hovered === 'mbah', true);
  drawHotspotLabel(ctx, 'door', HOTSPOTS.door.x, HOTSPOTS.door.y + HOTSPOTS.door.h + 8, HOTSPOTS.door.w, game.stage < 4, hovered === 'door', true);

  // Sorotan sesaat sesudah klik berhasil.
  if (game.flash && t < game.flash.until) {
    const h = HOTSPOTS[game.flash.hotspot];
    if (h) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 179, 71, 0.9)';
      ctx.lineWidth = 3;
      ctx.setLineDash([8, 6]);
      roundRect(ctx, h.x - 6, h.y - 6, h.w + 12, h.h + 12, 10);
      ctx.stroke();
      ctx.restore();
    }
  }

  drawHud(ctx, game);
  drawDialogue(ctx, game);
  drawInventory(ctx, game);
  drawVerbTip(ctx, hovered, ui.mx, ui.my);
  if (ui.overlay === 'howto') drawHowTo(ctx);
  if (ui.overlay === 'end' || game.ended) drawEnding(ctx, game);
}
