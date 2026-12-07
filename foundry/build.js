// Generates the Foundry VTT (PF2e system) source files for four modules:
//   - Marquiste Additions (the functional module): the scripts and the Common and Alchemist Enhancements packs.
//   - CorpseCap's Cauldron (a content module): the custom alchemical items: the Mind Doubling and Ichthys mutagens, Insulating Paste and the Dilution Alembic.
//   - CorpseCap's Kitchen (a content module): the Wandering Chef's own items: Flash Cook, the Food Projectile, Food Fight and the kitchen weapons with Kitchen Armaments.
//   - CorpseCap's Library (a content module): items for anyone who uses books: the Bottomless Tome.
// Usage: node foundry/build.js   (then see foundry/README.md to compile the compendium packs)
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const tags = require("./tags"); // the global tags: the long and short names of the Marquiste and Cauldron packages

const MODULE_ID = "marquiste-additions";
const CAULDRON_ID = "corpsecaps-cauldron"; // the content module
const CAULDRON_PACK = "corpsecaps-cauldron";
const KITCHEN_ID = "corpsecaps-kitchen"; // the Wandering Chef content module
const KITCHEN_PACK = "corpsecaps-kitchen";
const LIBRARY_ID = "corpsecaps-library"; // the books content module
const LIBRARY_PACK = "corpsecaps-library";
const FORMULA_PACK = "corpsecaps-formulas"; // labelled "Cauldron Formulas": one formula item for each craftable family
const CLASS_PACK = "marquiste-alchemist-class"; // labelled "Alchemist Enhancements"; the id stays so existing links keep working
const COMMON_PACK = "marquiste-common-enhancements";
const BARD_PACK = "marquiste-bard-class"; // labelled "Bard Enhancements"
const CHEF_PACK = "marquiste-wandering-chef"; // labelled "Wandering Chef Enhancements"
const MACRO_PACK = "marquiste-macros"; // labelled "Marquiste Macros": macros for the GM
const IMG = `modules/${CAULDRON_ID}/images/mind-doubling-mutagen.png`;
const ICHTHYS_IMG = `modules/${CAULDRON_ID}/images/ichthys-mutagen.png`;
const PASTE_IMG = `modules/${CAULDRON_ID}/images/insulating-paste.png`;
const sourceDir = (moduleId, pack) => path.join(__dirname, moduleId, "packs", "_source", pack);

const ALPHANUM = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const makeId = (seed) => {
  const hash = crypto.createHash("sha1").update(seed).digest();
  return Array.from({ length: 16 }, (_, i) => ALPHANUM[hash[i] % ALPHANUM.length]).join("");
};
const uuidOf = (id) => `Compendium.${CAULDRON_ID}.${CAULDRON_PACK}.Item.${id}`;
const classUuidOf = (id) => `Compendium.${MODULE_ID}.${CLASS_PACK}.Item.${id}`;
const chefUuidOf = (id) => `Compendium.${MODULE_ID}.${CHEF_PACK}.Item.${id}`;
const kitchenUuidOf = (id) => `Compendium.${KITCHEN_ID}.${KITCHEN_PACK}.Item.${id}`;
const libraryUuidOf = (id) => `Compendium.${LIBRARY_ID}.${LIBRARY_PACK}.Item.${id}`;

const publication = { license: "ORC", remaster: true, title: tags.cauldron.long }; // the Cauldron's items
const kitchenPublication = { license: "ORC", remaster: true, title: tags.kitchen.long }; // the Kitchen's items
const libraryPublication = { license: "ORC", remaster: true, title: tags.library.long }; // the Library's items
const modulePublication = { license: "ORC", remaster: true, title: "Marquiste Additions" }; // the Alchemist items

const tiers = [
  { name: "Lesser", level: 1, bonus: 1, gp: 4, duration: { unit: "minutes", value: 1, text: "1 minute" } },
  { name: "Moderate", level: 3, bonus: 2, gp: 12, duration: { unit: "minutes", value: 10, text: "10 minutes" } },
  { name: "Greater", level: 11, bonus: 3, gp: 300, duration: { unit: "hours", value: 1, text: "1 hour" } },
  { name: "Major", level: 17, bonus: 4, gp: 3000, duration: { unit: "hours", value: 1, text: "1 hour" } },
];

const thinkingId = makeId("action:co-ordinated-thinking");

const thinkingText =
  "<p><strong>Requirements</strong> You are under the effects of a Mind Doubling Mutagen</p>" +
  "<hr />" +
  "<p>On your turn, one of your brains works through a problem while the other keeps hold of the body. " +
  "You @UUID[Compendium.pf2e.actionspf2e.Item.1OagaWtBpVXExToo]{Recall Knowledge} with a skill in which you are at least trained.</p>";

const featText =
  "<p><strong>Mutant Innervation</strong> If you have the Mutant Innervation feat, your brains have become adept at working " +
  "together to fend off mental attacks. Whenever you attempt a saving throw against a mental effect, roll twice and take " +
  "the better of the two results. This is a fortune effect.</p>";

const items = [];

items.push({
  _id: thinkingId,
  img: "systems/pf2e/icons/actions/FreeAction.webp",
  name: "Co-ordinated Thinking",
  type: "action",
  system: {
    actionType: { value: "free" },
    actions: { value: null },
    category: "interaction",
    description: { value: thinkingText },
    frequency: { max: 1, per: "round" },
    publication,
    rules: [],
    traits: { rarity: "common", value: ["concentrate"] },
  },
});

// The drawback doesn't change with the mutagen's tier, so one effect serves them all. It is granted by the benefits effect
// and removed with it, so it has no duration of its own.
const drawbackId = makeId("effect:drawback");
const drawbackText =
  "<p><strong>Drawback</strong> The two brains can interact poorly when handing off control of the body, giving you a –1 item " +
  "penalty to Dexterity-based skill checks and a –2 item penalty to Reflex saves. Mental damage hits you harder, as your " +
  "increased brain capacity has more to lose, giving you weakness 5 to mental damage.</p>";
