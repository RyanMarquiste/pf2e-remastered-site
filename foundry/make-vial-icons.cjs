// Makes the Foundry icons for the Volatile Vial and the four Field Vials (Bomber, Chirurgeon, Mutagenist, Toxicologist), drawn as clean vector icons so they are easy to tell apart at the small
// sizes Foundry draws item icons (a character sheet row, the hotbar, the chat card). Each has the shape of the site's art (a tilted flask with a cork, a rope and a studded leather collar,
// and a rounded body) but with bold clean lines and flat colours: a few shapes for the liquid instead of the painted detail. The site's art, which is too detailed to read at a small size, is
// not touched (and is shown in the item's description instead).
// Saved as marquiste-additions/images/<name>.png (square, black background, 512 px), the same files the items already point at. Run it again after changing a drawing:
//   node foundry/make-vial-icons.cjs
// (foundry/make-icons.ps1 makes the other icons; it leaves these five alone.) It needs the `sharp` package (npm install sharp in a scratch folder, then run it with NODE_PATH set to that
// folder's node_modules). `node foundry/make-vial-icons.cjs <folder>` writes the pictures to that folder instead.
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const OUT = process.argv[2] ? path.resolve(process.argv[2]) : path.join(__dirname, "marquiste-additions", "images");
const SIZE = 512;
const TILT = 17.8; // degrees clockwise, as in the art

// The flask is drawn upright in a 300 x 612 box (the proportions of the art), then tilted.
const BODY = "M76 205 C76 238 2 232 2 300 L2 540 C2 578 34 606 76 606 L224 606 C266 606 297 578 297 540 L297 300 C297 232 238 238 238 205 Z";
const GLASS = "#d6e8f0";
const LINE = "#1b1208";

// What is in the glass (clipped to the body). The liquid's top is at about y = 300.
const LIQUIDS = {
  // Layers of green, yellow and amber, each with a pale swirl, and a wisp of vapour above.
  "volatile-vial": `
    <rect x="0" y="470" width="300" height="150" fill="#e0861b"/>
    <path d="M0 470 Q50 440 100 470 T200 470 T300 470 V380 H0 Z" fill="#f2d73a"/>
    <path d="M0 392 Q50 362 100 392 T200 392 T300 392 V290 H0 Z" fill="#86d24a"/>
    <path d="M30 346 C70 316 130 340 110 372 C96 394 60 388 66 368" fill="none" stroke="#d9f58a" stroke-width="12" stroke-linecap="round"/>
    <path d="M180 430 C220 410 262 430 240 454" fill="none" stroke="#fff3a0" stroke-width="11" stroke-linecap="round"/>
    <path d="M60 540 C100 518 150 540 130 568" fill="none" stroke="#ffb454" stroke-width="12" stroke-linecap="round"/>`,
  // Four liquids that don't mix: green, blue, pale and orange, in bold swirled bands.
  "bomber-field-vial": `
    <rect x="0" y="290" width="300" height="330" fill="#3cc0ec"/>
    <path d="M0 300 C60 290 90 340 150 336 C210 332 240 300 300 316 V380 C240 364 200 410 140 400 C80 390 50 360 0 380 Z" fill="#46c957"/>
    <path d="M0 410 C70 396 100 450 170 440 C230 432 260 420 300 440 V520 C250 500 210 540 150 530 C90 520 50 490 0 510 Z" fill="#f48a1e"/>
    <path d="M0 540 C60 530 110 570 170 560 C230 550 270 556 300 566 V620 H0 Z" fill="#46c957"/>
    <path d="M40 330 C80 340 100 310 130 322" fill="none" stroke="#e8fbff" stroke-width="12" stroke-linecap="round"/>
    <path d="M170 470 C200 450 240 460 250 488" fill="none" stroke="#e8fbff" stroke-width="12" stroke-linecap="round"/>`,
  // A rust-red liquid with dark clots and green flecks of herb.
  "chirurgeon-field-vial": `
    <path d="M0 300 Q50 276 100 300 T200 300 T300 300 V620 H0 Z" fill="#cf3027"/>
    <ellipse cx="80" cy="380" rx="44" ry="30" fill="#8c1814"/><ellipse cx="200" cy="440" rx="52" ry="34" fill="#8c1814"/>
    <ellipse cx="110" cy="520" rx="46" ry="30" fill="#8c1814"/><ellipse cx="236" cy="350" rx="30" ry="22" fill="#8c1814"/>
    <path d="M30 330 C70 312 110 330 120 350" fill="none" stroke="#ff7a62" stroke-width="12" stroke-linecap="round"/>
    <path d="M150 380 l22 -14 l8 22 z M60 450 l22 -12 l6 22 z M190 540 l22 -12 l6 22 z M240 480 l18 -10 l6 20 z" fill="#4cc760"/>`,
  // A pearly liquid with pale violet swirls and a faint haze above.
  "mutagenist-field-vial": `
    <path d="M0 300 Q50 276 100 300 T200 300 T300 300 V620 H0 Z" fill="#f6f1ee"/>
    <path d="M40 360 C60 320 150 330 150 380 C150 430 80 430 84 392 C86 364 128 366 124 392" fill="none" stroke="#a98cf2" stroke-width="13" stroke-linecap="round"/>
    <path d="M190 330 C250 340 262 400 214 420 C176 436 160 470 196 486" fill="none" stroke="#bcd6ff" stroke-width="13" stroke-linecap="round"/>
    <path d="M40 500 C80 480 130 520 170 510 C210 500 240 520 262 540" fill="none" stroke="#d6c4fa" stroke-width="13" stroke-linecap="round"/>`,
  // A dark green oily liquid, with bright green strands clinging to the glass.
  "toxicologist-field-vial": `
    <path d="M0 300 Q50 276 100 300 T200 300 T300 300 V620 H0 Z" fill="#1f6b3a"/>
    <path d="M0 310 C0 380 30 420 24 480 L2 480 Z" fill="#58e04a"/>
    <path d="M30 300 C40 360 70 380 64 430 C60 460 84 470 78 500" fill="none" stroke="#58e04a" stroke-width="14" stroke-linecap="round"/>
    <path d="M230 300 C226 340 250 360 244 400 C240 430 262 450 256 480" fill="none" stroke="#58e04a" stroke-width="14" stroke-linecap="round"/>
    <path d="M140 300 C150 340 130 370 150 410" fill="none" stroke="#8dff74" stroke-width="11" stroke-linecap="round"/>
    <circle cx="120" cy="470" r="17" fill="#8dff74"/><circle cx="196" cy="520" r="22" fill="#8dff74"/><circle cx="208" cy="436" r="11" fill="#8dff74"/>`,
};

