// Makes the Foundry icons for the Volatile Vial and the four Field Vials (Bomber, Chirurgeon, Mutagenist, Toxicologist), drawn as shaded vector icons so they are easy to tell apart at the small
// sizes Foundry draws item icons (a character sheet row, the hotbar, the chat card). Each has the shape of the site's art (a tilted flask with a cork, a rope and a studded leather collar, and a
// rounded body) with clean edges and simplified features, but is shaded to look like the real object: translucent glass with reflections, liquid that rolls off at the edges like a cylinder, a
// textured cork, leather with metal rivets, and soft highlights. The styling follows Foundry's own potion icons (a bright glass rim, a clear empty part of the glass, a glowing liquid surface, a tinted glow and a soft shadow). The site's art, which is too detailed to read at a small size, is not touched (and is shown in the item's description instead).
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
const SCALE = 0.76;

// The flask is drawn upright in a 300 x 612 box (the proportions of the art), then tilted.
const BODY = "M76 205 C76 238 2 232 2 300 L2 540 C2 578 34 606 76 606 L224 606 C266 606 297 578 297 540 L297 300 C297 232 238 238 238 205 Z";

// Colour helpers: a liquid colour is drawn as a gradient from a lighter top to a deeper bottom.
const mix = (hex, to, t) => {
  const c = (h, i) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16);
  return "#" + [0, 1, 2].map((i) => Math.round(c(hex, i) + (to - c(hex, i)) * t).toString(16).padStart(2, "0")).join("");
};
const lighten = (hex, t) => mix(hex, 255, t);
const darken = (hex, t) => mix(hex, 0, t);

// Gradients made on the way, keyed by colour so a colour used twice is defined once.
function makeGradients() {
  const defs = new Map();
  const fill = (hex) => {
    const id = "c" + hex.slice(1);
    if (!defs.has(id)) defs.set(id, `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${lighten(hex, 0.28)}"/><stop offset=".55" stop-color="${hex}"/><stop offset="1" stop-color="${darken(hex, 0.3)}"/></linearGradient>`);
    return `url(#${id})`;
  };
  const sphere = (hex) => {
    const id = "s" + hex.slice(1);
    if (!defs.has(id)) defs.set(id, `<radialGradient id="${id}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff" stop-opacity=".95"/><stop offset=".35" stop-color="${lighten(hex, 0.5)}" stop-opacity=".9"/><stop offset="1" stop-color="${hex}" stop-opacity=".85"/></radialGradient>`);
    return `url(#${id})`;
  };
  return { fill, sphere, defs };
}

