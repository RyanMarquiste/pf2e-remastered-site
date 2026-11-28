// Makes the Foundry icons for the Volatile Vial and the four Field Vials (Bomber, Chirurgeon, Mutagenist, Toxicologist) from the site's art in src/images, simplified so they are easy to tell
// apart at the small sizes Foundry draws item icons (a character sheet row, the hotbar, the chat card). Each picture is cropped to the bottle and enlarged, its fine texture is smoothed
// away, the colours are made stronger and are reduced to a small palette, so the liquid reads as a few bold areas of colour. Only the Foundry files are made: the site's own art is not touched.
// Saved as marquiste-additions/images/<name>.png (square, black background, 512 px), the same files the items already point at. Run it again if the site art changes:
//   node foundry/make-vial-icons.cjs
// (foundry/make-icons.ps1 makes the other icons; it leaves these five alone.) It needs the `sharp` package (npm install sharp in a scratch folder, then run it with NODE_PATH set to that
// folder's node_modules).
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const ROOT = __dirname;
const SRC = path.join(ROOT, "..", "src", "images");
const OUT = path.join(ROOT, "marquiste-additions", "images");
const SIZE = 512;

// fit: the longest side of the bottle in the 512 px square; median: how strongly the texture is smoothed; colours: the size of the palette; sat, contrast, brighten and gamma: the colour.
// The Toxicologist's vial is a dark green that vanishes at a small size, so it is lifted the most.
const SETTINGS = {
  "volatile-vial": { fit: 500, median: 15, colours: 24, sat: 1.7, contrast: 1.25, brighten: 1.1, gamma: 1 },
  "bomber-field-vial": { fit: 500, median: 19, colours: 14, sat: 1.8, contrast: 1.25, brighten: 1.1, gamma: 1 },
  "chirurgeon-field-vial": { fit: 500, median: 15, colours: 24, sat: 1.7, contrast: 1.25, brighten: 1.1, gamma: 1 },
  "mutagenist-field-vial": { fit: 500, median: 11, colours: 28, sat: 1.4, contrast: 1.15, brighten: 1.0, gamma: 1 },
  "toxicologist-field-vial": { fit: 500, median: 15, colours: 24, sat: 2.2, contrast: 1.2, brighten: 1.6, gamma: 1.6 },
};

async function make(name, v) {
  const trimmed = await sharp(path.join(SRC, `${name}.png`)).trim().toBuffer();
  const { width, height } = await sharp(trimmed).metadata();
  const scale = v.fit / Math.max(width, height);
  let art = sharp(trimmed).resize(Math.round(width * scale), Math.round(height * scale), { kernel: "lanczos3" }).median(v.median);
  if (v.gamma !== 1) art = art.gamma(v.gamma);
  art = art.modulate({ saturation: v.sat, brightness: v.brighten }).linear(v.contrast, -(128 * v.contrast - 128));
  const flat = await sharp({ create: { width: SIZE, height: SIZE, channels: 3, background: "#000" } })
    .composite([{ input: await art.png().toBuffer(), gravity: "center" }])
    .png()
    .toBuffer();
  return sharp(flat).png({ palette: true, colours: v.colours, dither: 0 }).toBuffer();
}

(async () => {
  for (const [name, settings] of Object.entries(SETTINGS)) {
    fs.writeFileSync(path.join(OUT, `${name}.png`), await make(name, settings));
    console.log(`${name} -> ${SIZE}x${SIZE}`);
  }
})();