items.push({
  _id: drawbackId,
  img: IMG,
  name: "Effect: Mind Doubling Mutagen Drawback",
  type: "effect",
  system: {
    description: { value: "<p>Granted by the Mind Doubling Mutagen effect, and removed with it.</p>" + drawbackText },
    duration: { expiry: null, sustained: false, unit: "unlimited", value: -1 },
    level: { value: 1 },
    publication,
    rules: [
      // Set to true by the Mutagenist Field Vial's script (scripts/alchemist/mutagenist-field-vial.js) while the vial lasts.
      { key: "RollOption", domain: "all", option: "mind-doubling-drawback-suppressed", value: false },
      {
        key: "FlatModifier",
        selector: ["acrobatics", "stealth", "thievery"],
        slug: "mind-doubling-mutagen-drawback-skills",
        type: "item",
        value: -1,
        predicate: [{ not: "mind-doubling-drawback-suppressed" }],
      },
      {
        key: "FlatModifier",
        selector: "reflex",
        slug: "mind-doubling-mutagen-drawback-reflex",
        type: "item",
        value: -2,
        predicate: [{ not: "mind-doubling-drawback-suppressed" }],
      },
      { key: "Weakness", type: "mental", value: 5, predicate: [{ not: "mind-doubling-drawback-suppressed" }] },
    ],
    start: { initiative: null, value: 0 },
    tokenIcon: { show: true },
    traits: { rarity: "common", value: [] },
  },
});

for (const t of tiers) {
  const effectId = makeId(`effect:${t.name}`);
  const itemId = makeId(`item:${t.name}`);
  const b = t.bonus;
  const dur = t.duration;

  const benefit =
    `<p><strong>Benefit</strong> You gain a +${b} item bonus to Perception checks and Intelligence-based skill checks ` +
    `(Arcana, Crafting, Lore, Occultism, and Society), and a +${b} item bonus to saving throws against mental and emotion effects. ` +
    `You gain access to the Co-ordinated Thinking action, described below.</p>`;
  const drawback =
    "<p><strong>Drawback</strong> The two brains can interact poorly when handing off control of the body, giving you a –1 item " +
    "penalty to Dexterity-based skill checks and a –2 item penalty to Reflex saves. Mental damage hits you harder, as your " +
    "increased brain capacity has more to lose, giving you weakness 5 to mental damage.</p>";
  const body =
    "<p>The top of your skull grows and expands as your brain develops into two distinct, full-sized halves. Each half can " +
    "operate independently, and the two share a channel of mental communication. Others may notice a subtle shift in your " +
    "personality, from analytic, logical, and pragmatic to inspired, creative, and innovative, as one brain or the other takes " +
    "priority, and your body occasionally tics as the brains switch which of them controls it.</p>";

  items.push({
    _id: itemId,
    img: IMG,
    name: `Mind Doubling Mutagen (${t.name})`,
    type: "consumable",
    system: {
      baseItem: null,
      bulk: { value: 0.1 },
      category: "mutagen",
      containerId: null,
      damage: null,
      description: {
        value:
          `<p><strong>Activate</strong> <span class="action-glyph">A</span> (manipulate)</p><hr />` +
          `<p><em>A thick pink liquid swirled with ribbons of cream that circle slowly in two separate currents. ` +
          `It has no smell at all, not even a faint chemical tang.</em></p>` +
          body +
          benefit +
          drawback +
          `<p><strong>Duration</strong> ${dur.text}.</p>` +
          `<p>@UUID[${uuidOf(effectId)}]</p>` +
          `<hr /><h2>Co-ordinated Thinking <span class="action-glyph">F</span> (concentrate)</h2>` +
          `<p><strong>Frequency</strong> once per round; <strong>Requirements</strong> You are under the effects of a Mind Doubling Mutagen</p>` +
          `<p>On your turn, one of your brains works through a problem while the other keeps hold of the body. You Recall Knowledge ` +
          `with a skill in which you are at least trained.</p>` +
          `<hr />` +
          featText,
      },
      hardness: 0,
      hp: { max: 0, value: 0 },
      level: { value: t.level },
      material: { grade: null, type: null },
      price: { value: { gp: t.gp } },
      publication,
      quantity: 1,
      rules: [],
      size: "med",
      traits: { rarity: "common", value: ["alchemical", "consumable", "elixir", "mutagen", "polymorph"] },
      usage: { value: "held-in-one-hand" },
      uses: { autoDestroy: true, max: 1, value: 1 },
    },
  });

  const featId = makeId(`effect:feat:${t.name}`);
  const expiry = { expiry: "turn-start", sustained: false, unit: dur.unit, value: dur.value };
  const common = {
    duration: expiry,
    level: { value: t.level },
    publication,
    start: { initiative: null, value: 0 },
    tokenIcon: { show: true },
    traits: { rarity: "common", value: [] },
  };

  // Benefits: the main effect, which also grants the drawback effect and, for characters with the feat, the feat effect.
  items.push({
    _id: effectId,
    img: IMG,
    name: `Effect: Mind Doubling Mutagen (${t.name})`,
    type: "effect",
    system: {
      ...common,
      description: {
        value:
          `<p>Granted by @UUID[${uuidOf(itemId)}]</p>` + benefit +
          `<p>This effect also applies @UUID[${uuidOf(drawbackId)}]` +
          ` and, if you have the Mutant Innervation feat, @UUID[${uuidOf(featId)}].</p>`,
      },
      rules: [
        {
          key: "FlatModifier",
          selector: ["perception", "arcana", "crafting", "lore-skill-check", "occultism", "society"],
          slug: "mind-doubling-mutagen-bonus",
          type: "item",
          value: b,
        },
        {
          key: "FlatModifier",
          selector: "saving-throw",
          predicate: [{ or: ["item:trait:mental", "item:trait:emotion"] }],
          slug: "mind-doubling-mutagen-save-bonus",
          type: "item",
          value: b,
        },
        { key: "GrantItem", uuid: uuidOf(thinkingId) },
        { key: "GrantItem", uuid: uuidOf(drawbackId) },
        { key: "GrantItem", uuid: uuidOf(featId), predicate: ["feat:mutant-innervation"] },
      ],
    },
  });

  items.push({
    _id: featId,
    img: IMG,
    name: `Effect: Mind Doubling Mutagen, Mutant Innervation (${t.name})`,
    type: "effect",
    system: {
      ...common,
      description: { value: `<p>Granted by @UUID[${uuidOf(effectId)}] to characters with the Mutant Innervation feat.</p>` + featText },
      rules: [{ key: "RollTwice", keep: "higher", predicate: ["item:trait:mental"], selector: "saving-throw" }],
    },
  });
}


const ichthysTiers = [
  { name: "Lesser", level: 1, bonus: 1, die: 6, dice: 1, gp: 4, duration: { unit: "minutes", value: 1, text: "1 minute" } },
  { name: "Moderate", level: 3, bonus: 2, die: 6, dice: 2, gp: 12, duration: { unit: "minutes", value: 10, text: "10 minutes" } },
  { name: "Greater", level: 11, bonus: 3, die: 8, dice: 3, gp: 300, duration: { unit: "hours", value: 1, text: "1 hour" } },
  { name: "Major", level: 17, bonus: 4, die: 8, dice: 4, gp: 3000, duration: { unit: "hours", value: 1, text: "1 hour" } },
];