// What is in the glass (clipped to the body). The liquid's top is at about y = 300. A swirl is a soft ribbon, a lighter line with a little blur.
const LIQUIDS = {
  // Layers of green, yellow and amber, each with a pale swirl.
  "volatile-vial": (g) => `
    <rect x="0" y="440" width="300" height="180" fill="${g.fill("#e0861b")}"/>
    <path d="M0 470 Q50 440 100 470 T200 470 T300 470 V330 H0 Z" fill="${g.fill("#f0d238")}"/>
    <path d="M0 392 Q50 362 100 392 T200 392 T300 392 V290 H0 Z" fill="${g.fill("#7fcb45")}"/>
    <g filter="url(#soft)" fill="none" stroke-linecap="round">
      <path d="M30 346 C70 316 130 340 110 372 C96 394 60 388 66 368" stroke="#dcf7a0" stroke-width="12" opacity=".85"/>
      <path d="M180 430 C220 410 262 430 240 454" stroke="#fff4b0" stroke-width="11" opacity=".85"/>
      <path d="M60 540 C100 518 150 540 130 568" stroke="#ffc46a" stroke-width="12" opacity=".85"/>
    </g>`,
  // Four liquids that don't mix: green, blue, pale and orange, in swirled bands.
  "bomber-field-vial": (g) => `
    <rect x="0" y="290" width="300" height="330" fill="${g.fill("#37b6e8")}"/>
    <path d="M0 300 C60 290 90 340 150 336 C210 332 240 300 300 316 V380 C240 364 200 410 140 400 C80 390 50 360 0 380 Z" fill="${g.fill("#43c455")}"/>
    <path d="M0 410 C70 396 100 450 170 440 C230 432 260 420 300 440 V520 C250 500 210 540 150 530 C90 520 50 490 0 510 Z" fill="${g.fill("#f0861c")}"/>
    <path d="M0 540 C60 530 110 570 170 560 C230 550 270 556 300 566 V620 H0 Z" fill="${g.fill("#43c455")}"/>
    <g filter="url(#soft)" fill="none" stroke-linecap="round" stroke="#eafcff" stroke-width="12" opacity=".85">
      <path d="M40 330 C80 340 100 310 130 322"/><path d="M170 470 C200 450 240 460 250 488"/>
    </g>`,
  // A rust-red liquid with dark clots and green flecks of herb.
  "chirurgeon-field-vial": (g) => `
    <path d="M0 300 H300 V620 H0 Z" fill="${g.fill("#c9362c")}"/>
    <g filter="url(#soft)" fill="#7a1612" opacity=".85">
      <ellipse cx="80" cy="380" rx="44" ry="30"/><ellipse cx="200" cy="440" rx="52" ry="34"/><ellipse cx="110" cy="520" rx="46" ry="30"/><ellipse cx="236" cy="350" rx="30" ry="22"/>
    </g>
    <path d="M30 330 C70 312 110 330 120 350" fill="none" stroke="#ff8a70" stroke-width="12" stroke-linecap="round" filter="url(#soft)" opacity=".8"/>
    <path d="M150 380 l22 -14 l8 22 z M60 450 l22 -12 l6 22 z M190 540 l22 -12 l6 22 z M240 480 l18 -10 l6 20 z" fill="#46b85a"/>`,
  // A pearly liquid with pale violet and blue swirls.
  "mutagenist-field-vial": (g) => `
    <path d="M0 300 H300 V620 H0 Z" fill="${g.fill("#efe9ee")}"/>
    <g filter="url(#soft)" fill="none" stroke-linecap="round" stroke-width="13">
      <path d="M40 360 C60 320 150 330 150 380 C150 430 80 430 84 392 C86 364 128 366 124 392" stroke="#a48af0"/>
      <path d="M190 330 C250 340 262 400 214 420 C176 436 160 470 196 486" stroke="#b4d0ff"/>
      <path d="M40 500 C80 480 130 520 170 510 C210 500 240 520 262 540" stroke="#d2c0f8"/>
    </g>`,
  // A dark green oily liquid, with bright green strands clinging to the glass.
  "toxicologist-field-vial": (g) => `
    <path d="M0 300 H300 V620 H0 Z" fill="${g.fill("#0f4f2b")}"/>
    <g filter="url(#soft)" fill="none" stroke-linecap="round" stroke-width="14" stroke="#58dc4a">
      <path d="M30 300 C40 360 70 380 64 430 C60 460 84 470 78 500"/>
      <path d="M230 300 C226 340 250 360 244 400 C240 430 262 450 256 480"/>
      <path d="M140 300 C150 340 130 370 150 410" stroke="#8cff74" stroke-width="11"/>
    </g>
    <circle cx="120" cy="470" r="17" fill="${g.sphere("#58dc4a")}"/><circle cx="196" cy="520" r="22" fill="${g.sphere("#58dc4a")}"/><circle cx="208" cy="436" r="11" fill="${g.sphere("#58dc4a")}"/>`,
};

// The colour of the glow behind each bottle, like the tinted backgrounds of Foundry's own potion icons.
const TINTS = { "volatile-vial": "#9ab52e", "bomber-field-vial": "#2f86bd", "chirurgeon-field-vial": "#b8433a", "mutagenist-field-vial": "#8b72c9", "toxicologist-field-vial": "#2f9a52" };