// The parts of the flask, from the bottom up, each with a clean dark line; a light outline is drawn around the whole shape first.
const PARTS = (name) => `
    <path d="${BODY}" fill="#142a35"/>
    <g clip-path="url(#body)">${LIQUIDS[name]}</g>
    <rect x="22" y="292" width="18" height="190" rx="9" fill="#fff" opacity=".6"/>
    <circle cx="31" cy="512" r="9" fill="#fff" opacity=".6"/>
    <rect x="268" y="304" width="9" height="110" rx="4.5" fill="#fff" opacity=".4"/>
    <path d="${BODY}" fill="none" stroke="${GLASS}" stroke-width="9" stroke-linejoin="round"/>
    <path d="${BODY}" fill="none" stroke="${LINE}" stroke-width="3" stroke-linejoin="round" transform="translate(0 0)" opacity=".0"/>
    <rect x="76" y="92" width="162" height="116" rx="16" fill="#5c4630" stroke="${LINE}" stroke-width="6"/>
    <rect x="86" y="104" width="142" height="14" rx="7" fill="#7b6046"/>
    <path d="M92 190 H222" stroke="#a88c68" stroke-width="5" stroke-dasharray="12 9" stroke-linecap="round"/>
    <circle cx="112" cy="152" r="12" fill="#e4e0d2" stroke="${LINE}" stroke-width="5"/><circle cx="157" cy="152" r="12" fill="#e4e0d2" stroke="${LINE}" stroke-width="5"/><circle cx="202" cy="152" r="12" fill="#e4e0d2" stroke="${LINE}" stroke-width="5"/>
    <rect x="66" y="70" width="182" height="30" rx="15" fill="#dcc28c" stroke="${LINE}" stroke-width="6"/>
    <path d="M86 74 l12 22 M112 74 l12 22 M138 74 l12 22 M164 74 l12 22 M190 74 l12 22 M216 74 l12 22" stroke="#8a6b3a" stroke-width="5" stroke-linecap="round"/>
    <rect x="84" y="4" width="146" height="72" rx="18" fill="#b57a3f" stroke="${LINE}" stroke-width="6"/>
    <path d="M96 30 H218 M96 52 H218" stroke="#6b4420" stroke-width="6" stroke-linecap="round"/>
    <rect x="100" y="12" width="40" height="10" rx="5" fill="#d9a468"/>`;

// The same shape drawn once as a thick light line underneath, to give the whole flask a clean outline.
const OUTLINE = `
    <path d="${BODY}" fill="#d6e8f0" stroke="#d6e8f0" stroke-width="26" stroke-linejoin="round"/>
    <rect x="76" y="92" width="162" height="116" rx="16" fill="#d6e8f0" stroke="#d6e8f0" stroke-width="26" stroke-linejoin="round"/>
    <rect x="66" y="70" width="182" height="30" rx="15" fill="#d6e8f0" stroke="#d6e8f0" stroke-width="26" stroke-linejoin="round"/>
    <rect x="84" y="4" width="146" height="72" rx="18" fill="#d6e8f0" stroke="#d6e8f0" stroke-width="26" stroke-linejoin="round"/>`;

// The flask is centred, tilted and scaled to fit the square.
const SCALE = 0.76;
const svg = (name) => `<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}" viewBox="0 0 512 512">
  <defs><clipPath id="body"><path d="${BODY}"/></clipPath></defs>
  <rect width="512" height="512" fill="#000"/>
  <g transform="translate(256 256) rotate(${TILT}) scale(${SCALE}) translate(-150 -306)">${OUTLINE}${PARTS(name)}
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