for (const t of ichthysTiers) {
  const effectId = makeId(`effect:Ichthys:${t.name}`);
  const itemId = makeId(`item:Ichthys:${t.name}`);
  const b = t.bonus;
  const dur = t.duration;
  const damage = `${t.dice}d${t.die}`;

  const body =
    "<p>While under the effects of this mutagen, your body slims and sleeks into a fish-like form, gills opening along your neck " +
    "and faint scales rippling across your skin.</p>";
  const benefit =
    `<p><strong>Benefit</strong> You gain a swim Speed equal to your land Speed, and you can breathe water. Your unarmed attacks grow ` +
    `razor-edged: you gain a +${b} item bonus to unarmed attack rolls, and your unarmed attacks deal ${damage} slashing damage instead of ` +
    `their normal damage, gain the agile trait, and lose the nonlethal trait. Striking runes don't modify this damage. While you are ` +
    `underwater, you also gain a +${b} item bonus to Perception checks and to Wisdom-based skill checks (Medicine, Nature, Religion, and Survival).</p>`;
  const drawback =
    "<p><strong>Drawback</strong> You can't breathe air. While you are out of water you suffocate as normal, though you can hold your " +
    "breath as usual. Your wet, conductive body gives you weakness 5 to electricity, and your lithe, less bulky frame gives you a " +
    "–1 item penalty to Strength-based skill checks, such as Athletics.</p>";

  items.push({
    _id: itemId,
    img: ICHTHYS_IMG,
    name: `Ichthys Mutagen (${t.name})`,
    type: "consumable",
    system: {
      baseItem: null,
      bulk: { value: 0.1 },
      category: "mutagen",
      containerId: null,
      damage: null,
      description: {
        value:
          `<p><strong>Activate</strong> <span class="action-glyph">A</span> (manipulate)</p><hr />` +
          `<p><em>A small vial of cloudy, brine-scented liquid, flecked with tiny pearlescent scales that drift and glitter when the glass is tilted.</em></p>` +
          body +
          benefit +
          drawback +
          `<p><strong>Duration</strong> ${dur.text}.</p>` +
          `<p>@UUID[${uuidOf(effectId)}]</p>`,
      },
      hardness: 0,
      hp: { max: 0, value: 0 },
      level: { value: t.level },
      material: { grade: null, type: null },
      price: { value: { gp: t.gp } },
      publication,
      quantity: 1,
      rules: [],
      size: "med",
      traits: { rarity: "common", value: ["alchemical", "consumable", "elixir", "mutagen", "polymorph"] },
      usage: { value: "held-in-one-hand" },
      uses: { autoDestroy: true, max: 1, value: 1 },
    },
  });

  items.push({
    _id: effectId,
    img: ICHTHYS_IMG,
    name: `Effect: Ichthys Mutagen (${t.name})`,
    type: "effect",
    system: {
      description: { value: `<p>Granted by @UUID[${uuidOf(itemId)}]</p>` + benefit + drawback },
      duration: { expiry: "turn-start", sustained: false, unit: dur.unit, value: dur.value },
      level: { value: t.level },
      publication,
      rules: [
        { key: "BaseSpeed", selector: "swim", value: "@actor.attributes.speed.value" },
        { key: "FlatModifier", selector: "unarmed-attack-roll", slug: "ichthys-mutagen-attack", type: "item", value: b },
        {
          key: "Strike",
          baseType: "claw",
          category: "unarmed",
          damage: { base: { damageType: "slashing", dice: t.dice, die: `d${t.die}` } },
          group: "brawling",
          img: "icons/commodities/claws/claw-bear-brown-grey.webp",
          label: "Razor Claw",
          range: null,
          slug: "ichthys-razor-claw",
          traits: ["unarmed", "agile"],
        },
        {
          key: "RollOption",
          domain: "all",
          option: "ichthys-underwater",
          label: "Underwater",
          toggleable: true,
          value: false,
        },
        {
          key: "FlatModifier",
          predicate: ["ichthys-underwater"],
          selector: ["perception", "medicine", "nature", "religion", "survival"],
          slug: "ichthys-mutagen-underwater",
          type: "item",
          value: b,
        },
        // Set to true by the Mutagenist Field Vial's script (scripts/alchemist/mutagenist-field-vial.js) while the vial lasts.
        { key: "RollOption", domain: "all", option: "ichthys-drawback-suppressed", value: false },
        {
          key: "FlatModifier",
          predicate: [{ not: "ichthys-drawback-suppressed" }],
          selector: "athletics",
          slug: "ichthys-mutagen-drawback-athletics",
          type: "item",
          value: -1,
        },
        { key: "Weakness", predicate: [{ not: "ichthys-drawback-suppressed" }], type: "electricity", value: 5 },
      ],
      start: { initiative: null, value: 0 },
      tokenIcon: { show: true },
      traits: { rarity: "common", value: [] },
    },
  });
}

const pasteTiers = [
  { name: "Lesser", level: 1, resistance: 5, gp: 4, duration: { unit: "minutes", value: 10, text: "10 minutes" } },
  { name: "Moderate", level: 3, resistance: 10, gp: 12, duration: { unit: "hours", value: 1, text: "1 hour" } },
  { name: "Greater", level: 11, resistance: 15, gp: 300, duration: { unit: "hours", value: 8, text: "8 hours" } },
  { name: "Major", level: 17, resistance: 20, gp: 3000, duration: { unit: "hours", value: 24, text: "24 hours" } },
];