const COMMON_DEFS = `
    <clipPath id="body"><path d="${BODY}"/></clipPath>
    <clipPath id="corkClip"><rect x="84" y="4" width="146" height="72" rx="18"/></clipPath>
    <clipPath id="leatherClip"><rect x="76" y="92" width="162" height="116" rx="16"/></clipPath>
    <filter id="soft" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="2.2"/></filter>
    <filter id="blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3"/></filter>
    <filter id="glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="14"/></filter>
    <filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 .25  0 0 0 0 .14  0 0 0 0 .05  0 0 0 1.4 -.35"/></filter>
    <filter id="leather" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".5" numOctaves="2" seed="9" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1.1 -.35"/></filter>
    <linearGradient id="roll" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset=".16" stop-color="#000" stop-opacity=".05"/><stop offset=".62" stop-color="#fff" stop-opacity=".1"/><stop offset=".84" stop-color="#000" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></linearGradient>
    <linearGradient id="glassRim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4fbff"/><stop offset=".5" stop-color="#9ab8c6"/><stop offset="1" stop-color="#5f7f90"/></linearGradient>
    <linearGradient id="spec" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".7" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity=".05"/></linearGradient>
    <linearGradient id="cork" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8b5a2b"/><stop offset=".3" stop-color="#cf9a5c"/><stop offset=".65" stop-color="#b8814a"/><stop offset="1" stop-color="#7a4b22"/></linearGradient>
    <linearGradient id="rope" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ead2a0"/><stop offset=".5" stop-color="#c9a96c"/><stop offset="1" stop-color="#8f7343"/></linearGradient>
    <linearGradient id="leatherFill" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3c2c1d"/><stop offset=".3" stop-color="#6f5539"/><stop offset=".7" stop-color="#5a432d"/><stop offset="1" stop-color="#2f2216"/></linearGradient>
    <radialGradient id="rivet" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fffdf0"/><stop offset=".45" stop-color="#c9c4ad"/><stop offset="1" stop-color="#5d5a4b"/></radialGradient>
    <clipPath id="liq"><path d="M-10 300 A160 22 0 0 1 310 300 V640 H-10 Z"/></clipPath>
    <linearGradient id="glassFill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d8f0ff" stop-opacity=".22"/><stop offset=".5" stop-color="#9cc8e0" stop-opacity=".1"/><stop offset="1" stop-color="#d8f0ff" stop-opacity=".18"/></linearGradient>
    <radialGradient id="surface" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="#fff" stop-opacity=".12"/></radialGradient>`;

