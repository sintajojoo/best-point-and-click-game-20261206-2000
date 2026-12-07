// Warung Senja — random.js
// Satu-satunya sumber keacakan game: generator mulberry32 dengan seed eksplisit.
// Dipakai untuk butiran debu di cahaya senja dan kerlip lampu, supaya frame
// screenshot (seed tetap) selalu menggambar butiran yang sama.

/** Generator angka acak deterministik dari satu seed bilangan bulat. */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Ambil n titik acak (x, y) di dalam persegi, dari seed — dipakai debu senja. */
export function scatterPoints(seed, count, x, y, w, h) {
  const rand = mulberry32(seed);
  const points = [];
  for (let i = 0; i < count; i += 1) {
    points.push({ x: x + rand() * w, y: y + rand() * h, r: 0.8 + rand() * 1.8, a: 0.15 + rand() * 0.45 });
  }
  return points;
}
