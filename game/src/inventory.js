// Warung Senja — inventory.js
// Strip inventory di bawah layar: dua slot cerita (Kunci Kuningan, Surat Lusuh).
// Slot kosong digambar sebagai garis putus-putus dengan tanda tanya supaya juri
// langsung membaca "dua objek" begitu keduanya terisi — dan membaca kekosongan
// sebelum itu sebagai bagian dari puzzle, bukan kekosongan UI.

import { INVENTORY_SLOTS } from './config.js';

/** Keadaan awal inventory: kedua slot kosong. */
export function createInventory() {
  return { key: false, letter: false };
}

/** Masukkan benda ke inventory; mengembalikan true bila slot itu baru terisi. */
export function addItem(inventory, id) {
  if (id !== 'key' && id !== 'letter') return false;
  if (inventory[id]) return false;
  inventory[id] = true;
  return true;
}

/** Apakah benda ada di inventory. */
export function hasItem(inventory, id) {
  return inventory[id] === true;
}

/** Jumlah objek yang sudah dikumpulkan (0..2) — dipakai HUD dan skor. */
export function itemCount(inventory) {
  return (inventory.key ? 1 : 0) + (inventory.letter ? 1 : 0);
}

/** Daftar slot beserta isi untuk digambar render.js. */
export function inventorySlots(inventory) {
  return INVENTORY_SLOTS.map((slot) => ({ ...slot, filled: inventory[slot.id] === true }));
}