function svg(name) {
  const g = makeGradients();
  const liquid = LIQUIDS[name](g);
  const tint = TINTS[name];
  const defs = COMMON_DEFS + `<radialGradient id="backdrop" cx=".5" cy=".48" r=".62"><stop offset="0" stop-color="${lighten(tint, 0.05)}" stop-opacity=".95"/><stop offset=".55" stop-color="${darken(tint, 0.55)}"/><stop offset="1" stop-color="${darken(tint, 0.88)}"/></radialGradient>` + [...g.defs.values()].join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}" viewBox="0 0 512 512">
  <defs>${defs}</defs>
  <rect width="512" height="512" fill="url(#backdrop)"/>
  <g transform="translate(256 256) rotate(${TILT}) scale(${SCALE}) translate(-150 -306)">
    <g filter="url(#glow)" opacity=".55"><path d="${BODY}" fill="${lighten(tint, 0.35)}"/></g>
    <g filter="url(#glow)" opacity=".55" transform="translate(26 30)"><path d="${BODY}" fill="#000"/></g>
    <path d="${BODY}" fill="url(#glassFill)"/>
    <g clip-path="url(#body)">
      <g clip-path="url(#liq)">${liquid}</g>
      <rect x="0" y="0" width="300" height="620" fill="url(#roll)" opacity=".75"/>
      <ellipse cx="150" cy="300" rx="150" ry="22" fill="url(#surface)"/>
      <path d="M10 304 A140 18 0 0 0 290 304" fill="none" stroke="#fff" stroke-width="5" opacity=".7" filter="url(#soft)"/>
      <ellipse cx="150" cy="598" rx="118" ry="13" fill="#fff" opacity=".16" filter="url(#blur)"/>
    </g>
    <rect x="18" y="292" width="26" height="210" rx="13" fill="url(#spec)" filter="url(#soft)"/>
    <ellipse cx="31" cy="522" rx="9" ry="9" fill="#fff" opacity=".7" filter="url(#soft)"/>
    <rect x="270" y="308" width="8" height="120" rx="4" fill="#fff" opacity=".45" filter="url(#soft)"/>
    <path d="M60 222 C48 236 22 240 14 262" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6" filter="url(#soft)"/>
    <path d="${BODY}" fill="none" stroke="#06121a" stroke-width="15" stroke-linejoin="round" opacity=".55"/>
    <path d="${BODY}" fill="none" stroke="url(#glassRim)" stroke-width="10" stroke-linejoin="round"/>
    <path d="${BODY}" fill="none" stroke="#fff" stroke-width="2.5" stroke-linejoin="round" opacity=".7" transform="translate(150 306) scale(.975) translate(-150 -306)"/>
    <rect x="76" y="92" width="162" height="116" rx="16" fill="url(#leatherFill)"/>
    <rect x="60" y="80" width="194" height="140" fill="#000" filter="url(#leather)" opacity=".5" clip-path="url(#leatherClip)"/>
    <rect x="76" y="92" width="162" height="116" rx="16" fill="none" stroke="#1c140c" stroke-width="3"/>
    <rect x="84" y="102" width="146" height="9" rx="4.5" fill="#fff" opacity=".12"/>
    <path d="M92 192 H222" stroke="#b69b72" stroke-width="3.5" stroke-dasharray="10 8" stroke-linecap="round" opacity=".85"/>
    <g>
      <circle cx="112" cy="152" r="12" fill="url(#rivet)" stroke="#2a241a" stroke-width="3"/><circle cx="157" cy="152" r="12" fill="url(#rivet)" stroke="#2a241a" stroke-width="3"/><circle cx="202" cy="152" r="12" fill="url(#rivet)" stroke="#2a241a" stroke-width="3"/>
    </g>
    <rect x="66" y="70" width="182" height="30" rx="15" fill="url(#rope)" stroke="#4f3d1f" stroke-width="3"/>
    <path d="M86 74 l12 22 M112 74 l12 22 M138 74 l12 22 M164 74 l12 22 M190 74 l12 22 M216 74 l12 22" stroke="#6f5530" stroke-width="3.5" stroke-linecap="round" opacity=".75"/>
    <rect x="84" y="4" width="146" height="72" rx="18" fill="url(#cork)"/>
    <rect x="70" y="-6" width="174" height="92" fill="#000" filter="url(#grain)" opacity=".8" clip-path="url(#corkClip)"/>
    <path d="M94 28 H220 M94 52 H220" stroke="#4f2f12" stroke-width="3.5" stroke-linecap="round" opacity=".5"/>
    <rect x="98" y="10" width="44" height="9" rx="4.5" fill="#f1cf9b" opacity=".55" filter="url(#soft)"/>
    <rect x="84" y="4" width="146" height="72" rx="18" fill="none" stroke="#3b2310" stroke-width="3"/>
  </g>
  <g fill="#fff" filter="url(#blur)" opacity=".85">
    <circle cx="70" cy="104" r="3"/><circle cx="448" cy="170" r="3.5"/><circle cx="428" cy="410" r="2.5"/><circle cx="94" cy="388" r="2.5"/><circle cx="404" cy="76" r="2.5"/>
  </g>
</svg>`;
}

module.exports = { svg, LIQUIDS, SIZE };

if (require.main === module) {
  (async () => {
    fs.mkdirSync(OUT, { recursive: true });
    for (const name of Object.keys(LIQUIDS)) {
      await sharp(Buffer.from(svg(name))).modulate({ saturation: 1.18 }).png().toFile(path.join(OUT, `${name}.png`));
      console.log(`${name} -> ${SIZE}x${SIZE}`);
    }
  })();
}