for (const t of pasteTiers) {
  const effectId = makeId(`effect:Paste:${t.name}`);
  const itemId = makeId(`item:Paste:${t.name}`);
  const r = t.resistance;

  const body =
    "<p>When created, Insulating Paste is attuned to one damage type: acid, cold, electricity, or fire.</p>" +
    "<p>Slather Insulating Paste over a willing or unconscious creature's exposed skin. Once applied, it remains as a thin film on the " +
    `creature's skin, granting the creature resistance ${r} to the attuned damage type.</p>`;
  const wearing =
    "<p>Insulating Paste grants 5 instances of protection, regardless of tier. Each time this resistance reduces damage from an attack, " +
    "the paste loses one instance of protection, wearing away a little more. Once it has no instances of protection remaining, the film " +
    "wears away completely and the effect ends immediately, even mid-combat. The effect also ends if its duration runs out, whichever " +
    "happens first.</p>";

  items.push({
    _id: itemId,
    img: PASTE_IMG,
    name: `Insulating Paste (${t.name})`,
    type: "consumable",
    system: {
      baseItem: null,
      bulk: { value: 0.1 },
      category: "other",
      containerId: null,
      damage: null,
      description: {
        value:
          `<p><strong>Activate</strong> <span class="action-glyph">3</span> (manipulate)</p><hr />` +
          `<p><em>A small jar of thick, gritty paste in a dull, chalky grey, flecked with glittering mineral grains. It is smooth enough to spread and smells faintly of stone dust and metal.</em></p>` +
          body +
          wearing +
          `<p><strong>Duration</strong> ${t.duration.text}.</p>` +
          `<p>@UUID[${uuidOf(effectId)}]</p>`,
      },
      hardness: 0,
      hp: { max: 0, value: 0 },
      level: { value: t.level },
      material: { grade: null, type: null },
      price: { value: { gp: t.gp } },
      publication,
      quantity: 1,
      rules: [],
      size: "med",
      traits: { rarity: "common", value: ["alchemical", "consumable"] },
      usage: { value: "held-in-one-hand" },
      uses: { autoDestroy: true, max: 1, value: 1 },
    },
  });

  items.push({
    _id: effectId,
    img: PASTE_IMG,
    name: `Effect: Insulating Paste (${t.name})`,
    type: "effect",
    system: {
      slug: "insulating-paste",
      badge: { type: "counter", value: 5 },
      description: {
        value:
          `<p>Granted by @UUID[${uuidOf(itemId)}]</p>` +
          `<p>Resistance ${r} to the attuned damage type. The badge counts the instances of protection left. Each time this resistance reduces damage from an attack, lower it by one and remove the effect when it reaches 0. While the Marquiste Additions module is active and a GM is connected, a chat message with a button appears each time the paste blocks damage; press it to lower the count.</p>`,
      },
      duration: { expiry: "turn-start", sustained: false, unit: t.duration.unit, value: t.duration.value },
      level: { value: t.level },
      publication,
      rules: [
        {
          key: "ChoiceSet",
          choices: [
            { label: "PF2E.TraitAcid", value: "acid" },
            { label: "PF2E.TraitCold", value: "cold" },
            { label: "PF2E.TraitElectricity", value: "electricity" },
            { label: "PF2E.TraitFire", value: "fire" },
          ],
          flag: "damageType",
          prompt: "Attuned damage type",
        },
        { key: "Resistance", type: "{item|flags.pf2e.rulesSelections.damageType}", value: r },
      ],
      start: { initiative: null, value: 0 },
      tokenIcon: { show: true },
      traits: { rarity: "common", value: [] },
    },
  });
}

// The Dilution Alembic: a tool that separates one elixir into two diluted copies. Its text is the site's (src/articles/dilution-alembic.md); it is only text, with no automation.
// The Diluted trait it hands out is in Marquiste Additions (scripts/common/diluted-trait.js). It has no art on the site yet, so it uses a Foundry alembic icon.
items.push({
  _id: makeId("item:Dilution Alembic"),
  img: "icons/tools/laboratory/alembic-glass-ball-blue.webp",
  name: "Dilution Alembic",
  type: "equipment",
  system: {
    slug: "dilution-alembic",
    baseItem: null,
    bulk: { value: 1 },
    containerId: null,
    description: {
      value:
        "<p><em>A squat glass still with a long, coiled copper tube that splits in two at the end and drips into a pair of stoppered flasks hanging beneath it.</em></p>" +
        "<p><strong>Activate</strong> Dilute (exploration, manipulate); <strong>Duration</strong> 10 minutes<br />" +
        "<strong>Requirements</strong> You have an elixir to dilute that is small enough to fit in the alembic</p><hr />" +
        "<p>You pour an elixir into the alembic, and the apparatus separates it into two copies of that elixir. The elixir you poured in is used up and replaced by the two copies, " +
        "and each gains the diluted trait. What the copies do depends on the elixir:</p>" +
        "<ul>" +
        "<li><p><strong>An elixir whose effect lasts 10 minutes or longer</strong> Each copy has the same effect as the original, but the duration of that effect is half the original's. This includes mutagens, which are elixirs.</p></li>" +
        "<li><p><strong>An elixir whose effect lasts less than 10 minutes or is instantaneous</strong> The elixir is over-diluted. Both copies are useless and have no effect.</p></li>" +
        "</ul>" +
        "<p>An item that already has the diluted trait can't be put into the alembic.</p>" +
        "<p><em>Example: an elixir that lasts 1 hour becomes two elixirs that last 30 minutes each. An elixir that lasts 1 minute becomes two useless elixirs.</em></p>",
    },
    hardness: 0,
    hp: { max: 0, value: 0 },
    level: { value: 5 },
    material: { grade: null, type: null },
    price: { value: { gp: 150 } },
    publication,
    quantity: 1,
    rules: [],
    size: "med",
    traits: { rarity: "common", value: [] },
    usage: { value: "held-in-two-hands" },
  },
});

// Formulas: one blueprint-like item for each craftable family, carrying the Formula trait, so a formula can be found by trait in the Compendium
// Browser and put in a formula book. Each item lists its family's tiers in its flags; the formula book scripts turn that into the formulas a
// character knows. The field vials and coatings are not formulas: they are made only by the Quick Vial action.
// idSeed and slug are only given where two formulas would otherwise share a name (a copied PF2e mutagen's and PF2e's), to keep their ids and slugs apart.
function formulaItem({ family, img, made, rarity = "common", tiers, pub, idSeed = family, slug = null }) {
  const links = tiers.map((t) => `<li>@UUID[${t.uuid}]{${t.name}} (level ${t.level})</li>`).join("");
  return {
    _id: makeId(`formula:${idSeed}`),
    img,
    name: `Formula: ${family}`,
    type: "equipment",
    // A tier that is a copy of a PF2e item says which one (replaces), so the cookbook list can hide the original that the formula now stands in for.
    flags: { [MODULE_ID]: { formula: { tiers: tiers.map((t) => ({ level: t.level, uuid: t.uuid, ...(t.replaces ? { replaces: t.replaces } : {}) })) } } },
    system: {
      baseItem: null,
      bulk: { value: 0 },
      description: {
        value:
          `<p>The formula for ${made}. It is not crafted or carried like other equipment: add it to a formula book on the Crafting tab, and the book teaches you the ` +
          `${family} your level allows.</p><p>It covers:</p><ul>${links}</ul>`,
      },
      hardness: 0,
      hp: { max: 0, value: 0 },
      level: { value: tiers[0].level },
      material: { grade: null, type: null },
      price: { value: { gp: 0 } },
      publication: pub,
      quantity: 1,
      rules: [],
      size: "med",
      slug: slug ?? `formula-${family.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "")}`,
      traits: { rarity, value: ["formula"] },
      usage: { value: "carried" },
    },
  };
}

