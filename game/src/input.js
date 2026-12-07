// Warung Senja — input.js
// Semua masukan pemain: mouse (hover + klik) dan keyboard (1-6 pilih hotspot,
// Enter pakai, R mulai ulang). Satu-satunya tempat koordinat layar diubah ke
// koordinat logis 1280x720, dan satu-satunya tempat kursor diubah.
// Klik langsung menjawab: tidak ada menu perantara, tidak ada tunggu.

import { HOTSPOTS, HOTKEY_ORDER, VIEW } from './config.js';

/** Hotspot apa yang ada di titik logis (x, y); null bila tidak ada. */
export function hotspotAt(x, y) {
  // Pintu + Mbah dicek belakangan supaya hotspot kecil di depan menang.
  const order = ['radio', 'cat', 'chest', 'window', 'door', 'mbah'];
  for (const id of order) {
    const h = HOTSPOTS[id];
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return id;
  }
  return null;
}

/** Ubah koordinat piksel canvas ke koordinat logis 1280x720. */
export function toLogical(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * VIEW.width,
    y: ((clientY - rect.top) / rect.height) * VIEW.height,
  };
}

/**
 * Pasang semua listener pada canvas. `hooks` membawa tiga fungsi dari main.js:
 * onHover(id|null, x, y), onActivate(id), onRestart(). Mengembalikan fungsi
 * lepas-listener (tidak dipakai game ini, tapi lengkap untuk kerapian).
 */
export function attachInput(canvas, hooks) {
  let selected = null; // hotspot terpilih via keyboard, digambar sebagai hover

  function hoverFromEvent(e) {
    const p = toLogical(canvas, e.clientX, e.clientY);
    const id = hotspotAt(p.x, p.y);
    selected = null;
    hooks.onHover(id, p.x, p.y);
    canvas.style.cursor = id ? 'pointer' : 'default';
    return { id, ...p };
  }

  function onMove(e) {
    hoverFromEvent(e);
  }

  function onClick(e) {
    const { id } = hoverFromEvent(e);
    if (id) hooks.onActivate(id);
  }

  function onKey(e) {
    if (e.key >= '1' && e.key <= '6') {
      const id = HOTKEY_ORDER[Number(e.key) - 1];
      selected = id;
      const h = HOTSPOTS[id];
      hooks.onHover(id, h.x + h.w / 2, h.y + h.h / 2);
      canvas.style.cursor = 'pointer';
      return;
    }
    if (e.key === 'Enter' && selected) {
      hooks.onActivate(selected);
      return;
    }
    if (e.key === 'r' || e.key === 'R') hooks.onRestart();
  }

  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('click', onClick);
  window.addEventListener('keydown', onKey);

  return function detach() {
    canvas.removeEventListener('pointermove', onMove);
    canvas.removeEventListener('click', onClick);
    window.removeEventListener('keydown', onKey);
  };
}
