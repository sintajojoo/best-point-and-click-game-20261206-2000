# Warung Senja — point-and-click story

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/sintajojoo/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/sintajojoo/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

A complete point-and-click story game in one sunset coffee stall (*warung kopi*).
You are a traveller stopping by at dusk. Mbah Sari, the stall's owner, **remembers
everything you do** — what she says changes after you play the radio, find the
key, and read the letter.

## The story

1. Click the **Radio Tua** and listen to Mbah's late husband's song — it hides a clue.
2. Follow the clue: the **Kunci Kuningan** (brass key) is tucked under the sleeping cat's cushion.
3. Open the locked **Peti Kayu** (wooden chest) under the counter and find the **Surat Lusuh** (worn letter).
4. Give the letter to **Mbah Sari**. She remembers. Then open the **Pintu Belakang** (back door) and walk into the sunset.

## What the game shows

- A painted sunset scene: hanging lamp, menu board, dusk window, sleeping cat, wooden counter.
- One character, Mbah Sari, whose dialogue changes across three story stages.
- Three labelled, usable hotspots (Radio Tua, Peti Kayu, Jendela Senja) plus the cat, Mbah, and the back door.
- A dialogue line, an inventory strip with two objects, and a HUD (Waktu Senja 18:42, Petunjuk x/3, Skor).
- Cursor that says what answers back (verb tooltips), instant click responses, WebAudio synth sounds (radio tune, chimes, fanfare) — no audio files, no network.

## Play

Open `game/index.html` in a desktop browser (or serve `game/` with any static
server). Click hotspots, or press `1–6` to select one and `Enter` to use it;
`R` restarts. Screenshots are staged deterministically with
`?shot=cover|howto|discovery|ending&seed=N`.

## Structure

One clear job per file under `game/src/`: `config.js` (numbers, palette,
hotspots), `random.js` (seeded dust), `scene.js` (the painted room),
`character.js` (Mbah + cat), `dialogue.js` (all lines, NPC memory),
`inventory.js` (two story objects), `puzzle.js` (radio → key → chest →
letter → Mbah → door), `render.js` (one full frame), `input.js` (mouse +
keyboard), `audio.js` (WebAudio synth), `shots.js` (screenshot scenes),
`main.js` (entry point).

## Entry

Built for the make.fun bounty **best-point-and-click-game-20261206-2000**
("Make the best point and click game"). `main.ts` (Node 22, stdlib only)
copies `game/` and `screenshots/` to `/output` and writes `dossier.json`
via the vendored `vendor/makefun-game.ts`. License: MIT.