// The mutagens copied from PF2e (Drakeheart, Cognitive, Juggernaut, Serene, Quicksilver, Bestial and Theatrical), with their benefit and drawback as separate effects, go in Marquiste Additions' Common Enhancements
// pack with a formula for each. Each has its own spec file (see split-mutagen.js). They carry the Marquiste source trait, since they are not part of the Cauldron's own items.
const commonItems = [];
const commonUuidOf = (id) => `Compendium.${MODULE_ID}.${COMMON_PACK}.Item.${id}`;
const pf2eMutagenContext = { items: commonItems, publication: modulePublication, makeId, uuidOf: commonUuidOf, tiers };
const pf2eMutagens = [
  [require("./drakeheart-mutagen")(pf2eMutagenContext), "a mutagen that gives you a drake's scales and keen eyes"],
  [require("./cognitive-mutagen")(pf2eMutagenContext), "a mutagen that clears the mind but dulls the body"],
  [require("./juggernaut-mutagen")(pf2eMutagenContext), "a mutagen that makes the body sturdy and ponderous"],
  [require("./serene-mutagen")(pf2eMutagenContext), "a mutagen that brings inner serenity but dulls the urge to fight"],
  [require("./quicksilver-mutagen")(pf2eMutagenContext), "a mutagen that makes you swift and nimble but fragile"],
  [require("./bestial-mutagen")(pf2eMutagenContext), "a mutagen that turns the body bestial and lumbering"],
  [require("./theatrical-mutagen")(pf2eMutagenContext), "a mutagen that makes you quick and showy but easily distracted"],
];
for (const [{ name, img }, made] of pf2eMutagens) {
  // Each tier says which PF2e mutagen it is a copy of (replaces), so the formula lists can hide PF2e's original and its formula.
  const pf2eIds = require("./mutagen-formulas").find((family) => family.name === name)?.ids ?? [];
  const tierItems = tiers.map((t, i) => {
    const found = commonItems.find((item) => item.name === `${name} (${t.name})`);
    if (!found) throw new Error(`No ${name} (${t.name}) item for its formula`);
    return { name: found.name, level: found.system.level.value, uuid: commonUuidOf(found._id), ...(pf2eIds[i] ? { replaces: `Compendium.pf2e.equipment-srd.Item.${pf2eIds[i]}` } : {}) };
  });
  // The formulas share their names with the Alchemist pack's formulas for PF2e's own mutagens, so each keeps its own id seed and slug.
  commonItems.push(
    formulaItem({
      family: name,
      img,
      made,
      tiers: tierItems,
      pub: modulePublication,
      idSeed: `${name} (CCC)`,
      slug: `formula-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "")}-marquiste`,
    }),
  );
}

// CorpseCap's Cauldron: its own mutagens (Mind Doubling and Ichthys), Insulating Paste and the Dilution Alembic.
const formulaItems = [];
for (const [family, img, made] of [
  ["Mind Doubling Mutagen", IMG, "a mutagen that doubles the mind"],
  ["Ichthys Mutagen", ICHTHYS_IMG, "a mutagen that gives a fish-like form"],
  ["Insulating Paste", PASTE_IMG, "a paste that insulates against energy"],
]) {
  const tierItems = tiers.map((t) => {
    const found = items.find((i) => i.name === `${family} (${t.name})`);
    if (!found) throw new Error(`No ${family} (${t.name}) item for its formula`);
    return { name: found.name, level: found.system.level.value, uuid: uuidOf(found._id) };
  });
  formulaItems.push(formulaItem({ family, img, made, tiers: tierItems, pub: publication }));
}

// The Alchemist-only items go in their own pack, so they can be kept out of the general equipment lists.
const classItems = [];
require("./vials")({
  items: classItems,
  publication: modulePublication,
  makeId,
  uuidOf: classUuidOf,
  img: (name) => `modules/${MODULE_ID}/images/${name}.png`,
});

// The Versatile Vial as a resource: PF2e's Versatile Vials class feature keeps an Alchemist's vials as the quantity of PF2e's Versatile Vial item, which is a bomb. Now that the Volatile Vial
// (made by Quick Vial) is the bomb, this is a copy that is not a weapon, just the number of vials. scripts/alchemist/versatile-vial-resource.js points PF2e's resource rule at it. Its id
// is written into that script (VERSATILE_VIAL_ID), so the id has to stay the one made from this seed.
classItems.push({
  _id: makeId("item:Versatile Vial (resource)"),
  img: "icons/consumables/potions/potion-tube-corked-green.webp",
  name: "Versatile Vial",
  type: "equipment",
  system: {
    slug: "versatile-vial",
    bulk: { value: 0 },
    containerId: null,
    description: {
      value:
        "<p>This tiny glass flask holds the fast-acting chemicals an Alchemist prepares each day. Its quantity is your versatile vials: PF2e sets it when you make your daily preparations, and " +
        "Quick Alchemy and Create Consumable spend it. It is only a count and can't be thrown; the throwable bomb is the Volatile Vial that Quick Vial creates.</p>",
    },
    hardness: 0,
    hp: { max: 0, value: 0 },
    level: { value: 1 },
    material: { grade: null, type: null },
    price: { value: {} },
    publication: modulePublication,
    quantity: 1,
    rules: [],
    size: "med",
    traits: { rarity: "common", value: ["alchemical", "infused"] },
    usage: { value: "carried" },
  },
});

