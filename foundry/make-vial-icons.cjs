// Makes the Foundry icons for the Volatile Vial and the four Field Vials (Bomber, Chirurgeon, Mutagenist, Toxicologist), drawn as clean vector icons so they are easy to tell apart at the small
// sizes Foundry draws item icons (a character sheet row, the hotbar, the chat card). Each is the same bottle with a bold glass outline and flat colours, and its own liquid and one simple
// mark: the Volatile Vial's two layers and bubbles, the Bomber's coloured bands, the Chirurgeon's cross, the Mutagenist's swirl and the Toxicologist's drip. They are drawn here and not taken
// from the site's art (which is too detailed to read at a small size), and the site's art is not touched.
// Saved as marquiste-additions/images/<name>.png (square, black background, 512 px), the same files the items already point at. Run it again after changing a drawing:
//   node foundry/make-vial-icons.cjs
// (foundry/make-icons.ps1 makes the other icons; it leaves these five alone.) It needs the `sharp` package (npm install sharp in a scratch folder, then run it with NODE_PATH set to that
// folder's node_modules). `node foundry/make-vial-icons.cjs <folder>` writes the pictures to that folder instead.
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const OUT = process.argv[2] ? path.resolve(process.argv[2]) : path.join(__dirname, "marquiste-additions", "images");
const SIZE = 512;

// The bottle. The body path is used for the glass, for what clips the liquid, and for the outline.
const BODY = "M206 170 L206 205 C206 240 92 234 92 300 L92 410 C92 454 126 484 168 484 L344 484 C386 484 420 454 420 410 L420 300 C420 234 306 240 306 205 L306 170 Z";
const GLASS = "#cfe3ee";

// Each vial: what is drawn inside the glass (clipped to the body).
const LIQUIDS = {
  // Two layers, a yellow-green one over an orange one, with a few bubbles.
  "volatile-vial": `
    <rect x="90" y="330" width="340" height="170" fill="#e8861f"/>
    <path d="M90 322 Q148 292 206 322 T322 322 T438 322 V345 H90 Z" fill="#e8861f"/>
    <path d="M90 322 Q148 292 206 322 T322 322 T438 322 V248 H90 Z" fill="#d4ea3a"/>
    <circle cx="200" cy="288" r="16" fill="#f6ff9a"/><circle cx="270" cy="262" r="10" fill="#f6ff9a"/><circle cx="318" cy="300" r="12" fill="#f6ff9a"/>
    <circle cx="300" cy="400" r="13" fill="#ffc46b"/><circle cx="212" cy="440" r="9" fill="#ffc46b"/>`,
  // Wavy bands of orange, green and blue.
  "bomber-field-vial": `
    <rect x="90" y="250" width="340" height="250" fill="#2ba8ff"/>
    <path d="M90 270 Q148 240 206 270 T322 270 T438 270 V340 Q380 372 322 340 T206 340 T90 340 Z" fill="#ff8a1f"/>
    <path d="M90 340 Q148 312 206 340 T322 340 T438 340 V404 Q380 436 322 404 T206 404 T90 404 Z" fill="#3fd45a"/>`,
  // A red liquid with a white cross.
  "chirurgeon-field-vial": `
    <path d="M90 300 Q148 270 206 300 T322 300 T438 300 V500 H90 Z" fill="#e0262a"/>
    <path d="M254 352 h36 v38 h38 v36 h-38 v38 h-36 v-38 h-38 v-36 h38 Z" fill="#ffffff"/>`,
  // A pearl-white liquid with a violet swirl.
  "mutagenist-field-vial": `
    <path d="M90 300 Q148 270 206 300 T322 300 T438 300 V500 H90 Z" fill="#f4f0ff"/>
    <path d="M176 372 C176 326 262 326 262 376 C262 420 206 420 206 384 C206 358 244 356 244 380" fill="none" stroke="#9a6bff" stroke-width="20" stroke-linecap="round"/>
    <path d="M300 340 C330 360 330 400 300 420" fill="none" stroke="#c9b0ff" stroke-width="16" stroke-linecap="round"/>`,
  // A green liquid with a darker drip and bubbles.
  "toxicologist-field-vial": `
    <path d="M90 300 Q148 270 206 300 T322 300 T438 300 V500 H90 Z" fill="#3fe05a"/>
    <path d="M232 300 V380 C232 400 280 400 280 380 V300 Z" fill="#12913a"/>
    <path d="M256 424 C238 448 238 470 256 470 C274 470 274 448 256 424 Z" fill="#12913a"/>
    <circle cx="170" cy="360" r="15" fill="#b8ffc4"/><circle cx="342" cy="400" r="19" fill="#b8ffc4"/><circle cx="330" cy="334" r="9" fill="#b8ffc4"/>`,
};

const svg = (name) => `<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}" viewBox="0 0 512 512">
  <defs><clipPath id="body"><path d="${BODY}"/></clipPath></defs>
  <rect width="512" height="512" fill="#000"/>
  <g transform="translate(256 256) scale(1.04) translate(-256 -272)">
    <path d="${BODY}" fill="#12222c"/>
    <g clip-path="url(#body)">${LIQUIDS[name]}</g>
    <rect x="122" y="272" width="24" height="124" rx="12" fill="#ffffff" opacity=".6"/>
    <circle cx="134" cy="424" r="12" fill="#ffffff" opacity=".6"/>
    <path d="${BODY}" fill="none" stroke="${GLASS}" stroke-width="14" stroke-linejoin="round"/>
    <rect x="192" y="124" width="128" height="40" rx="12" fill="#7c8791" stroke="${GLASS}" stroke-width="10"/>
    <rect x="210" y="44" width="92" height="84" rx="14" fill="#b57a3f" stroke="#5c3a18" stroke-width="10"/>
    <path d="M216 74 H296 M216 98 H296" stroke="#5c3a18" stroke-width="8" stroke-linecap="round"/>
  </g>
</svg>`;

module.exports = { svg, LIQUIDS, SIZE };

if (require.main === module) {
  (async () => {
    fs.mkdirSync(OUT, { recursive: true });
    for (const name of Object.keys(LIQUIDS)) {
      await sharp(Buffer.from(svg(name))).png().toFile(path.join(OUT, `${name}.png`));
      console.log(`${name} -> ${SIZE}x${SIZE}`);
    }
  })();
}
