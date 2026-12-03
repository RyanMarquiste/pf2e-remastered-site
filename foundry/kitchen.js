// CorpseCap's Kitchen: the Wandering Chef content that is this site's own, with nothing in PF2e behind it: the Flash Cook feat and action, the Food Projectile it makes (one item for each
// tier, at the same levels and with the same scaling as the Volatile Vial, but without splash), the Food Fight feat, and the Kitchen Armaments feat with the seven kitchen weapons. Called from
// build.js, which supplies the shared helpers. (The Wandering Chef Dedication, Quick Cooking, the foods and the other items built on PF2e's own stay in Marquiste Additions; see wandering-chef.js.)
//
// Using the Flash Cook action posts its card and the Kitchen's script (scripts/flash-cook.js) creates the best Food Projectile the character's level allows, held in a free hand and
// removed when their turn is over. Quick Cooking, in Marquiste Additions, offers it as an option through its registry.
module.exports = function buildKitchen({ items, publication, makeId, uuidOf }) {
  const tiers = [
    { name: "Lesser", level: 1, dice: 1, bonus: 0 },
    { name: "Moderate", level: 4, dice: 2, bonus: 1 },
    { name: "Greater", level: 12, dice: 3, bonus: 2 },
    { name: "Major", level: 18, dice: 4, bonus: 3 },
  ];

  const bonusText = (t) => (t.bonus ? ` You gain a +${t.bonus} item bonus to attack rolls with it.` : "");

  // The same level-based scaling as the Volatile Vial, without the splash.
  const scaling = () => [
    {
      hideIfDisabled: true,
      key: "FlatModifier",
      predicate: [{ gte: ["parent:level", 4] }],
      selector: "{item|id}-attack",
      type: "item",
      value: "ternary(gte(@item.level,18),3,ternary(gte(@item.level,12),2,1))",
    },
    {
      key: "DamageAlteration",
      mode: "upgrade",
      property: "dice-number",
      selectors: ["{item|id}-damage"],
      slug: "base",
      value: "ternary(gte(@item.level,18),4,ternary(gte(@item.level,12),3,ternary(gte(@item.level,4),2,1)))",
    },
  ];

  // (The ids come from the earlier names Overcook and Overcooked, so characters' links to them keep working.)
  const flashCookId = makeId("action:Overcook");
  items.push({
    _id: flashCookId,
    img: "systems/pf2e/icons/actions/OneAction.webp",
    name: "Flash Cook",
    type: "action",
    system: {
      slug: "flash-cook",
      actionType: { value: "action" },
      actions: { value: 1 },
      category: "interaction",
      description: {
        value:
          "<p><strong>Requirements</strong> You have the Flash Cook feat, you're either holding or wearing a cooking toolkit, and you have a free hand</p><hr />" +
          "<p>This is the Flash Cook option of Quick Cooking. You use alchemical ingredients to flash-cook a spare bit of food into a Food Projectile that you can fling at an enemy. " +
          "The Food Projectile has the fleeting trait, so it must be used by the end of your current turn or else it falls apart.</p>" +
          "<p>Using Flash Cook does not expend a food packet and does not consume any food or other food resources. The flash cooking leaves the food inedible: the Food Projectile " +
          "has no nutritional value and none of the other properties the food would otherwise have.</p>" +
          "<p><strong>Flambé</strong> When you Strike with a Food Projectile you can flambé it, setting it on fire, so that it deals fire damage instead of bludgeoning damage. " +
          "This costs no action and uses nothing up.</p>" +
          "<p>The Food Projectile's tier matches your level: Lesser at 1st, Moderate at 4th, Greater at 12th, and Major at 18th.</p>" +
          "<hr /><p><strong>Module</strong> Using this action creates the Food Projectile, held in a free hand, and removes it when your turn is over. It can be switched off in the module settings under CorpseCap's Kitchen.</p>",
      },
      frequency: null,
      publication,
      rules: [],
      traits: { otherTags: [], rarity: "common", value: ["manipulate"] },
    },
  });

  // Flash Cook: a feat item that gives the character the Flash Cook action, which then appears among the Quick Cooking options.
  items.push({
    _id: makeId("feat:Overcooked"),
    img: "icons/consumables/food/bread-toast-tan.webp",
    name: "Flash Cook",
    type: "feat",
    system: {
      slug: "flash-cook-feat",
      actionType: { value: "passive" },
      actions: { value: null },
      category: "class",
      description: {
        value:
          "<p><strong>Prerequisites</strong> Wandering Chef Dedication</p><hr />" +
          "<p>You use alchemical ingredients to flash-cook a spare bit of food until it hardens into a scorched, throwable lump. Quick Cooking gains a new option for you, Flash Cook, " +
          "in addition to Create Food. Flash Cook creates a Food Projectile and does not expend a food packet.</p>",
      },
      level: { value: 4 },
      prerequisites: { value: [{ value: "Wandering Chef Dedication" }] },
      publication,
      rules: [{ key: "GrantItem", allowDuplicate: false, uuid: uuidOf(flashCookId) }],
      traits: { otherTags: [], rarity: "common", value: ["archetype"] },
    },
  });

  // Food Fight: a feat item, so the script can tell that the character has it (it looks for the slug food-fight).
  items.push({
    _id: makeId("feat:Food Fight"),
    img: "icons/consumables/food/bread-toast-tan.webp",
    name: "Food Fight",
    type: "feat",
    system: {
      slug: "food-fight",
      actionType: { value: "passive" },
      actions: { value: null },
      category: "class",
      description: {
        value:
          "<p><strong>Prerequisites</strong> Wandering Chef Dedication, Flash Cook</p><hr />" +
          "<p>You have learned to turn whatever is on the table into a weapon, and to throw it the moment it leaves the pan.</p>" +
          "<p><strong>Flash Cook and Strike</strong> When you use Flash Cook, you can Strike with the Food Projectile it creates as part of the same action. " +
          "This Strike counts toward your multiple attack penalty as normal.</p>" +
          "<p><strong>Deadlier and farther</strong> The Food Projectiles you create with Flash Cook gain the deadly d8 trait, so on a critical hit they deal an extra d8 damage after the damage is doubled. " +
          "Their range also increases from 10 feet to 15 feet.</p>" +
          "<hr /><p><strong>Module</strong> With this feat on a character, the Flash Cook action makes the deadlier projectile and offers the Strike. " +
          "It can be switched off in the module settings under CorpseCap's Kitchen.</p>",
      },
      level: { value: 6 },
      prerequisites: { value: [{ value: "Wandering Chef Dedication" }, { value: "Flash Cook" }] },
      publication,
      rules: [],
      traits: { otherTags: [], rarity: "common", value: ["archetype"] },
    },
  });

  // The Kitchen Armaments weapons: simple, common cookware weapons for the Wandering Chef, and the feat that trains the character in them. They carry the Makeshift trait
  // (scripts/common/makeshift.js): a critical failure with one gives it the Broken trait (scripts/common/broken-trait.js). They have no Hardness or Hit Points, so a broken one is
  // mended by a successful Repair check.
  const kitchenWeapons = [
    {
      name: "Chef's Knife", slug: "chefs-knife", img: "icons/tools/cooking/knife-chef-steel-brown.webp",
      group: "knife", die: "d4", type: "slashing", traits: ["deadly-d6", "finesse"], price: { sp: 2 },
      text: "A broad, razor-sharp blade made for chopping and slicing. In a practiced hand it works as well on a monster as on an onion.",
    },
    {
      name: "Cleaver", slug: "cleaver", img: "icons/tools/cooking/knife-cleaver-steel-grey.webp",
      group: "axe", die: "d6", type: "slashing", traits: [], price: { sp: 5 },
      text: "A heavy, broad-bladed knife made for chopping through meat and bone. It chops through just about anything else the same way.",
    },
    {
      name: "Tenderizer", slug: "tenderizer", img: "icons/tools/hand/hammer-mallet-brown.webp",
      group: "hammer", die: "d6", type: "bludgeoning", traits: [], price: { sp: 1 },
      text: "A heavy, studded mallet for pounding tough cuts of meat until they give. It does the same to anything else you hit with it.",
    },
    {
      name: "Skewer", slug: "skewer", img: "icons/consumables/meat/kebab-skewer-vegetable-brown.webp",
      group: "spear", die: "d4", type: "piercing", traits: ["fatal-d8", "finesse"], price: { sp: 1 },
      text: "A long, thin metal spike for threading meat and vegetables over a fire, with a point sharp enough to pierce more than dinner.",
    },
    {
      name: "Rolling Pin", slug: "rolling-pin", img: "systems/pf2e/icons/equipment/weapons/club.webp",
      group: "club", die: "d4", type: "bludgeoning", traits: ["nonlethal"], price: { sp: 1 },
      text: "A smooth, heavy wooden cylinder for flattening dough. It leaves a bruise, but it is made for flattening and not for killing.",
    },
    {
      name: "Tankard", slug: "tankard", img: "icons/consumables/drinks/alcohol-beer-stein-wooden-metal-brown.webp",
      group: "club", die: "d4", type: "bludgeoning", traits: ["agile"], price: { sp: 1 },
      text: "A sturdy wooden drinking mug banded in metal, with a thick handle that sits well in the fist. It is quick to swing, and quicker to swing again.",
    },
    {
      name: "Kettle", slug: "kettle", img: "icons/tools/cooking/pot-camping-iron-black.webp",
      group: "flail", die: "d6", type: "bludgeoning", traits: ["shove"], price: { sp: 5 },
      text: "A heavy iron kettle, swung by its handle. Its weight carries through a blow, enough to drive a foe back.",
    },
  ];
  for (const w of kitchenWeapons) {
    items.push({
      _id: makeId(`item:${w.name}`),
      img: w.img,
      name: w.name,
      type: "weapon",
      system: {
        slug: w.slug,
        ammo: null,
        baseItem: null,
        bonus: { value: 0 },
        bonusDamage: { value: 0 },
        bulk: { value: 0.1 },
        category: "simple",
        damage: { damageType: w.type, dice: 1, die: w.die },
        description: { value: `<p><em>${w.text}</em></p>` },
        expend: null,
        grade: null,
        group: w.group,
        hardness: 0,
        hp: { max: 0, value: 0 },
        level: { value: 0 },
        material: { grade: null, type: null },
        price: { value: w.price },
        publication,
        quantity: 1,
        range: null,
        reload: { value: "" },
        rules: [],
        runes: { potency: 0, property: [], striking: 0 },
        size: "med",
        traits: { rarity: "common", value: [...w.traits, "makeshift"] },
        usage: { canBeAmmo: false, value: "held-in-one-hand" },
      },
    });
  }

  // Kitchen Armaments: trains the character in the eight kitchen weapons (the seven above and the frying pan) and unlocks their critical specialization at expert.
  const kitchenSlugs = [...kitchenWeapons.map((w) => w.slug), "frying-pan"].map((slug) => `item:slug:${slug}`);
  items.push({
    _id: makeId("feat:Kitchen Armaments"),
    img: "icons/tools/cooking/knife-chef-steel-brown.webp",
    name: "Kitchen Armaments",
    type: "feat",
    system: {
      slug: "kitchen-armaments",
      actionType: { value: "passive" },
      actions: { value: null },
      category: "class",
      description: {
        value:
          "<p><strong>Prerequisites</strong> Wandering Chef Dedication</p><hr />" +
          "<p>You have spent enough time in a kitchen to know which tools make good weapons. You become trained in the chef's knife, cleaver, tenderizer, skewer, rolling pin, tankard, kettle, and frying pan. " +
          "Whenever you gain a class feature that grants you expert or higher proficiency in simple weapons, you also gain that rank in these weapons.</p>" +
          "<p>Once your proficiency rank in one of these weapons is expert or higher, you gain access to its critical specialization effect.</p>",
      },
      level: { value: 4 },
      prerequisites: { value: [{ value: "Wandering Chef Dedication" }] },
      publication,
      rules: [
        {
          key: "MartialProficiency",
          label: "Kitchen Armaments",
          slug: "kitchen-armaments",
          definition: [{ or: kitchenSlugs }],
          sameAs: "simple",
          value: 1,
        },
        {
          key: "CriticalSpecialization",
          predicate: [{ or: kitchenSlugs }, { gte: ["item:proficiency:rank", 2] }],
        },
      ],
      traits: { otherTags: [], rarity: "common", value: ["archetype"] },
    },
  });

  for (const t of tiers) {
    items.push({
      _id: makeId(`item:Food Projectile:${t.name}`),
      img: "icons/consumables/food/bread-toast-tan.webp",
      name: `Food Projectile (${t.name})`,
      type: "weapon",
      system: {
        slug: "food-projectile",
        ammo: null,
        baseItem: null,
        bonus: { value: 0 },
        bonusDamage: { value: 0 },
        bulk: { value: 0 },
        category: "simple",
        containerId: null,
        damage: { damageType: "bludgeoning", dice: 1, die: "d6" },
        description: {
          value:
            `<p><strong>Activate</strong> <span class="action-glyph">A</span> Strike</p><hr />` +
            "<p><em>A hard, blackened lump of food, scorched and charred through and smelling of smoke, with a few stubborn flecks of seasoning still clinging to it.</em></p>" +
            "<p>A spare bit of food, flash-cooked with alchemical ingredients until it is inedible and has none of the properties it had before. " +
            "You can flambé it when you Strike, setting it on fire so that it deals fire damage instead of bludgeoning damage.</p>" +
            `<p>The Food Projectile deals ${t.dice}d6 bludgeoning damage, or fire damage if flambéed.${bonusText(t)}</p>`,
        },
        expend: null,
        grade: null,
        group: "sling",
        hardness: 0,
        hp: { max: 0, value: 0 },
        level: { value: t.level },
        material: { grade: null, type: null },
        price: { value: {} },
        publication,
        quantity: 1,
        range: 10,
        reload: { value: "-" },
        rules: scaling(),
        runes: { potency: 0, property: [], striking: 0 },
        size: "med",
        traits: { rarity: "common", value: ["fleeting", "nonlethal", "propulsive", "versatile-fire"] },
        usage: { canBeAmmo: false, value: "held-in-one-hand" },
      },
    });
  }
};