// The Alchemy Formula Book (Blank): a formula book that holds only alchemical items that are not food, for an Alchemist who wants their formulas kept apart from other crafting. The module
// (scripts/common/formula-books.js) treats it as a formula book by its slug, and refuses anything that lacks the alchemical trait or has the alchemical-food tag (those go in a cookbook).
classItems.push({
  _id: makeId("item:Alchemy Formula Book (Blank)"),
  img: "icons/sundries/books/book-worn-green.webp",
  name: "Alchemy Formula Book (Blank)",
  type: "equipment",
  system: {
    slug: "alchemy-formula-book-blank",
    bulk: { value: 0.1 },
    containerId: null,
    description: {
      value:
        "<p>An alchemy formula book is a formula book kept by an alchemist. It holds the formulas for alchemical items, such as elixirs, mutagens, bombs and poisons, and only those: " +
        "alchemical food goes in a cookbook, and a character who wants one book for everything keeps a formula book instead. An alchemist can keep as many alchemy formula books as they like, " +
        "for example one for mutagens and one for bombs.</p>",
    },
    hardness: 0,
    hp: { max: 0, value: 0 },
    level: { value: 0 },
    material: { grade: null, type: null },
    price: { value: { gp: 1 } },
    publication: modulePublication,
    quantity: 1,
    rules: [],
    size: "med",
    traits: { rarity: "common", value: [] },
    usage: { value: "held-in-one-hand" },
  },
});

// Formula items for PF2e's mutagens that start at level 1 (see mutagen-formulas.js), so an Alchemist's mutagen formulas can go in a formula book.
for (const family of require("./mutagen-formulas")) {
  classItems.push(
    formulaItem({
      family: family.name,
      img: family.img,
      made: family.name,
      rarity: family.rarity,
      pub: modulePublication,
      tiers: family.ids.map((id, i) => ({ name: `${family.name} (${tiers[i].name})`, level: tiers[i].level, uuid: `Compendium.pf2e.equipment-srd.Item.${id}` })),
    })
  );
}

// Formula items for PF2e's other tiered alchemical items (see alchemical-formulas.js), such as the Blood Booster.
for (const family of require("./alchemical-formulas")) {
  classItems.push(
    formulaItem({
      family: family.name,
      img: family.img,
      made: family.name,
      rarity: family.rarity,
      pub: modulePublication,
      tiers: family.tiers.map((t) => ({ name: t.name, level: t.level, uuid: `Compendium.pf2e.equipment-srd.Item.${t.id}` })),
    }),
  );
}

// The source trait an item carries (see scripts/common/source-traits.js): Marquiste for Marquiste Additions, Cauldron for CorpseCap's Cauldron. Effects are
// only granted by another item, so they don't carry one.
const SOURCE_TRAITS = { [MODULE_ID]: "marquiste", [CAULDRON_ID]: "cauldron", [KITCHEN_ID]: "kitchen", [LIBRARY_ID]: "library" };

