// Bounty: Scene-Locked: The Milo Animation Formula
// Tiga varian kandidat (draft di sesi ini):
// Varian A — "Prompt saja": satu mega-prompt Milo kucing oranye + lantern,
//   tanpa tool chain/settings. Nempel brief, tapi studio tidak bisa
//   mereproduksi konsistensi antar-scene; ear/scarf/eye gampang drift.
// Varian B — "Lock + chain + scene": LOCK block ditempel di tiap prompt,
//   seed/cref/sref/denoise tetap, stills -> image-to-video -> composite ->
//   grade -> sound, lalu 5 scene dari jalan hujan sampai glow lantern,
//   ditutup vonis. Konkret, followable, semua kunci stabil.
// Varian C — "Puisi visual": deskripsi liris hujan dan cahaya tanpa angka
//   settings. Berkesan, tapi tidak bisa diserahkan ke model/studio.
// Pilihan: Varian B. Kriteria eksplisit: (1) paling nempel brief — ada
// prompt template, workflow, tool chain + settings, aplikasi scene-by-scene;
// (2) paling konkret/followable — angka berpasangan (seed 42, cref 100,
// sref 250, denoise 0.35, motion 3, rain -18dB) yang bisa diikuti persis;
// (3) paling berkesan — arc jelas dari lantern gelap ke glow emas di dawn.
// Pola pemenang: detail konkret berpasangan ditutup vonis.
import { writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `MILO — The Orange Cat and the Rain Lantern: FORMULA
LOCK (every prompt): orange tabby, cream muzzle/chest, green eyes, torn left ear, navy scarf; gouache, teal rain, amber glow, no text, 16:9.
PROMPT: [LOCK]+[action]+[camera]+[light]; seed 42, character sheet reference, style 0.75, denoise 0.35.
CHAIN: Flux/Midjourney stills (cref 100, sref 250) -> Kling/Runway image-to-video (5s, motion 3, locked/slow push) -> After Effects rain+glow -> DaVinci (teal shadows, amber highlights) -> sound: rain -18dB, paw splashes, lantern hum, piano.
WORKFLOW: 1 sheet+palette 2 keyframes 3 animate approved only 4 reject ear/scarf/eye drift 5 grade+sound last.
SCENES: 1 Rainy street, puddle shake, lantern dark. 2 Alley, dripping awnings, wet scarf. 3 Market, lantern flickers. 4 Bridge, wind threatens flame, Milo shields it. 5 Rooftop dawn, gold glow, rain stops, Milo sleeps curled round it.
VERDICT: lock identity, seed, palette, sound; change only action+light — Milo stays Milo.`;

if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`entry length ${entry.length} outside 1-1000`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
console.log(`\n[${entry.length} chars]`);