// The site's art for an item goes in its description, to the right of the Appearance paragraph, as it is on the site's stat blocks. It is the site's own picture (src/images, the high
// resolution one, with a transparent background), copied into the module's images/art folder each time this runs. The small square icon each item uses is a separate file.
const ART = [
  { file: "volatile-vial", match: (i) => /^Volatile Vial \(/.test(i.name) },
  { file: "bomber-field-vial", match: (i) => /^Bomber Field Vial \(/.test(i.name) },
  { file: "chirurgeon-field-vial", match: (i) => /^Chirurgeon Field Vial \(/.test(i.name) },
  { file: "mutagenist-field-vial", match: (i) => i.name === "Mutagenist Field Vial" },
  { file: "toxicologist-field-vial", match: (i) => /^Toxicologist Field Vial \(/.test(i.name) },
  { file: "toxic-coating", match: (i) => /^Effect: Toxic Coating \(/.test(i.name) },
  { file: "advanced-toxic-coating", match: (i) => /^Effect: Advanced Toxic Coating \(/.test(i.name) },
  { file: "mind-doubling-mutagen", match: (i) => i.type === "consumable" && /^Mind Doubling Mutagen \(/.test(i.name) },
  { file: "ichthys-mutagen", match: (i) => i.type === "consumable" && /^Ichthys Mutagen \(/.test(i.name) },
  { file: "insulating-paste", match: (i) => i.type === "consumable" && /^Insulating Paste \(/.test(i.name) },
  { file: "cooking-toolkit", match: (i) => i.name === "Cooking Toolkit" },
  { file: "food-projectile", match: (i) => /^Food Projectile \(/.test(i.name) },
];
const pngSize = (file) => {
  const header = fs.readFileSync(file).subarray(16, 24);
  return { width: header.readUInt32BE(0), height: header.readUInt32BE(4) };
};
function addArt(moduleId, item) {
  const description = item.system?.description;
  const art = ART.find((a) => a.match(item));
  if (!art || typeof description?.value !== "string" || description.value.includes("marquiste-art")) return;
  const from = path.join(__dirname, "..", "src", "images", `${art.file}.png`);
  const to = path.join(__dirname, moduleId, "images", "art", `${art.file}.png`);
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.copyFileSync(from, to);
  const { width, height } = pngSize(from);
  const shown = width > height ? 200 : 140; // a wide picture (the coatings) is shown wider than a tall one (the bottles)
  const img =
    `<img class="marquiste-art" src="modules/${moduleId}/images/art/${art.file}.png" alt="${item.name}" width="${shown}" align="right" ` +
    `style="float: right; width: ${shown}px; max-width: 45%; height: auto; margin: 0 0 .5em 1em; border: none;">`;
  // Beside the Appearance paragraph (the italic one) when the item has one, otherwise at the start of the description.
  const at = description.value.indexOf("<p><em>");
  description.value = at >= 0 ? description.value.slice(0, at) + img + description.value.slice(at) : img + description.value;
}

function writePack(moduleId, pack, list, docType = "items") {
  const out = sourceDir(moduleId, pack);
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(out, { recursive: true });
  const slugOf = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const nameCounts = {};
  for (const item of list) nameCounts[slugOf(item.name)] = (nameCounts[slugOf(item.name)] ?? 0) + 1;
  const sourceTrait = SOURCE_TRAITS[moduleId];
  for (const item of list) {
    const traits = item.system?.traits?.value;
    if (sourceTrait && item.type !== "effect" && Array.isArray(traits) && !traits.includes(sourceTrait)) traits.push(sourceTrait);
    // The Source line goes at the bottom of the description, after a rule, so the source chip is the prominent label and the text stays out of the way.
    const description = item.system?.description;
    const title = item.system?.publication?.title;
    if (item.type !== "effect" && title && typeof description?.value === "string" && !description.value.includes("<strong>Source</strong>")) {
      description.value = description.value + `<hr /><p><strong>Source</strong> ${title}</p>`;
    }
    addArt(moduleId, item);
  }
  for (const item of list) {
    // Two items can share a name (such as a feat and an action), so a repeated name gets its type added to the file name.
    const file = slugOf(item.name) + (nameCounts[slugOf(item.name)] > 1 ? "-" + item.type : "") + ".json";
    // The Foundry CLI silently skips source files that have no _key, so every document needs one to be packed.
    const doc = { _key: `!${docType}!${item._id}`, ...item };
    fs.writeFileSync(path.join(out, file), JSON.stringify(doc, null, 4) + "\n");
  }
  console.log(`Wrote ${list.length} items to ${path.relative(process.cwd(), out)}`);
}
// Bard Enhancements: the Versatile Performance actions.
const bardItems = [];
require("./bard")({ items: bardItems, publication: modulePublication, makeId });

// Wandering Chef Enhancements: the Wandering Chef Dedication, Quick Cooking, Additional Servings, Morning Side Dishes, Advanced Cooking, the Cooking Toolkit and the Cookbook.
const chefItems = [];
require("./wandering-chef")({ items: chefItems, publication: modulePublication, makeId, uuidOf: chefUuidOf });

// CorpseCap's Kitchen: Flash Cook, the Food Projectile, Food Fight and the kitchen weapons with Kitchen Armaments (see kitchen.js).
const kitchenItems = [];
require("./kitchen")({ items: kitchenItems, publication: kitchenPublication, makeId, uuidOf: kitchenUuidOf, formulaItem });

// CorpseCap's Library: the Bottomless Tome, in four tiers (see library.js).
const libraryItems = [];
require("./library")({ items: libraryItems, publication: libraryPublication, makeId, uuidOf: libraryUuidOf });

// The Ginger Chew in two tiers, Lesser (level 2) and Moderate (PF2e's level 5 Ginger Chew), with the Bite Ginger Chew action their effects give (see ginger-chew.js).
require("./ginger-chew")({ items: chefItems, publication: modulePublication, makeId, uuidOf: chefUuidOf, formulaItem });

// Cinnamon Seers in the same two tiers (Lesser level 2, Moderate is PF2e's level 4), with the Bite Cinnamon Seers reaction their effects give (see cinnamon-seers.js).
require("./cinnamon-seers")({ items: chefItems, publication: modulePublication, makeId, uuidOf: chefUuidOf, formulaItem });

// PF2e's Cooperative Waffles come in two tiers (level 2 and the level 5 Greater), so they get a formula item for the cookbook, like the Ginger Chew and Cinnamon Seers.
// The items are PF2e's own, so the formula points at the system compendium.
chefItems.push(
  formulaItem({
    family: "Cooperative Waffles",
    img: "icons/consumables/grains/waffle-golden-yellow.webp",
    made: "waffles two creatures share, which bolster Follow the Expert",
    pub: modulePublication,
    tiers: [
      { name: "Cooperative Waffles", level: 2, uuid: "Compendium.pf2e.equipment-srd.Item.T28lI7becoK1ZGqr" },
      { name: "Cooperative Waffles (Greater)", level: 5, uuid: "Compendium.pf2e.equipment-srd.Item.awPkC6AWcHS3T4oz" },
    ],
  }),
);

// The other PF2e foods that come in tiers get the same (see tiered-foods.js; Sprite Apples are left out, as their colours are separate items).
for (const food of require("./tiered-foods")) {
  chefItems.push(
    formulaItem({
      family: food.family,
      img: food.img,
      made: food.family.toLowerCase(),
      rarity: food.rarity,
      pub: modulePublication,
      tiers: food.tiers.map((t) => ({ name: t.name, level: t.level, uuid: `Compendium.pf2e.equipment-srd.Item.${t.id}` })),
    }),
  );
}

// Common Enhancements: items that apply across the whole game. It holds the mutagens copied from PF2e and their formulas (built above).

writePack(MODULE_ID, COMMON_PACK, commonItems);
writePack(MODULE_ID, CLASS_PACK, classItems);
writePack(MODULE_ID, BARD_PACK, bardItems);
writePack(MODULE_ID, CHEF_PACK, chefItems);

// Marquiste Macros: macros for the GM. Call for Recall Knowledge (scripts/common/recall-knowledge.js) asks which skills could apply and a DC, and prompts the players to roll.
const macros = [
  {
    _id: makeId("macro:Call for Recall Knowledge"),
    name: "Call for Recall Knowledge",
    type: "script",
    img: "icons/sundries/books/book-backed-blue-gold.webp",
    scope: "global",
    command: 'game.modules.get("marquiste-additions").api.callForRecallKnowledge();',
    folder: null,
    sort: 0,
    flags: {},
  },
];
writePack(MODULE_ID, MACRO_PACK, macros, "macros");
writePack(CAULDRON_ID, CAULDRON_PACK, items);
writePack(KITCHEN_ID, KITCHEN_PACK, kitchenItems);
writePack(LIBRARY_ID, LIBRARY_PACK, libraryItems);
writePack(CAULDRON_ID, FORMULA_PACK, formulaItems);

const moduleJson = {
  id: MODULE_ID,
  title: "Marquiste Additions (Alpha)",
  description: "ALPHA VERSION: still being built and tested, so expect changes and rough edges. Homebrew additions for Pathfinder 2e Remastered from ryanmarquiste.github.io/pf2e-remastered-site.",
  version: "1.1.0-alpha",
  authors: [{ name: "Ryan Marquiste" }],
  compatibility: { minimum: "13", verified: "14" },
  relationships: { systems: [{ id: "pf2e", type: "system" }] },
  styles: ["styles/source-traits.css"],
  socket: true,
  esmodules: [
    // Common Enhancements
    "scripts/common/settings.js",
    "scripts/common/fleeting-trait.js",
    "scripts/common/mutable-trait.js",
    "scripts/common/formula-trait.js",
    "scripts/common/diluted-trait.js",
    "scripts/common/food-traits.js",
    "scripts/common/source-traits.js",
    "scripts/common/broken-trait.js",
    "scripts/common/makeshift.js",
    "scripts/common/recall-knowledge.js",
    "scripts/common/formula-books.js",
    "scripts/common/crafting-tab.js",
    "scripts/common/compendium-browser.js",
    "scripts/common/injury-poisons.js",
    "scripts/common/splash-geometry.js",
    "scripts/common/bomb-splash.js",
    // Alchemist Enhancements
    "scripts/alchemist/volatile-vial.js",
    "scripts/alchemist/quick-vial.js",
    "scripts/alchemist/create-consumable.js",
    "scripts/alchemist/quick-alchemy.js",
    "scripts/alchemist/toxicologist.js",
    "scripts/alchemist/versatile-vial-resource.js",
    "scripts/alchemist/mutagenist-field-vial.js",
    "scripts/alchemist/daily-preparations.js",
    // Bard Enhancements
    "scripts/bard/versatile-performance.js",
    // Wandering Chef Enhancements
    "scripts/wandering-chef/quick-cooking.js",
    "scripts/wandering-chef/ginger-chew.js",
    "scripts/wandering-chef/cinnamon-seers.js",
  ],
  packs: [
    {
      name: COMMON_PACK,
      label: "Common Enhancements",
      path: `packs/${COMMON_PACK}`,
      type: "Item",
      system: "pf2e",
      ownership: { PLAYER: "OBSERVER", ASSISTANT: "OWNER" },
    },
    {
      name: CLASS_PACK,
      label: "Alchemist Enhancements",
      path: `packs/${CLASS_PACK}`,
      type: "Item",
      system: "pf2e",
      ownership: { PLAYER: "OBSERVER", ASSISTANT: "OWNER" },
    },
    {
      name: BARD_PACK,
      label: "Bard Enhancements",
      path: `packs/${BARD_PACK}`,
      type: "Item",
      system: "pf2e",
      ownership: { PLAYER: "OBSERVER", ASSISTANT: "OWNER" },
    },
    {
      name: CHEF_PACK,
      label: "Wandering Chef Enhancements",
      path: `packs/${CHEF_PACK}`,
      type: "Item",
      system: "pf2e",
      ownership: { PLAYER: "OBSERVER", ASSISTANT: "OWNER" },
    },
    {
      name: MACRO_PACK,
      label: "Marquiste Macros",
      path: `packs/${MACRO_PACK}`,
      type: "Macro",
      system: "pf2e",
      ownership: { PLAYER: "NONE", ASSISTANT: "OWNER" },
    },
  ],
};
fs.writeFileSync(path.join(__dirname, MODULE_ID, "module.json"), JSON.stringify(moduleJson, null, 4) + "\n");

// The Cauldron content module. It needs Marquiste Additions for the traits its items use and the helpers its Insulating Paste counter shares.
const cauldronJson = {
  id: CAULDRON_ID,
  title: `${tags.cauldron.long} (Alpha)`,
  description: "ALPHA VERSION: still being built and tested, so expect changes and rough edges. Custom alchemical items from ryanmarquiste.github.io/pf2e-remastered-site: the Mind Doubling and Ichthys mutagens, Insulating Paste and the Dilution Alembic.",
  version: "1.1.0-alpha",
  authors: [{ name: "Ryan Marquiste" }],
  compatibility: { minimum: "13", verified: "14" },
  relationships: {
    systems: [{ id: "pf2e", type: "system" }],
    requires: [{ id: MODULE_ID, type: "module" }],
  },
  esmodules: ["scripts/insulating-paste.js"], // the Insulating Paste counter, and its setting
  packs: [
    {
      name: CAULDRON_PACK,
      label: tags.cauldron.long,
      path: `packs/${CAULDRON_PACK}`,
      type: "Item",
      system: "pf2e",
      ownership: { PLAYER: "OBSERVER", ASSISTANT: "OWNER" },
    },
    {
      name: FORMULA_PACK,
      label: "Cauldron Formulas",
      path: `packs/${FORMULA_PACK}`,
      type: "Item",
      system: "pf2e",
      ownership: { PLAYER: "OBSERVER", ASSISTANT: "OWNER" },
    },
  ],
};
fs.mkdirSync(path.join(__dirname, CAULDRON_ID), { recursive: true });
fs.writeFileSync(path.join(__dirname, CAULDRON_ID, "module.json"), JSON.stringify(cauldronJson, null, 4) + "\n");

// The Kitchen content module. It needs Marquiste Additions for Quick Cooking (which offers Flash Cook), the Fleeting, Makeshift and Broken rules and the traits its items use.
const kitchenJson = {
  id: KITCHEN_ID,
  title: `${tags.kitchen.long} (Alpha)`,
  description: "ALPHA VERSION: still being built and tested, so expect changes and rough edges. The Wandering Chef's own items from ryanmarquiste.github.io/pf2e-remastered-site: Flash Cook with the Food Projectile and Food Fight, and Kitchen Armaments with the kitchen weapons.",
  version: "1.0.0-alpha",
  authors: [{ name: "Ryan Marquiste" }],
  compatibility: { minimum: "13", verified: "14" },
  relationships: {
    systems: [{ id: "pf2e", type: "system" }],
    requires: [{ id: MODULE_ID, type: "module" }],
  },
  esmodules: ["scripts/culinarian-trait.js", "scripts/flash-cook.js", "scripts/mystery-jelly.js", "scripts/rallying-hearth.js", "scripts/bog-beans.js", "scripts/cuisines.js", "scripts/migrate.js"],
  packs: [
    {
      name: KITCHEN_PACK,
      label: tags.kitchen.long,
      path: `packs/${KITCHEN_PACK}`,
      type: "Item",
      system: "pf2e",
      ownership: { PLAYER: "OBSERVER", ASSISTANT: "OWNER" },
    },
  ],
};
fs.mkdirSync(path.join(__dirname, KITCHEN_ID), { recursive: true });
fs.writeFileSync(path.join(__dirname, KITCHEN_ID, "module.json"), JSON.stringify(kitchenJson, null, 4) + "\n");

// The Library content module. It needs Marquiste Additions for the Library source trait its items carry.
const libraryJson = {
  id: LIBRARY_ID,
  title: `${tags.library.long} (Alpha)`,
  description: "ALPHA VERSION: still being built and tested, so expect changes and rough edges. Items for anyone who uses books, from ryanmarquiste.github.io/pf2e-remastered-site: the Bottomless Tome, a book that takes in other books without adding weight.",
  version: "1.0.0-alpha",
  authors: [{ name: "Ryan Marquiste" }],
  compatibility: { minimum: "13", verified: "14" },
  relationships: {
    systems: [{ id: "pf2e", type: "system" }],
    requires: [{ id: MODULE_ID, type: "module" }],
  },
  packs: [
    {
      name: LIBRARY_PACK,
      label: tags.library.long,
      path: `packs/${LIBRARY_PACK}`,
      type: "Item",
      system: "pf2e",
      ownership: { PLAYER: "OBSERVER", ASSISTANT: "OWNER" },
    },
  ],
};
fs.mkdirSync(path.join(__dirname, LIBRARY_ID), { recursive: true });
fs.writeFileSync(path.join(__dirname, LIBRARY_ID, "module.json"), JSON.stringify(libraryJson, null, 4) + "\n");
