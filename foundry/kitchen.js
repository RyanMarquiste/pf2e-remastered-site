// CorpseCap's Kitchen: the Wandering Chef content that is this site's own, with nothing in PF2e behind it: the Flash Cook feat and action, the Food Projectile it makes (one item for each
// tier, at the same levels and with the same scaling as the Volatile Vial, but without splash), the Food Fight feat, and the Kitchen Armaments feat with the seven kitchen weapons. Called from
// build.js, which supplies the shared helpers. (The Wandering Chef Dedication, Quick Cooking, the foods and the other items built on PF2e's own stay in Marquiste Additions; see wandering-chef.js.)
//
// Using the Flash Cook action posts its card and the Kitchen's script (scripts/flash-cook.js) creates the best Food Projectile the character's level allows, held in a free hand and
// removed when their turn is over. Quick Cooking, in Marquiste Additions, offers it as an option through its registry.
module.exports = function buildKitchen({ items, publication, makeId, uuidOf, formulaItem }) {
  // The Cuisine tags of the foods (user, 2026-12-07): Savory for the Butcher, Hearty for the Hearth and Sweet for the Confection (the Brewer uses the Brew trait). A food may carry more than one. They are registered by Marquiste Additions
  // (food-traits.js), and the three after-eating feats (Savage Appetite, Comfort Food and Sugar Rush) require a food with the matching trait. The tag lists are by family name.
  const foodTagMap = {
    "Battle Jerky": [
      "savory"
    ],
    "Blood Sausage": [
      "savory",
      "hearty"
    ],
    "Marrow Bite": [
      "savory"
    ],
    "Bristle Boar Steak": [
      "savory",
      "hearty"
    ],
    "Seasword Sashimi": [
      "savory"
    ],
    "Scholar's Eggs": [
      "savory",
      "hearty"
    ],
    "Shellfish Gumbo": [
      "savory",
      "hearty"
    ],
    "Hearth Stew": [
      "savory",
      "hearty"
    ],
    "Forager's Salad": [
      "savory"
    ],
    "Dragon Pepper": [
      "savory"
    ],
    "Adventurer's Feast": [
      "savory",
      "hearty",
      "sweet"
    ],
    "Hardy Bran Muffin": [
      "hearty",
      "sweet"
    ],
    "Fruit Turnovers": [
      "hearty",
      "sweet"
    ],
    "Spun Sugar": [
      "sweet"
    ],
    "Sugar Berries": [
      "sweet"
    ],
    "Clear-Head Shaved Ice": [
      "sweet"
    ],
    "Flavored Ice Pops": [
      "sweet"
    ],
    "Mystery Jelly": [
      "sweet"
    ],
    "Juice Refresher": [
      "sweet"
    ],
    "Lightfoot Popcorn": [
      "sweet"
    ]
  };
  const foodTags = (name) => foodTagMap[name.replace(/ \([A-Za-z]+\)$/, "")] ?? [];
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

  // Order Up: a one-action Culinarian feat that is a use of Quick Cooking's Create Food and feeds the result to an adjacent ally. It isn't automated. Quick Cooking is in Marquiste Additions.
  const quickCookingLink = `@UUID[Compendium.marquiste-additions.marquiste-wandering-chef.Item.${makeId("action:Quick Cooking")}]{Quick Cooking}`;
  items.push({
    _id: makeId("feat:Order Up"),
    img: "icons/consumables/food/plate-steak-grilled-brown-green.webp",
    name: "Order Up",
    type: "feat",
    system: {
      slug: "order-up",
      actionType: { value: "action" },
      actions: { value: 1 },
      category: "class",
      description: {
        value:
          "<p><strong>Requirements</strong> You're either holding or wearing a cooking toolkit, you have a free hand, and you have at least one food packet</p><hr />" +
          "<p><em>You whip something up and have it in your companion's hands, or mouth, before it has a chance to cool.</em></p>" +
          `<p>You use the Create Food option of ${quickCookingLink}, expending one food packet, and feed the food to an adjacent ally who is willing or unconscious as part of the same action. ` +
          "The ally eats it at once and gains its effects. You can make only a food that takes no more than 1 action to activate.</p>" +
          "<hr /><p><strong>Module</strong> This feat isn't automated. Make the food with Quick Cooking, use it, and apply its healing or effect to your ally.</p>",
      },
      level: { value: 4 },
      prerequisites: { value: [] },
      publication,
      rules: [],
      traits: { otherTags: [], rarity: "common", value: ["culinarian", "manipulate"] },
    },
  });

  // Sous Chef: a level 1 Culinarian feat that gives a familiar. Like PF2e's Alchemical Familiar, the rule raises the number of familiar abilities to 2 (the familiar itself is made on the Familiar sheet), and
  // the free ability, Scent here, is text: it is permanent and doesn't count against that limit.
  items.push({
    _id: makeId("feat:Sous Chef"),
    img: "icons/tools/cooking/soup-ladle.webp",
    name: "Sous Chef",
    type: "feat",
    system: {
      slug: "sous-chef",
      actionType: { value: "passive" },
      actions: { value: null },
      category: "class",
      description: {
        value:
          "<p><em>A clever little creature has made itself at home in your kitchen, and earns its keep by sniffing out the good ingredients and the bad.</em></p>" +
          "<p>You gain a familiar. If you already have one, you don't gain another, and yours gains the benefits below. Your familiar has the @UUID[Compendium.pf2e.familiar-abilities.Item.FlRUb8U13Crj3NaA]{Scent} familiar ability; this is permanent, and it doesn't count against your usual limit of familiar abilities (typically 2). " +
          "Each day during your daily preparations, you choose two other familiar or master abilities, as usual for a familiar.</p>" +
          "<hr /><p><strong>Module</strong> The feat sets your number of familiar abilities to 2. The familiar is made on its own sheet, and its free Scent ability isn't added for you, so add it by hand.</p>",
      },
      level: { value: 1 },
      prerequisites: { value: [] },
      publication,
      rules: [{ key: "ActiveEffectLike", mode: "upgrade", path: "system.attributes.familiarAbilities.value", priority: 9, value: 2 }],
      traits: { otherTags: [], rarity: "common", value: ["culinarian"] },
    },
  });

  // The four Cuisines of the Culinarian, built as items before the class exists. Each Cuisine is a class feature that gives one one-action ability (Hone, Heat Up, Frosting, Bad Brew) and, at level 11, a resistance
  // equal to half the character's level. The ability has its own effect, which scripts/cuisines.js adds when the action is used, with a duration of the character's Intelligence modifier in rounds (at least 1). While the effect lasts,
  // Strikes with the Cuisine's weapons deal extra damage of the Cuisine's type: 1d4 from level 1, 1d6 from 5, 2d4 from 11, 2d6 from 15. The Cuisine is chosen by the class, which isn't built, so nothing here checks for it.
  const cuisineTiers = [
    { predicate: [{ lt: ["self:level", 5] }], diceNumber: 1, dieSize: "d4" },
    { predicate: [{ gte: ["self:level", 5] }, { lt: ["self:level", 11] }], diceNumber: 1, dieSize: "d6" },
    { predicate: [{ gte: ["self:level", 11] }, { lt: ["self:level", 15] }], diceNumber: 2, dieSize: "d4" },
    { predicate: [{ gte: ["self:level", 15] }], diceNumber: 2, dieSize: "d6" },
  ];
  // The rider of a Cuisine ability: a condition the target gets from a critical hit with a Cuisine weapon while the ability lasts, and, from level 5, from an ordinary hit too unless it succeeds at a Fortitude save
  // against the class DC. The rider is an effect for the target that is added by hand (it grants the condition in memory), and its duration is the rest of the ability. Hone makes the target enfeebled, Heat Up
  // off-guard, Frosting clumsy and Bad Brew sickened (the user's choices). Off-guard has no value, so its text and its rule leave the value out.
  const riders = {
    Hone: { id: makeId("effect:Hone, Enfeebled"), name: "Effect: Hone, Enfeebled", slug: "effect-hone-enfeebled", condition: "enfeebled", label: "enfeebled 1", value: 1, uuid: "Compendium.pf2e.conditionitems.Item.MIRkyAjyBeXivMa7", icon: "icons/tools/cooking/knife-cleaver-steel-grey.webp" },
    "Heat Up": { id: makeId("effect:Heat Up, Off-Guard"), name: "Effect: Heat Up, Off-Guard", slug: "effect-heat-up-off-guard", condition: "off-guard", label: "off-guard", value: null, uuid: "Compendium.pf2e.conditionitems.Item.AJh5ex99aV6VTggg", icon: "icons/magic/fire/flame-burning-campfire-orange.webp" },
    Frosting: { id: makeId("effect:Frosting, Clumsy"), name: "Effect: Frosting, Clumsy", slug: "effect-frosting-clumsy", condition: "clumsy", label: "clumsy 1", value: 1, uuid: "Compendium.pf2e.conditionitems.Item.i3OJZU2nk64Df3xm", icon: "icons/magic/water/barrier-ice-crystal-wall-jagged-blue.webp" },
    "Bad Brew": { id: makeId("effect:Bad Brew, Sickened"), name: "Effect: Bad Brew, Sickened", slug: "effect-bad-brew-sickened", condition: "sickened", label: "sickened 1", value: 1, uuid: "Compendium.pf2e.conditionitems.Item.fesd1n5eVhpCSS18", icon: "icons/consumables/drinks/alcohol-beer-stein-wooden-metal-brown.webp" },
  };
  const cuisines = [
    {
      name: "Butcher", ability: "Hone", slug: "hone", icon: "icons/tools/cooking/knife-cleaver-steel-grey.webp", damage: "bleed", resist: "slashing",
      weapons: [["cleaver", "cleaver"], ["chefs-knife", "chef's knife"], ["tenderizer", "tenderizer"]],
      flavor: "Everything has a grain, a joint or a seam, and you know just where to cut. Yours is the craft of preparation, breaking down meat and vegetables alike, ready for the pot or the roasting fire.",
      intro: "You whet the edge of your weapon, or sharpen its studs.",
      note: " A creature immune to bleed damage takes none of the extra damage, so the Butcher is a poor match for a statue or a ghost.",
    },
    {
      name: "Hearth", ability: "Heat Up", slug: "heat-up", icon: "icons/magic/fire/flame-burning-campfire-orange.webp", damage: "fire", resist: "fire",
      weapons: [["skillet", "skillet"], ["cookpot", "cookpot"], ["spit", "spit"]],
      flavor: "Fire is a friend, and every friend deserves a good meal.",
      intro: "You hold your weapon to the fire until it glows. The weapon gains the fire trait for the duration, so it can set creatures aflame with @UUID[" + uuidOf(makeId("feat:Kindling Expert")) + "]{Kindling Expert}.",
      note: "",
    },
    {
      name: "Confection", ability: "Frosting", slug: "frosting", icon: "icons/magic/water/barrier-ice-crystal-wall-jagged-blue.webp", damage: "cold", resist: "cold",
      weapons: [["rolling-pin", "rolling pin"], ["whisk", "whisk"], ["ice-pick", "ice pick"]],
      flavor: "Sweet, cold and precise, your craft is as much art as appetite.",
      intro: "You coat your weapon in a frosting that freezes on contact.",
      note: "",
    },
    {
      name: "Brewer", ability: "Bad Brew", slug: "bad-brew", icon: "icons/consumables/drinks/alcohol-beer-stein-wooden-metal-brown.webp", damage: "poison", resist: "poison",
      weapons: [["tankard", "tankard"], ["kettle", "kettle"], ["keg", "keg"]],
      flavor: "Everything is better in a glass, including the fight.",
      intro: "You fill your held vessel with a bad brew that splashes on enemies with each attack.",
      note: "",
    },
  ];
  for (const c of cuisines) {
    const featureId = makeId(`feat:${c.name} Cuisine`);
    const actionId = makeId(`action:${c.ability}`);
    const effectId = makeId(`effect:${c.ability}`);
    const list = c.weapons.map((w) => w[1]);
    const names = list.slice(0, -1).join(", ") + ", or " + list[list.length - 1];
    const weaponPredicate = [{ or: c.weapons.map((w) => `item:slug:${w[0]}`) }];
    const damageTable = `@Damage[1d4[${c.damage}]]{1d4} from level 1, @Damage[1d6[${c.damage}]]{1d6} from level 5, @Damage[2d4[${c.damage}]]{2d4} from level 11, and @Damage[2d6[${c.damage}]]{2d6} from level 15`;
    const rider = riders[c.ability] ?? null;
    const eating = { Confection: "Sugar Rush", Brewer: "Hits the Spot" }[c.name];

    items.push({
      _id: featureId,
      img: c.icon,
      name: `${c.name} Cuisine`,
      type: "feat",
      system: {
        slug: `${c.name.toLowerCase()}-cuisine`,
        actionType: { value: "passive" },
        actions: { value: null },
        category: "classfeature",
        description: {
          value:
            `<p><em>${c.flavor}</em></p>` +
            `<p>Your Cuisine is the ${c.name}'s. You gain the @UUID[${uuidOf(actionId)}]{${c.ability}} action${eating ? ` and the @UUID[${uuidOf(makeId(`action:${eating}`))}]{${eating}} action` : ""}.</p>` +
            `<p><strong>Cuisine Weapons</strong> Below are listed your cuisine weapons that you have specialized training in. Many of your Cuisine features and feats may be applied only to your cuisine weapons.</p>` +
            `<ul>${list.map((w) => `<li>${w}</li>`).join("")}</ul>` +
            ((f) => `<p><strong>Food Focus</strong> ${f[0]}. You favor ${f[1]}, which your Cuisine's ${f[3].startsWith("action:") ? "ability" : "feat"} @UUID[${uuidOf(makeId(f[3]))}]{${f[2]}} works with.</p>`)(
              { Butcher: ["Savory", "foods with the savory trait", "Savage Appetite", "feat:Savage Appetite"], Hearth: ["Hearty", "foods with the hearty trait", "Comfort Food", "feat:Comfort Food"], Confection: ["Sweet", "foods with the sweet trait", "Sugar Rush", "action:Sugar Rush"], Brewer: ["Brew", "consumables with the brew trait", "Hits the Spot", "action:Hits the Spot"] }[c.name],
            ) +
            (rider
              ? `<p><strong>Improved ${c.ability}</strong> <em>(5th level)</em> Whenever you hit a creature with one of your Cuisine weapons while ${c.ability} lasts, not only when you critically hit, the creature is @UUID[${uuidOf(rider.id)}]{${rider.label}} for the rest of the duration, but it can attempt a basic Fortitude save against your class DC to negate it. On a success or a critical success it is unaffected, and it is immune to this effect from you until ${c.ability} ends.</p>`
              : `<p><strong>Improved ${c.ability}</strong> <em>(5th level)</em> <em>Open: it follows the critical hit effect of ${c.ability}, which hasn't been chosen yet.</em></p>`) +
            `<p><strong>${c.resist[0].toUpperCase() + c.resist.slice(1)} Resistance</strong> At 11th level, you gain ${c.resist} resistance equal to half your level.</p>` +
            `<hr /><p><strong>Module</strong> The feature grants the ${c.ability} action${eating ? ` and the ${eating} action` : ""}, and the resistance applies on its own from level 11. The effect of ${c.ability} finds your Cuisine weapons by their names, so a new Cuisine weapon has to be added to the Cuisine's list in the module. The Culinarian isn't built yet, so nothing checks that you have this Cuisine and no other.</p>`,
        },
        level: { value: 1 },
        prerequisites: { value: [] },
        publication,
        rules: [
          { key: "GrantItem", allowDuplicate: false, uuid: uuidOf(actionId) },
          { key: "Resistance", type: c.resist, value: "floor(@actor.level / 2)", predicate: [{ gte: ["self:level", 11] }] },
          ...(eating ? [{ key: "GrantItem", allowDuplicate: false, uuid: uuidOf(makeId(`action:${eating}`)) }] : []),
        ],
        traits: { otherTags: [], rarity: "common", value: ["culinarian"] },
      },
    });

    items.push({
      _id: actionId,
      img: c.icon,
      name: c.ability,
      type: "action",
      system: {
        slug: c.slug,
        actionType: { value: "action" },
        actions: { value: 1 },
        category: "offensive",
        description: {
          value:
            `<p><strong>Requirements</strong> You are wielding one of your Cuisine weapons</p><hr />` +
            `<p>${c.intro} For a number of rounds equal to your Intelligence modifier (minimum 1), your Strikes with your Cuisine weapons deal extra ${c.damage} damage: ${damageTable}. ` +
            `This is immediate damage, not persistent. Using ${c.ability} again refreshes it and doesn't stack with itself.${c.note}</p>` +
            (rider
              ? `<p><strong>Critical Hit</strong> When you critically hit a creature with one of your Cuisine weapons while ${c.ability} lasts, the creature is @UUID[${uuidOf(rider.id)}]{${rider.label}} for the rest of the duration.</p>`
              : `<p><strong>Critical Hit</strong> <em>Open: the effect of a critical hit hasn't been chosen yet.</em></p>`) +
            `<p>You gain @UUID[${uuidOf(effectId)}]{Effect: ${c.ability}}.</p>` +
            `<hr /><p><strong>Module</strong> When you use this action, the module adds the effect with a duration of your Intelligence modifier in rounds, and the extra damage is added to Strikes with your Cuisine weapons by the effect. ` +
            (rider
              ? "The critical hit, and the save from level 5, aren't automated: add the target's effect by hand, setting its duration to the rest of the " + c.ability + ". "
              : "") +
            "It can be switched off in the module settings under CorpseCap's Kitchen, in which case add the effect yourself.</p>",
        },
        frequency: null,
        publication,
        rules: [],
        traits: { otherTags: [], rarity: "common", value: ["culinarian", "manipulate"] },
      },
    });

    const rules = cuisineTiers.map((tier) => ({
      key: "DamageDice",
      selector: "strike-damage",
      label: c.ability,
      diceNumber: tier.diceNumber,
      dieSize: tier.dieSize,
      damageType: c.damage,
      predicate: [...weaponPredicate, ...tier.predicate],
    }));
    if (c.slug === "heat-up") {
      rules.push({ key: "AdjustStrike", mode: "add", property: "traits", value: "fire", definition: weaponPredicate });
    }
    items.push({
      _id: effectId,
      img: c.icon,
      name: `Effect: ${c.ability}`,
      type: "effect",
      system: {
        slug: `effect-${c.slug}`,
        description: {
          value:
            `<p>Granted by @UUID[${uuidOf(actionId)}]{${c.ability}}</p><p>Your Strikes with your Cuisine weapons deal extra ${c.damage} damage (1d4, 1d6, 2d4 or 2d6, by your level)` +
            (c.slug === "heat-up" ? ", and those weapons have the fire trait" : "") +
            ". The duration is your Intelligence modifier in rounds.</p>",
        },
        duration: { expiry: "turn-start", sustained: false, unit: "rounds", value: 3 },
        level: { value: 1 },
        publication,
        rules,
        start: { initiative: null, value: 0 },
        tokenIcon: { show: true },
        traits: { rarity: "common", value: [] },
      },
    });
  }

  // The riders of the Cuisine abilities, as effects for the target that are added by hand; the duration is the rest of the ability, set when it is added.
  for (const [ability, r] of Object.entries(riders)) {
    items.push({
      _id: r.id,
      img: r.icon,
      name: r.name,
      type: "effect",
      system: {
        slug: r.slug,
        description: { value: `<p>Granted by @UUID[${uuidOf(makeId(`action:${ability}`))}]{${ability}}</p><p>You are ${r.label} until ${ability} ends.</p>` },
        duration: { expiry: "turn-start", sustained: false, unit: "rounds", value: 3 },
        level: { value: 1 },
        publication,
        rules: [
          { key: "GrantItem", uuid: r.uuid, inMemoryOnly: true, ...(r.value ? { alterations: [{ mode: "override", property: "badge-value", value: r.value }] } : {}) },
        ],
        start: { initiative: null, value: 0 },
        tokenIcon: { show: true },
        traits: { rarity: "common", value: [] },
      },
    });
  }

  // Kindling Expert: a level 1 Hearth Cuisine Culinarian feat. A Strike with the fire trait that hits sets the target aflame with 1d4 persistent fire damage. The rule is a DamageDice (persistent) on
  // Strike damage for a weapon with the fire trait or a fire damage type; a Strike that only deals fire damage some other way (a flaming rune, a fire ability) isn't recognised, so the text says it and the GM applies it.
  items.push({
    _id: makeId("feat:Kindling Expert"),
    img: "icons/magic/fire/flame-burning-embers-orange.webp",
    name: "Kindling Expert",
    type: "feat",
    system: {
      slug: "kindling-expert",
      actionType: { value: "passive" },
      actions: { value: null },
      category: "class",
      description: {
        value:
          "<p><strong>Prerequisites</strong> Hearth Cuisine</p><hr />" +
          "<p><em>You know exactly where to put a spark so that it catches.</em></p>" +
          "<p>Your attacks with the fire trait can set your targets aflame. When you hit a target with a Strike that has the fire trait or that deals fire damage, the target also takes @Damage[1d4[persistent,fire]]{1d4 persistent fire damage}. " +
          "A creature immune to fire damage can't be set aflame.</p>" +
          "<hr /><p><strong>Module</strong> The feat adds the persistent damage to Strikes with a weapon that has the fire trait or deals fire damage as its type. It doesn't recognise other fire damage on a Strike, such as a flaming rune or a fire ability, so add the persistent damage by hand then.</p>",
      },
      level: { value: 1 },
      prerequisites: { value: [{ value: "Hearth Cuisine" }] },
      publication,
      rules: [
        { key: "DamageDice", selector: "strike-damage", diceNumber: 1, dieSize: "d4", damageType: "fire", category: "persistent", predicate: [{ or: ["item:trait:fire", "item:damage:type:fire"] }] },
      ],
      traits: { otherTags: [], rarity: "common", value: ["culinarian", "fire"] },
    },
  });

  // Rallying Hearth: a level 4 Hearth Cuisine Culinarian feat, a one-action feat taken right after Quick Cooking's Create Food (as Dazzling Presentation is). The effects were swapped with Heady Bouquet's (user, 2026-12-07): the Hearth is homey and
  // protective, so a crush of garden herbs bolsters body and mind. Each creature in a 30-foot emanation gains temporary Hit Points (Intelligence plus 1 to 4 by Crafting rank, 1 minute) and lowers its frightened and its stupefied value by 1, once a round.
  // The temporary Hit Points and the once-a-round limit are my picks. Nothing is granted by an effect, so nothing is automated.
  items.push({
    _id: makeId("feat:Rallying Hearth"),
    img: "icons/magic/fire/flame-burning-campfire-orange.webp",
    name: "Rallying Hearth",
    type: "feat",
    system: {
      slug: "rallying-hearth",
      actionType: { value: "action" },
      actions: { value: 1 },
      category: "class",
      description: {
        value:
          "<p><strong>Prerequisites</strong> Hearth Cuisine</p>" +
          "<p><strong>Requirements</strong> Your last action was Quick Cooking to create an alchemical food item, and you are holding an alchemical food item in one hand</p><hr />" +
          "<p><em>The smell of a good meal and the warmth of the fire that cooks it put heart into everyone nearby.</em></p>" +
          "<p>You crush a handful of garden herbs over the food in your hand, and their warm, green scent bolsters the body and the mind. It fills a @Template[type:emanation|distance:30]{30-foot emanation}. You and each ally in the emanation:</p>" +
          "<ul>" +
          "<li>gain temporary Hit Points equal to your Intelligence modifier plus your Crafting proficiency rank (1 if you're trained, 2 if you're an expert, 3 if you're a master, and 4 if you're legendary), which last 1 minute,</li>" +
          "<li>reduce your @UUID[Compendium.pf2e.conditionitems.Item.TBSHQspnbcqxsmjL]{Frightened} value by 1, and</li>" +
          "<li>reduce your @UUID[Compendium.pf2e.conditionitems.Item.e1XGnhKNSQIm5IXg]{Stupefied} value by 1.</li>" +
          "</ul>" +
          "<p>The food is still yours afterward.</p>" +
          "<hr /><p><strong>Module</strong> This feat isn't automated, and it can't check that your last action was Create Food or that you are holding the food. Give each creature in the emanation the temporary Hit Points by hand, and lower their frightened and stupefied conditions.</p>",
      },
      level: { value: 4 },
      prerequisites: { value: [{ value: "Hearth Cuisine" }] },
      publication,
      rules: [],
      traits: { otherTags: [], rarity: "common", value: ["culinarian", "emanation", "flourish", "olfactory"] },
    },
  });

  // Spell-like feats (user, 2026-12-12): each expends a food packet and deals 1d6 per 2 of the Culinarian's levels, rounded up, with a basic save against the class DC; only the shape and action count differ. Every spell-like feat has the Flourish trait (user), so only one can be used a turn.
  // Brew Exhalation (first called Belch Brew; renamed 2026-12-09, keeping its id) is the Brewer's one-action sonic cone, 15 feet long (user, 2026-12-12; it was 10). It no longer needs a brew to have just been drunk, nor follows the brew's level.
  items.push({
    _id: makeId("feat:Belch Brew"),
    img: "icons/consumables/drinks/alcohol-beer-mug-yellow.webp",
    name: "Brew Exhalation",
    type: "feat",
    system: {
      slug: "brew-exhalation",
      actionType: { value: "action" },
      actions: { value: 1 },
      category: "class",
      description: {
        value:
          "<p><strong>Prerequisites</strong> Brewer Cuisine</p>" +
          "<p><strong>Cost</strong> 1 food packet</p><hr />" +
          "<p><em>A potent mouthful never stays down, whether it comes back as a roaring belch or a rush of fragrant breath.</em></p>" +
          "<p>You toss back a food packet as a quick, potent mouthful and let it out as a thunderous belch, or a powerful, aromatic gust, in a @Template[type:cone|distance:15]{15-foot cone}. Each creature in the area takes 1d6 sonic damage for every 2 of your levels, rounded up, with a basic Fortitude save against your class DC.</p>" +
          "<p>@Damage[(ceil(@actor.level/2))d6[sonic]|options:area-damage]{Roll the sonic damage}</p>" +
          "<hr /><p><strong>Module</strong> This feat isn't automated. Spend the food packet yourself, and use the buttons for the template and the damage.</p>",
      },
      level: { value: 4 },
      prerequisites: { value: [{ value: "Brewer Cuisine" }] },
      publication,
      rules: [],
      traits: { otherTags: [], rarity: "common", value: ["culinarian", "auditory", "flourish", "sonic"] },
    },
  });

  // Flambé: the Hearth's thrown burst (user's idea, 2026-12-12; the name and numbers are mine). It covers 3 by 3 squares (user, 2026-12-12; it was a 10-foot burst). Allies are hit too, as with Feed the Flame. Heat Up's extra damage doesn't apply, since it boosts weapons.
  items.push({
    _id: makeId("feat:Flambé"),
    img: "icons/magic/fire/flame-burning-campfire-orange.webp",
    name: "Flambé",
    type: "feat",
    system: {
      slug: "flambe",
      actionType: { value: "action" },
      actions: { value: 1 },
      category: "class",
      description: {
        value:
          "<p><strong>Prerequisites</strong> Hearth Cuisine</p>" +
          "<p><strong>Cost</strong> 1 food packet</p><hr />" +
          "<p><em>Fat, spirits and a spark: supper is served.</em></p>" +
          "<p>You pack a food packet with burning fat and spirits and hurl it up to 30 feet, where it bursts over a @Template[type:square|distance:15]{3-by-3 area}: the square you aim at and every square next to it. Each creature in the area takes 1d6 fire damage for every 2 of your levels, rounded up, with a basic Reflex save against your class DC. The fire doesn't choose sides: your allies, and you, are affected if you're in the area.</p>" +
          "<p>@Damage[(ceil(@actor.level/2))d6[fire]|options:area-damage]{Roll the fire damage}</p>" +
          "<hr /><p><strong>Module</strong> This feat isn't automated. Spend the food packet yourself, and use the buttons for the template and the damage.</p>",
      },
      level: { value: 4 },
      prerequisites: { value: [{ value: "Hearth Cuisine" }] },
      publication,
      rules: [],
      traits: { otherTags: [], rarity: "common", value: ["culinarian", "fire", "flourish", "manipulate"] },
    },
  });

  // Slosh: a Brewer Culinarian feat. One Interact action pours a brew into a Cuisine weapon (all three of the Brewer's weapons are vessels) instead of drinking it, and the weapon is loaded for 10 rounds. Each hit splashes a little of the
  // brew on the target, who attempts a basic Fortitude save at a DC set by the brew's level (15, 18, 23 and 34, as Lunar Wine and Bog Beans use). A failure gives the brew's spilled effect, one drink's worth of its drawback, for a number of
  // rounds equal to the Culinarian's Intelligence modifier; another failure sets the duration back to that, and the value never rises. Black Bile Rum, Lunar Wine and Grog have their own spilled form because the drinker's drawback
  // (drained for an hour, sleep, a persistent tick over time) wouldn't suit a one-round splash. The feat is not automated, so the effects are added and their durations set by hand.
  const sloshLoadedId = makeId("effect:Slosh");
  const sloshCondition = (id, value) => ({ key: "GrantItem", uuid: `Compendium.pf2e.conditionitems.Item.${id}`, inMemoryOnly: true, ...(value ? { alterations: [{ mode: "override", property: "badge-value", value }] } : {}) });
  const spilled = [
    { brew: "Society Wine", img: "icons/consumables/drinks/wine-bottle-glass-white.webp", text: "The creature is stupefied 1.", rules: [sloshCondition("e1XGnhKNSQIm5IXg", 1)] },
    { brew: "Silence Tea", img: "icons/consumables/drinks/tea-jug-glowing-brown-pink.webp", text: "The creature can't use language to communicate, and it can't use abilities or effects with the linguistic trait.", rules: [] },
    { brew: "Black Bile Rum", img: "icons/consumables/drinks/alcohol-jar-spirits-gray.webp", text: "The creature is drained 1, and nothing reduces that while this effect lasts.", rules: [sloshCondition("4D2KBtexWXa6oUMR", 1)] },
    { brew: "Lunar Wine", img: "icons/consumables/drinks/wine-amphora-clay-blue.webp", text: "The creature is dazzled.", rules: [sloshCondition("TkIyaNPgTZFBCCuh")] },
    { brew: "Spirit Tea", img: "icons/consumables/drinks/tea-jug-gourd-brown.webp", text: "The creature takes a -1 status penalty to all saving throws. The persistent spirit damage is applied separately.", rules: [{ key: "FlatModifier", selector: "saving-throw", type: "status", value: -1 }] },
  ];
  const spilledId = (brew) => makeId(`effect:${brew} Spilled`);
  for (const s of spilled) {
    items.push({
      _id: spilledId(s.brew),
      img: s.img,
      name: `Effect: ${s.brew} Spilled`,
      type: "effect",
      system: {
        slug: `effect-${s.brew.toLowerCase().replace(/ /g, "-")}-spilled`,
        description: { value: `<p>Granted by @UUID[${uuidOf(makeId("feat:Slosh"))}]{Slosh}</p><p>${s.text}</p><p>It lasts a number of rounds equal to the Culinarian's Intelligence modifier (minimum 1). Set the duration when you add it, and set it back to that number when the same weapon hits the creature again.</p>` },
        duration: { expiry: "turn-start", sustained: false, unit: "rounds", value: 3 },
        level: { value: 1 },
        publication,
        rules: s.rules,
        start: { initiative: null, value: 0 },
        tokenIcon: { show: true },
        traits: { rarity: "common", value: [] },
      },
    });
  }
  items.push({
    _id: sloshLoadedId,
    img: "icons/consumables/drinks/alcohol-beer-mug-yellow.webp",
    name: "Effect: Slosh",
    type: "effect",
    system: {
      slug: "effect-slosh",
      description: { value: `<p>Granted by @UUID[${uuidOf(makeId("feat:Slosh"))}]{Slosh}</p><p>One of your Cuisine weapons is loaded with a brew. Note the weapon and the brew in this effect's name (add a copy for each weapon you load). Each hit with the weapon splashes the brew on the creature: it attempts a basic Fortitude save, and on a failure it gets the brew's spilled effect.</p>` },
      duration: { expiry: "turn-start", sustained: false, unit: "rounds", value: 10 },
      level: { value: 1 },
      publication,
      rules: [],
      start: { initiative: null, value: 0 },
      tokenIcon: { show: true },
      traits: { rarity: "common", value: [] },
    },
  });
  const link = (brew) => `@UUID[${uuidOf(spilledId(brew))}]{Effect: ${brew} Spilled}`;
  items.push({
    _id: makeId("feat:Slosh"),
    img: "icons/consumables/drinks/alcohol-beer-mug-yellow.webp",
    name: "Slosh",
    type: "feat",
    system: {
      slug: "slosh",
      actionType: { value: "action" },
      actions: { value: 1 },
      category: "class",
      description: {
        value:
          "<p><strong>Prerequisites</strong> Brewer Cuisine</p>" +
          "<p><strong>Requirements</strong> You're holding one of your Cuisine weapons and an alchemical consumable with the brew trait</p><hr />" +
          "<p><em>A little of the good stuff goes a long way, especially into the wrong mouth.</em></p>" +
          `<p>You pour the brew into your Cuisine weapon, a vessel, instead of drinking it. The brew is used up, and you gain none of its benefit or its drawback. For 10 rounds the weapon is loaded (@UUID[${uuidOf(sloshLoadedId)}]{Effect: Slosh}). ` +
          "Whenever you hit a creature with it, a little of the brew splashes into its mouth or its wounds, or soaks into it, and the creature attempts a basic Fortitude save. The DC depends on the brew's level: 15 for a level 1 brew, 18 for level 3, 23 for level 7 and 34 for level 15. " +
          "On a success or a critical success it is unaffected. On a failure or a critical failure it suffers the brew's spilled effect, below, for a number of rounds equal to your Intelligence modifier (minimum 1). " +
          "If it already suffers that effect from the weapon, the duration is set back to that number instead, so a later hit can keep it going. The effect never gets stronger.</p>" +
          "<p>A weapon holds one brew at a time, and pouring another into it replaces the first. You can load more than one weapon, each with a different brew, but each one costs its own brew and its own action.</p>" +
          "<p><strong>Spilled effects</strong></p><ul>" +
          `<li><strong>Grog</strong> The creature takes persistent poison damage equal to one drink: @Damage[1d4[persistent,poison]]{1d4} for a level 1 brew, @Damage[1d6[persistent,poison]]{1d6} for level 3, @Damage[2d6[persistent,poison]]{2d6} for level 7 and @Damage[4d6[persistent,poison]]{4d6} for level 15. Persistent damage follows its usual rules instead of lasting a number of rounds, and doesn't stack.</li>` +
          `<li><strong>Society Wine</strong> The creature is stupefied 1 (${link("Society Wine")}).</li>` +
          `<li><strong>Silence Tea</strong> The creature can't use language to communicate, and it can't use abilities or effects with the linguistic trait (${link("Silence Tea")}).</li>` +
          `<li><strong>Black Bile Rum</strong> The creature is drained 1 (${link("Black Bile Rum")}). The drinker's hour of drained doesn't apply.</li>` +
          `<li><strong>Lunar Wine</strong> The creature is dazzled (${link("Lunar Wine")}), in place of the sleep the drinker risks.</li>` +
          `<li><strong>Spirit Tea</strong> The creature takes a -1 status penalty to all saving throws (${link("Spirit Tea")}) and persistent spirit damage equal to one drink: @Damage[1d4[persistent,spirit]]{1d4} for a level 1 brew, @Damage[1d6[persistent,spirit]]{1d6} for level 3, @Damage[2d6[persistent,spirit]]{2d6} for level 7 and @Damage[3d6[persistent,spirit]]{3d6} for level 15.</li>` +
          "</ul><p>Slosh works with any Cuisine weapon, and it adds to Bad Brew rather than replacing it.</p>" +
          "<hr /><p><strong>Module</strong> This feat isn't automated. After pouring the brew, add the loaded effect for the weapon. When the weapon hits, call for the save, then add the spilled effect for the brew, set its duration to your Intelligence modifier in rounds, and apply any persistent damage with the buttons.</p>",
      },
      level: { value: 2 },
      prerequisites: { value: [{ value: "Brewer Cuisine" }] },
      publication,
      rules: [],
      traits: { otherTags: [], rarity: "common", value: ["culinarian", "manipulate"] },
    },
  });

  // Arterial Spray: a level 2 Butcher Culinarian feat. When a Strike with a Butcher Cuisine weapon deals bleed damage (Hone's extra bleed counts; persistent bleed ticks and other bleed effects don't), the Culinarian picks one enemy
  // adjacent to the target, who attempts a Will save against the Culinarian's class DC: frightened 1 on a failure, frightened 2 on a critical failure. It isn't automated: the choice of enemy and the save are the table's.
  items.push({
    _id: makeId("feat:Arterial Spray"),
    img: "icons/skills/wounds/blood-spurt-spray-red.webp",
    name: "Arterial Spray",
    type: "feat",
    system: {
      slug: "arterial-spray",
      actionType: { value: "passive" },
      actions: { value: null },
      category: "class",
      description: {
        value:
          "<p><strong>Prerequisites</strong> Butcher Cuisine</p><hr />" +
          "<p><em>A clean cut, and the blood goes everywhere.</em></p>" +
          "<p>Your cuts with your Butcher Cuisine weapons are so precise that they spray blood on those nearby. Whenever you hit a creature with a Strike with one of your Butcher Cuisine weapons and deal bleed damage with it, you can choose one enemy adjacent to the target. " +
          "That enemy attempts a Will save against your class DC.</p>" +
          "<p><strong>Success</strong> The enemy is unaffected.<br />" +
          "<strong>Failure</strong> The enemy is @UUID[Compendium.pf2e.conditionitems.Item.TBSHQspnbcqxsmjL]{Frightened} 1.<br />" +
          "<strong>Critical Failure</strong> The enemy is frightened 2.</p>" +
          "<p>Only bleed damage that a Strike deals counts, such as the extra bleed damage of Hone. Persistent bleed damage and other bleed effects don't trigger this feat, and a target that is immune to bleed damage doesn't take any, so it doesn't either.</p>" +
          "<hr /><p><strong>Module</strong> This feat isn't automated. When a Strike deals bleed damage, choose the enemy, call for its Will save against your class DC, and add the condition for a failure.</p>",
      },
      level: { value: 2 },
      prerequisites: { value: [{ value: "Butcher Cuisine" }] },
      publication,
      rules: [],
      traits: { otherTags: [], rarity: "common", value: ["culinarian", "emotion", "fear", "mental"] },
    },
  });

  // Dazzling Presentation: a level 4 Confection Cuisine Culinarian feat, modelled on Brew Exhalation. A one-action 30-foot emanation that only the action straight after using Quick Cooking's Create Food can be. Each enemy that can see
  // it attempts a Will save against the Culinarian's class DC: dazzled for 1 round on a failure, blinded for 1 round on a critical failure (dazzled has no value, so the harder result is blinded). It isn't automated.
  items.push({
    _id: makeId("feat:Dazzling Presentation"),
    img: "icons/magic/light/beam-rays-yellow-blue.webp",
    name: "Dazzling Presentation",
    type: "feat",
    system: {
      slug: "dazzling-presentation",
      actionType: { value: "action" },
      actions: { value: 1 },
      category: "class",
      description: {
        value:
          "<p><strong>Prerequisites</strong> Confection Cuisine</p>" +
          "<p><strong>Requirements</strong> Your last action was Quick Cooking to create an alchemical food item, and you are holding an alchemical food item in one hand</p><hr />" +
          "<p><em>Presentation is half the meal, and you've plated a masterpiece.</em></p>" +
          "<p>You finish the food you just made with an appliqué of sweet decoration, such as spun sugar and gilt icing, and hold it up with a flourish, and it glitters and gleams. Each enemy in a @Template[type:emanation|distance:30]{30-foot emanation} that can see it attempts a Will save against your class DC.</p>" +
          "<p><strong>Success</strong> The enemy is unaffected.<br />" +
          "<strong>Failure</strong> The enemy is @UUID[Compendium.pf2e.conditionitems.Item.TkIyaNPgTZFBCCuh]{Dazzled} for 1 round.<br />" +
          "<strong>Critical Failure</strong> The enemy is @UUID[Compendium.pf2e.conditionitems.Item.XgEqL1kFApUbl5Z2]{Blinded} for 1 round.</p>" +
          "<p>The food is still yours afterward.</p>" +
          "<hr /><p><strong>Module</strong> This feat isn't automated, and it can't check that your last action was Create Food or that you are holding the food. Place the template, call for the Will saves against your class DC, and add the conditions for a failure.</p>",
      },
      level: { value: 4 },
      prerequisites: { value: [{ value: "Confection Cuisine" }] },
      publication,
      rules: [],
      traits: { otherTags: [], rarity: "common", value: ["culinarian", "flourish", "visual"] },
    },
  });

  // Trail Cooking: a level 1 Culinarian class feature. When the Culinarian spends 10 minutes cooking during exploration, instead of regaining 2 food packets they can support one exploration activity for the whole party: everyone who takes
  // the activity gets a circumstance bonus equal to the Culinarian's Crafting proficiency rank (+1 trained, +2 expert, +3 master, +4 legendary), and the Culinarian must take that activity too or do nothing else. It takes no activity slot.
  // One activity per exploration, and the cost is the packets not regained. Each supported activity is an effect the table adds to everyone taking it, with the bonus as its counter; it isn't automated.
  const trailActivities = [
    { name: "Search", slug: "search", img: "icons/magic/perception/eye-ringed-glow-angry-small-red.webp", text: "Perception checks to Search", rule: (v) => [
      { key: "RollOption", domain: "perception", option: "trail-cooking-search", label: "Trail Cooking: Searching", toggleable: true, value: false },
      { key: "FlatModifier", selector: "perception", type: "circumstance", value: v, predicate: ["trail-cooking-search"] },
    ], note: "Turn on the Searching toggle while the creature is Searching." },
    { name: "Scout", slug: "scout", img: "icons/magic/perception/orb-eye-scrying.webp", text: "initiative rolls, in place of the usual +1 circumstance bonus from Scout (the higher one applies)", rule: (v) => [
      { key: "RollOption", domain: "initiative", option: "trail-cooking-scout", label: "Trail Cooking: Scouted", toggleable: true, value: false },
      { key: "FlatModifier", selector: "initiative", type: "circumstance", value: v, predicate: ["trail-cooking-scout"] },
    ], note: "Turn on the Scouted toggle for creatures that are benefiting from the Scout." },
    { name: "Avoid Notice", slug: "avoid-notice", img: "icons/magic/perception/silhouette-stealth-shadow.webp", text: "Stealth checks while Avoiding Notice, including the Stealth check for initiative", rule: (v) => [
      { key: "RollOption", domain: "stealth", option: "trail-cooking-avoid-notice", label: "Trail Cooking: Avoiding Notice", toggleable: true, value: false },
      { key: "FlatModifier", selector: "stealth", type: "circumstance", value: v, predicate: ["trail-cooking-avoid-notice"] },
    ], note: "Turn on the Avoiding Notice toggle while the creature is Avoiding Notice." },
    { name: "Investigate", slug: "investigate", img: "icons/sundries/books/book-open-turquoise.webp", text: "Recall Knowledge checks while Investigating", rule: (v) => [
      { key: "FlatModifier", selector: "skill-check", type: "circumstance", value: v, predicate: ["action:recall-knowledge"] },
    ], note: "It applies to every Recall Knowledge check, so remove it if the creature isn't Investigating." },
    { name: "Track", slug: "track", img: "icons/creatures/abilities/paw-print-tan.webp", text: "Survival checks to Track", rule: (v) => [
      { key: "FlatModifier", selector: "survival", type: "circumstance", value: v, predicate: ["action:track"] },
    ], note: "" },
    { name: "Treat Wounds", slug: "treat-wounds", img: "icons/tools/cooking/pot-camping-iron-black.webp", text: "Medicine checks to Treat Wounds", rule: (v) => [
      { key: "FlatModifier", selector: "medicine", type: "circumstance", value: v, predicate: ["action:treat-wounds"] },
    ], note: "" },
  ];
  const trailEffectId = (a) => makeId(`effect:Trail Cooking, ${a.name}`);
  for (const a of trailActivities) {
    items.push({
      _id: trailEffectId(a),
      img: a.img,
      name: `Effect: Trail Cooking, ${a.name}`,
      type: "effect",
      system: {
        slug: `effect-trail-cooking-${a.slug}`,
        badge: { type: "counter", value: 1, max: 4 },
        description: { value: `<p>Granted by @UUID[${uuidOf(makeId("feat:Trail Cooking"))}]{Trail Cooking}</p><p>You have a circumstance bonus to ${a.text}. The counter is the bonus: the Culinarian's Crafting proficiency rank, from +1 trained to +4 legendary.</p>${a.note ? `<p>${a.note}</p>` : ""}<p>It lasts for this exploration.</p>` },
        duration: { expiry: null, sustained: false, unit: "unlimited", value: -1 },
        level: { value: 1 },
        publication,
        rules: a.rule("@item.badge.value"),
        start: { initiative: null, value: 0 },
        tokenIcon: { show: true },
        traits: { rarity: "common", value: [] },
      },
    });
  }
  items.push({
    _id: makeId("feat:Trail Cooking"),
    img: "icons/tools/cooking/pot-camping-iron-black.webp",
    name: "Trail Cooking",
    type: "feat",
    system: {
      slug: "trail-cooking",
      actionType: { value: "passive" },
      actions: { value: null },
      category: "classfeature",
      description: {
        value:
          "<p><em>A hot meal on the road is worth a good guide.</em></p>" +
          "<p>When you spend 10 minutes cooking during exploration, you can support the party instead of regaining 2 food packets. Choose one exploration activity from the list below. " +
          "For that exploration, every party member who takes that activity gains a circumstance bonus to its checks equal to your Crafting proficiency rank: +1 if you're trained, +2 if you're an expert, +3 if you're a master, and +4 if you're legendary.</p>" +
          "<p>You can support only one exploration activity in an exploration. Supporting an activity doesn't take an exploration activity slot, but you must either take the activity you support, or do nothing else during that exploration. " +
          "The packets are the cost: you regain no food packets that exploration. If you're low on packets, you can support the party now and ask for more exploration afterward to cook and regain them.</p>" +
          "<ul>" +
          trailActivities.map((a) => `<li><strong>${a.name}</strong> The bonus applies to ${a.text} (@UUID[${uuidOf(trailEffectId(a))}]{Effect: Trail Cooking, ${a.name}}).</li>`).join("") +
          "</ul><p>The GM can allow other exploration activities that rely on a skill check.</p>" +
          "<hr /><p><strong>Module</strong> This feature isn't automated. Add the effect for the activity to each party member taking it, and set its counter to the bonus. The Search, Scout and Avoid Notice effects have a toggle to turn on while the creature is doing the activity. Remove the effects when the exploration ends.</p>",
      },
      level: { value: 1 },
      prerequisites: { value: [] },
      publication,
      rules: [],
      traits: { otherTags: [], rarity: "common", value: ["culinarian"] },
    },
  });

  // Full Course Meal: a level 1 Culinarian class feature, a one-hour ritual (user, 2026-12-07) usually done after daily preparations or before a big fight. A recipe usually takes 3 to 5 processed alchemical foods (infused or not) as material
  // components; up to four creatures benefit (eight at master in Crafting, 7th level, user 2026-12-07); the meal is infused for only 1 hour, so it is eaten at once; a creature has one full course meal at a time, and loses it after 24 hours or a full rest. Up to two others, the Sous Chef included,
  // can each attempt a Crafting check to help, each success saving 15 minutes down to 30. The Culinarian also makes a Cooking Lore check (from the earlier draft). The DC by meal level (15, 18, 23, 34) and the familiar using the
  // Culinarian's modifier are my placeholders. Not automated: the meals are crafted items, so the feature only sets the rules.
  items.push({
    _id: makeId("feat:Full Course Meal"),
    img: "icons/consumables/food/plate-chicken-grilled-mushroom-brown.webp",
    name: "Full Course Meal",
    type: "feat",
    system: {
      slug: "full-course-meal",
      actionType: { value: "action" },
      actions: { value: null },
      category: "classfeature",
      description: {
        value:
          "<p><strong>Requirements</strong> A cooking toolkit and the ingredients of the full course meal's recipe</p><hr />" +
          "<p><em>A meal is more than the sum of its dishes, and a good camp cook knows exactly when to serve it.</em></p>" +
          "<p>You compose several processed alchemical foods into a full course meal, in the manner of a ritual. A recipe usually calls for 3 to 5 of them, which you supply as the meal's material components. They can be infused or not. " +
          "The meal gives longer-lasting or better benefits than the foods would on their own. It takes 1 hour, and is usually done after your daily preparations or just before a big fight. Meals have the Meal trait.</p>" +
          "<p>Up to four creatures can benefit from the meal, or up to eight once you're a master in Crafting: you've learned to make the ingredients go farther, mixing in mundane ingredients without losing any effect, so the meal costs the same. It is infused for only 1 hour, so each of them must eat it right away, spending 10 minutes eating, or it is wasted. " +
          "A creature can benefit from only one full course meal at a time, and a new one replaces the old. The benefits end after 24 hours or after a full rest, whichever comes first.</p>" +
          "<p><strong>Helpers</strong> Up to two other creatures can help you cook, your Sous Chef familiar included. Each attempts a Crafting check against the meal's DC, which is 15 for a level 1 meal, 18 for level 3, 23 for level 7 and 34 for level 15. " +
          "Each helper who succeeds reduces the time by 15 minutes, down to a minimum of 30 minutes. A helper who fails does nothing, and your familiar uses your Crafting modifier.</p>" +
          "<p>Then you attempt a Cooking Lore check against the same DC.</p>" +
          "<p><strong>Success</strong> The meal turns out as written.<br />" +
          "<strong>Failure</strong> You don't make the meal, and the ingredients are saved.<br />" +
          "<strong>Critical Failure</strong> The ingredients are ruined.</p>" +
          "<p>The first full course meal is the Adventurer's Feast, whose recipe is a Bristle Boar Steak, a Forager's Salad, Fruit Turnovers and a Juice Refresher, all of its tier, for four diners.</p>" +
          "<hr /><p><strong>Module</strong> This feature isn't automated, and meals are crafted items, so it only sets the rules. Cook the meal, make the checks, then give each diner the meal's item to eat within the hour.</p>",
      },
      level: { value: 1 },
      prerequisites: { value: [] },
      publication,
      rules: [],
      traits: { otherTags: [], rarity: "common", value: ["culinarian", "exploration", "manipulate"] },
    },
  });

  // Slick Icing: a level 2 Confection Cuisine Culinarian feat tied to Frosting, at the level of Arterial Spray (user, 2026-12-07; the name is my pick). While Frosting lasts, a hit with a Confection Cuisine weapon that deals cold damage makes the target attempt a Reflex save against the
  // class DC or be slowed by the frost in its joints: a -10-foot status penalty to Speeds until Frosting ends (user, 2026-12-12; it used to knock the target prone; the size of the penalty is my pick). A success makes it immune to the feat from the Culinarian until Frosting ends (as Improved Frosting does), which is my limiter. Not automated: the save is the table's, and the penalty is an effect added by hand.
  items.push({
    _id: makeId("effect:Slick Icing"),
    img: "icons/magic/water/barrier-ice-crystal-wall-faceted-blue.webp",
    name: "Effect: Slick Icing",
    type: "effect",
    system: {
      slug: "effect-slick-icing",
      description: { value: `<p>Granted by @UUID[${uuidOf(makeId("feat:Slick Icing"))}]{Slick Icing}</p><p>Frost in your limbs and joints gives you a -10-foot status penalty to your Speeds until Frosting ends.</p>` },
      duration: { expiry: "turn-start", sustained: false, unit: "rounds", value: 3 },
      level: { value: 2 },
      publication,
      rules: [{ key: "FlatModifier", selector: "all-speeds", type: "status", value: -10 }],
      start: { initiative: null, value: 0 },
      tokenIcon: { show: true },
      traits: { rarity: "common", value: ["cold"] },
    },
  });
  items.push({
    _id: makeId("feat:Slick Icing"),
    img: "icons/magic/water/barrier-ice-crystal-wall-faceted-blue.webp",
    name: "Slick Icing",
    type: "feat",
    system: {
      slug: "slick-icing",
      actionType: { value: "passive" },
      actions: { value: null },
      category: "class",
      description: {
        value:
          "<p><strong>Prerequisites</strong> Confection Cuisine</p><hr />" +
          "<p><em>Cold sugar frosts over limbs and joints until every step is a struggle.</em></p>" +
          "<p>The cold from your frosting frosts up the enemy's limbs and joints. While Frosting lasts, whenever you hit a creature with a Strike with one of your Confection Cuisine weapons and deal cold damage with it, the creature must attempt a Reflex save against your class DC.</p>" +
          "<p><strong>Success</strong> The creature is unaffected, and it is immune to Slick Icing from you until Frosting ends.<br />" +
          "<strong>Failure</strong> The creature takes a -10-foot status penalty to its Speeds until Frosting ends. Add @UUID[" + uuidOf(makeId("effect:Slick Icing")) + "]{Effect: Slick Icing} to it.</p>" +
          "<p>Only cold damage from a Strike counts, such as the extra cold damage of Frosting. A creature that is immune to cold damage takes none, so it can't be affected either.</p>" +
          "<hr /><p><strong>Module</strong> This feat isn't automated. When a Strike deals cold damage during Frosting, call for the Reflex save against your class DC. On a failure, add the effect to the target and set its duration to the rest of Frosting.</p>",
      },
      level: { value: 2 },
      prerequisites: { value: [{ value: "Confection Cuisine" }] },
      publication,
      rules: [],
      traits: { otherTags: [], rarity: "common", value: ["culinarian", "cold"] },
    },
  });

  // Is It Cake?: a level 1 Confection Cuisine Culinarian feat. A three-action activity (the user said "3-round action", which I took to be three actions, since it is a quick decoration) that makes a small inanimate item look like a cake
  // for 1 minute, as an illusion at the Culinarian's class DC. A creature that Interacts with the item can attempt to disbelieve, a Perception check against the class DC. The effect ends when the decorations slough off. Not automated.
  items.push({
    _id: makeId("feat:Is It Cake?"),
    img: "icons/consumables/food/candy-pattie-pink-white.webp",
    name: "Is It Cake?",
    type: "feat",
    system: {
      slug: "is-it-cake",
      actionType: { value: "action" },
      actions: { value: 3 },
      category: "class",
      description: {
        value:
          "<p><strong>Prerequisites</strong> Confection Cuisine</p><hr />" +
          "<p><em>With enough icing, anything is a cake. Mostly.</em></p>" +
          "<p>You quickly decorate one inanimate item of light Bulk or less that is unattended or that you're holding, covering it in frosting and sugar so that it looks exactly like a cake. " +
          "The decoration is an illusion effect, and its DC is your class DC. A creature that Interacts with the item, by touching, poking or tasting it, can attempt to disbelieve: it attempts a Perception check against your class DC. " +
          "On a success the creature sees through it, and the item looks like what it really is to that creature. On a failure the creature still believes it is cake.</p>" +
          "<p>The effect lasts 1 minute. Then the decorations slough or melt off, and the item looks as it did before. The item itself isn't changed or harmed.</p>" +
          "<hr /><p><strong>Module</strong> This feat isn't automated. Describe the item as cake, and call for the Perception check from any creature that Interacts with it.</p>",
      },
      level: { value: 1 },
      prerequisites: { value: [{ value: "Confection Cuisine" }] },
      publication,
      rules: [],
      traits: { otherTags: [], rarity: "common", value: ["culinarian", "illusion", "manipulate", "visual"] },
    },
  });

  // Feed the Flame: a level 2 Hearth Cuisine Culinarian feat, the Hearth's match for Arterial Spray and Slick Icing (user, 2026-12-07). While Heat Up lasts, a Strike with a Hearth Cuisine weapon that deals fire damage can optionally gain fire
  // splash damage of 1 to 4 by the Culinarian's Crafting rank. Everyone within 5 feet of the target takes it, the target, the Culinarian and allies included; Taste Test's temporary Hit Points and the Hearth's level 11 fire resistance counter it.
  // The name and the rule are the user's, the wording of the splash is mine; it applies on a miss too, as standard splash damage does (user, 2026-12-07). Not automated: the splash is applied by hand.
  items.push({
    _id: makeId("feat:Feed the Flame"),
    img: "icons/magic/fire/explosion-embers-orange.webp",
    name: "Feed the Flame",
    type: "feat",
    system: {
      slug: "feed-the-flame",
      actionType: { value: "passive" },
      actions: { value: null },
      category: "class",
      description: {
        value:
          "<p><strong>Prerequisites</strong> Hearth Cuisine</p><hr />" +
          "<p><em>A little more fuel, and the fire spits back at everyone.</em></p>" +
          "<p>You can feed your fire until it throws sparks. While Heat Up lasts, whenever you make a Strike with one of your Hearth Cuisine weapons that deals fire damage, you can choose, as you make it, to give the Strike fire splash damage. " +
          "The target and each other creature within 5 feet of it take fire damage equal to your Crafting proficiency rank: 1 if you're trained, 2 if you're an expert, 3 if you're a master, and 4 if you're legendary. " +
          "This splash damage is a flat number, so it isn't rolled and isn't doubled on a critical hit, and it follows the usual rules for splash damage, so the target takes it even when the Strike misses.</p>" +
          "<p>The splash hits everyone in the area, you and your allies included, so use it with care. The temporary Hit Points from your Taste Test can help soak it up, and once you have fire resistance from the Hearth Cuisine at 11th level, it can negate the splash on you altogether.</p>" +
          "<p>Only fire damage from a Strike counts, such as the extra fire damage of Heat Up.</p>" +
          "<hr /><p><strong>Module</strong> This feat isn't automated. When you choose to use it on a Strike, hit or miss, apply the fire splash damage to the target and to each creature within 5 feet of it, including yourself and your allies.</p>",
      },
      level: { value: 2 },
      prerequisites: { value: [{ value: "Hearth Cuisine" }] },
      publication,
      rules: [],
      traits: { otherTags: [], rarity: "common", value: ["culinarian", "fire"] },
    },
  });

  // Mouth-Watering Bait: a level 4 Butcher Cuisine Culinarian feat (the name and the one action are the user's; the level, the 30-foot emanation and the critical failure are my picks), taken as the very next action after Quick Cooking's
  // Create Food. The Butcher holds up the food as a bribe, and enemies that fail a Will save against the class DC spend the first action of their next turn moving toward the Butcher; mindless creatures are unaffected. It draws enemies in for
  // the Butcher's bleed attacks and clumps them for Arterial Spray. Not automated: the table moves the creatures.
  items.push({
    _id: makeId("feat:Mouth-Watering Bait"),
    img: "icons/consumables/food/cooked-drumstick-glazed-turkey-leg.webp",
    name: "Mouth-Watering Bait",
    type: "feat",
    system: {
      slug: "mouth-watering-bait",
      actionType: { value: "action" },
      actions: { value: 1 },
      category: "class",
      description: {
        value:
          "<p><strong>Prerequisites</strong> Butcher Cuisine</p>" +
          "<p><strong>Requirements</strong> Your last action was Quick Cooking to create an alchemical food item, and you are holding an alchemical food item in one hand</p><hr />" +
          "<p><em>Nothing draws a crowd like fresh meat held out on a knife.</em></p>" +
          "<p>You dash a pinch of smoky salts over the food you just made, which brings out its flavor, and hold it up like a bribe, and the smell draws hungry creatures to you. Each enemy in a @Template[type:emanation|distance:30]{30-foot emanation} that can smell it attempts a Will save against your class DC. Creatures with the mindless trait are unaffected.</p>" +
          "<p><strong>Success</strong> The enemy is unaffected.<br />" +
          "<strong>Failure</strong> The enemy uses the first action of its next turn to Stride toward you, ending adjacent to you if it can. It won't move into obviously harmful terrain or a hazard, and if it can't reach you, it moves as far as it can.<br />" +
          "<strong>Critical Failure</strong> As a failure, and the enemy is off-guard until the end of that turn.</p>" +
          "<p>The food is still yours afterward.</p>" +
          "<hr /><p><strong>Module</strong> This feat isn't automated, and it can't check that your last action was Create Food or that you are holding the food. Place the template, call for the Will saves against your class DC, and remember to make each failed enemy Stride toward you on its next turn.</p>",
      },
      level: { value: 4 },
      prerequisites: { value: [{ value: "Butcher Cuisine" }] },
      publication,
      rules: [],
      traits: { otherTags: [], rarity: "common", value: ["culinarian", "emanation", "flourish", "mental", "olfactory"] },
    },
  });

  // Heady Bouquet: a level 4 Brewer Cuisine Culinarian feat (the name is the user's; "Garnish" is kept for a general Culinary feat), a one-action feat taken right after Quick Cooking's Create Food. The effects were swapped with Rallying Hearth's
  // (user, 2026-12-07): the Brewer is reckless and battle ready, so a garnish of herbs or fruit emboldens the spirit. Each creature in a 30-foot emanation gets a +1 status bonus to attack rolls and to saves against fear until the start of the
  // Brewer's next turn. scripts/heady-bouquet.js adds the effect when the feat is used; it can't check that the last action was Create Food, and the Culinarian isn't built, so the prerequisite is text.
  const bouquetId = makeId("effect:Heady Bouquet");
  items.push({
    _id: makeId("feat:Heady Bouquet"),
    img: "icons/consumables/drinks/tea-jug-glowing-brown-pink.webp",
    name: "Heady Bouquet",
    type: "feat",
    system: {
      slug: "heady-bouquet",
      actionType: { value: "action" },
      actions: { value: 1 },
      category: "class",
      description: {
        value:
          "<p><strong>Prerequisites</strong> Brewer Cuisine</p>" +
          "<p><strong>Requirements</strong> Your last action was Quick Cooking to create an alchemical food item, and you are holding an alchemical food item in one hand</p><hr />" +
          "<p><em>The first sniff of a good drink is half of it.</em></p>" +
          "<p>You top the food or drink in your hand with a garnish of herbs or fruit and raise it with a flourish, and its bright, heady aroma emboldens the spirit. It fills a @Template[type:emanation|distance:30]{30-foot emanation}. " +
          `You and each ally in the emanation gain @UUID[${uuidOf(bouquetId)}]{Effect: Heady Bouquet} until the start of your next turn: a +1 status bonus to attack rolls and to saving throws against fear effects. ` +
          "It doesn't stack with a bard's Inspire Courage, since both are status bonuses. The food is still yours afterward.</p>" +
          "<hr /><p><strong>Module</strong> When a character with this feat uses it, the module adds the effect to the cook and to every ally within 30 feet, and says so in chat. A GM has to be connected, and it can be switched off in the module settings under CorpseCap's Kitchen, in which case add the effect yourself. It can't check that your last action was Create Food or that you are holding the food, and the Culinarian isn't built yet, so the prerequisite isn't checked.</p>",
      },
      level: { value: 4 },
      prerequisites: { value: [{ value: "Brewer Cuisine" }] },
      publication,
      rules: [],
      traits: { otherTags: [], rarity: "common", value: ["culinarian", "emanation", "flourish", "olfactory"] },
    },
  });
  items.push({
    _id: bouquetId,
    img: "icons/consumables/drinks/tea-jug-glowing-brown-pink.webp",
    name: "Effect: Heady Bouquet",
    type: "effect",
    system: {
      slug: "effect-heady-bouquet",
      description: { value: `<p>Granted by @UUID[${uuidOf(makeId("feat:Heady Bouquet"))}]{Heady Bouquet}</p><p>You have a +1 status bonus to attack rolls and to saving throws against fear effects.</p>` },
      duration: { expiry: "turn-start", sustained: false, unit: "rounds", value: 1 },
      level: { value: 1 },
      publication,
      rules: [
        { key: "FlatModifier", selector: "attack-roll", type: "status", value: 1 },
        { key: "FlatModifier", predicate: ["item:trait:fear"], selector: "saving-throw", type: "status", value: 1 },
      ],
      start: { initiative: null, value: 0 },
      tokenIcon: { show: true },
      traits: { rarity: "common", value: [] },
    },
  });

  // Savage Appetite and Comfort Food: the after-eating feats of the Butcher and Hearth Cuisines (Sugar Rush, the Confection's, is now a level 1 ability of the Cuisine) (the Brewer's is Hits the Spot), all level 4 one-action feats whose requirement is that the last action was
  // consuming an alchemical food item with the Cuisine's trait (savory, hearty or sweet). The amounts follow the food's level (1, 3, 7, 15) in four steps. Comfort Food and Savage Appetite are
  // rules text and buttons only. Savage Appetite is the user's Stride-then-slam (2026-12-09), which replaced a damage bonus to Cuisine weapons; the damage dice are my pick.
  items.push({
    _id: makeId("feat:Savage Appetite"),
    img: "icons/skills/melee/blood-slash-foam-red.webp",
    name: "Savage Appetite",
    type: "feat",
    system: {
      slug: "savage-appetite",
      actionType: { value: "action" },
      actions: { value: 1 },
      category: "class",
      description: {
        value:
          "<p><strong>Prerequisites</strong> Butcher Cuisine</p>" +
          "<p><strong>Requirements</strong> Your last action was to consume an alchemical food item with the savory trait</p><hr />" +
          "<p><em>Savory morsels put a fire in the belly, and you hit like you mean it.</em></p>" +
          "<p>You @UUID[Compendium.pf2e.actionspf2e.Item.Stride]{Stride} up to your Speed, then slam into one enemy adjacent to you. It takes bludgeoning damage and attempts a basic Reflex save against your class DC. The damage depends on the level of the food you just consumed: @Damage[1d6[bludgeoning]]{1d6} for a level 1 food, @Damage[2d6[bludgeoning]]{2d6} for a level 3 food, @Damage[4d6[bludgeoning]]{4d6} for a level 7 food, and @Damage[8d6[bludgeoning]]{8d6} for a level 15 food. On a failure, the enemy is also knocked @UUID[Compendium.pf2e.conditionitems.Item.j91X7x0XSomq8d60]{Prone}.</p>" +
          "<p>You can use this action only as the very next action after you consume the food, so you can use it once for each such food you eat.</p>" +
          "<p>Examples: Battle Jerky, Blood Sausage, Marrow Bite and Bristle Boar Steak.</p>" +
          "<hr /><p><strong>Module</strong> This feat isn't automated, and it can't check your last action or the food. Make the Stride and the save by hand, use the damage button that matches the food's level, and add the prone condition on a failure.</p>",
      },
      level: { value: 4 },
      prerequisites: { value: [{ value: "Butcher Cuisine" }] },
      publication,
      rules: [],
      traits: { otherTags: [], rarity: "common", value: ["culinarian"] },
    },
  });

  items.push({
    _id: makeId("feat:Comfort Food"),
    img: "icons/consumables/food/bowl-stew-brown.webp",
    name: "Comfort Food",
    type: "feat",
    system: {
      slug: "comfort-food",
      actionType: { value: "action" },
      actions: { value: 1 },
      category: "class",
      description: {
        value:
          "<p><strong>Prerequisites</strong> Hearth Cuisine</p>" +
          "<p><strong>Requirements</strong> Your last action was to consume an alchemical food item with the hearty trait</p><hr />" +
          "<p><em>A full belly and a warm hearth make a hit hurt a little less.</em></p>" +
          "<p>A glow of comfort and well-being spreads from you in a @Template[type:emanation|distance:15]{15-foot emanation}, which lasts until the start of your next turn. While in it, you and your allies reduce the damage from each Strike an enemy makes against you by half the level of the food you just consumed, rounded up: " +
          "1 for a level 1 food, 2 for a level 3 food, 4 for a level 7 food, and 8 for a level 15 food. This doesn't stack with other Comfort Food emanations. " +
          "You can use this action only as the very next action after you consume the food, so you can use it once for each such food you eat.</p>" +
          "<p>Examples: Hearth Stew, Shellfish Gumbo, Fruit Turnovers and Scholar's Eggs.</p>" +
          "<hr /><p><strong>Module</strong> This feat isn't automated, and it can't check your last action or the food. Reduce the damage by hand while the emanation lasts.</p>",
      },
      level: { value: 4 },
      prerequisites: { value: [{ value: "Hearth Cuisine" }] },
      publication,
      rules: [],
      traits: { otherTags: [], rarity: "common", value: ["aura", "culinarian", "emanation"] },
    },
  });

  // Sugar Rush: the Confection Cuisine's after-eating ability, granted by the Cuisine at level 1 (user, 2026-12-12). One action after a sweet food: Stride with a status bonus to Speed (+10, +20, +30, +40 at levels 1, 5, 11, 15; user, 2026-12-12, replacing Stride twice). Tumbling through enemies and the dazzle and stun
  // of the earlier level 4 feat are held back for feats that raise the ability's power.
  items.push({
    _id: makeId("action:Sugar Rush"),
    img: "icons/magic/movement/trail-streak-pink.webp",
    name: "Sugar Rush",
    type: "action",
    system: {
      slug: "sugar-rush",
      actionType: { value: "action" },
      actions: { value: 1 },
      category: "offensive",
      description: {
        value:
          "<p><strong>Requirements</strong> Your last action was to consume an alchemical food item with the sweet trait</p><hr />" +
          "<p><em>Immediately after consuming a sweet treat, you are filled with a burst of energy.</em></p>" +
          "<p>You @UUID[Compendium.pf2e.actionspf2e.Item.Stride]{Stride} with a +10-foot status bonus to your Speed. The bonus increases to +20 feet at 5th level, +30 feet at 11th level and +40 feet at 15th level.</p>" +
          "<p>Examples of sweet foods: Spun Sugar, Hardy Bran Muffin, Sugar Berries and Clear-Head Shaved Ice.</p>" +
          "<hr /><p><strong>Module</strong> This action isn't automated, and it can't check your last action or the food. Add the Speed bonus and make the Stride yourself.</p>",
      },
      frequency: null,
      publication,
      rules: [],
      traits: { otherTags: [], rarity: "common", value: ["culinarian"] },
    },
  });

  // Dizzying Rush: a level 4 Confection Cuisine feat that upgrades Sugar Rush (user, 2026-12-12: the level 4 feat gives the Tumble Through and the dazzled and stunned conditions; the user wrote "dazed", which PF2e doesn't have,
  // so it is dazzled). The name is my pick. The check is d20 + class DC proficiency + Intelligence against the enemy's Reflex DC, and the enemy's conditions come from the check's result, not a save. Passive and rules text only. The Speed bonus of the old Sugar Rush feat is still held back.
  const dizzyId = makeId("effect:Dizzying Rush");
  const dizzyStunnedId = makeId("effect:Dizzying Rush, Stunned");
  for (const [id, name, slug, text, stunned] of [
    [dizzyId, "Effect: Dizzying Rush", "effect-dizzying-rush", "dazzled", false],
    [dizzyStunnedId, "Effect: Dizzying Rush, Stunned", "effect-dizzying-rush-stunned", "dazzled and stunned 1", true],
  ]) {
    items.push({
      _id: id,
      img: "icons/magic/movement/trail-streak-zigzag-teal.webp",
      name,
      type: "effect",
      system: {
        slug,
        description: { value: `<p>Granted by @UUID[${uuidOf(makeId("feat:Dizzying Rush"))}]{Dizzying Rush}</p><p>Distracted by the Culinarian's frantic movement, you are ${text}. It lasts 1 round. A mindless creature isn't affected.</p>` },
        duration: { expiry: "turn-start", sustained: false, unit: "rounds", value: 1 },
        level: { value: 4 },
        publication,
        rules: [
          { key: "GrantItem", uuid: "Compendium.pf2e.conditionitems.Item.TkIyaNPgTZFBCCuh", inMemoryOnly: true },
          ...(stunned ? [{ key: "GrantItem", uuid: "Compendium.pf2e.conditionitems.Item.Stunned", inMemoryOnly: true, alterations: [{ mode: "override", property: "badge-value", value: 1 }] }] : []),
        ],
        start: { initiative: null, value: 0 },
        tokenIcon: { show: true },
        traits: { rarity: "common", value: ["mental", "visual"] },
      },
    });
  }
  items.push({
    _id: makeId("feat:Dizzying Rush"),
    img: "icons/magic/movement/trail-streak-zigzag-teal.webp",
    name: "Dizzying Rush",
    type: "feat",
    system: {
      slug: "dizzying-rush",
      actionType: { value: "passive" },
      actions: { value: null },
      category: "class",
      description: {
        value:
          "<p><strong>Prerequisites</strong> Confection Cuisine</p><hr />" +
          "<p><em>You're moving so fast on all that sugar that your enemies' eyes can't keep up.</em></p>" +
          `<p>When you use @UUID[${uuidOf(makeId("action:Sugar Rush"))}]{Sugar Rush}, you can try to @UUID[Compendium.pf2e.actionspf2e.Item.Tumble Through]{Tumble Through} enemies during that Stride. For each enemy, attempt a Tumble Through check against its Reflex DC, but use your class DC proficiency bonus plus your Intelligence modifier in place of your Acrobatics modifier. You can try each enemy only once for each Sugar Rush.</p>` +
          "<p><strong>Critical Success</strong> You tumble through, and the enemy is @UUID[Compendium.pf2e.conditionitems.Item.TkIyaNPgTZFBCCuh]{Dazzled} for 1 round and @UUID[Compendium.pf2e.conditionitems.Item.Stunned]{Stunned} 1. Add @UUID[" + uuidOf(dizzyStunnedId) + "]{Effect: Dizzying Rush, Stunned} to it.</p>" +
          "<p><strong>Success</strong> You tumble through, and the enemy is @UUID[Compendium.pf2e.conditionitems.Item.TkIyaNPgTZFBCCuh]{Dazzled} for 1 round. Add @UUID[" + uuidOf(dizzyId) + "]{Effect: Dizzying Rush} to it.</p>" +
          "<p><strong>Failure</strong> You can't move through the enemy, but you can spend the rest of your movement elsewhere.</p>" +
          "<p><strong>Critical Failure</strong> You can't move through the enemy, and you lose the rest of your movement from Sugar Rush.</p>" +
          "<p><strong>Effect</strong> (mental, visual) Your frantic movement distracts the enemies you tumble through. The dazzled and stunned conditions from Dizzying Rush are this effect. Mindless creatures aren't distracted, so they're unaffected, though you can still tumble through them.</p>" +
          "<hr /><p><strong>Module</strong> This feat isn't automated. Roll the check, and add the effect to the enemy by hand.</p>",
      },
      level: { value: 4 },
      prerequisites: { value: [{ value: "Confection Cuisine" }] },
      publication,
      rules: [],
      traits: { otherTags: [], rarity: "common", value: ["culinarian"] },
    },
  });

  // Hits the Spot: the Brewer Cuisine's after-drinking ability, granted by the Cuisine at level 1 (user, 2026-12-12). One action after a brew: a counteract check against each of clumsy, enfeebled, frightened and stupefied (not from a brew's drawback), and a status bonus to
  // saves and to those checks (+1, +2, +3, +4 at levels 1, 5, 11, 15) until the start of your next turn. It suits ale, tea and fizzy drinks alike. No temporary Hit Points, which the base consume ability already gives. Sickened is left out, since a sickened creature can't drink.
  const hitsEffectId = makeId("effect:Hits the Spot");
  items.push({
    _id: makeId("action:Hits the Spot"),
    img: "icons/consumables/drinks/alcohol-beer-stein-wooden-metal-brown.webp",
    name: "Hits the Spot",
    type: "action",
    system: {
      slug: "hits-the-spot",
      actionType: { value: "action" },
      actions: { value: 1 },
      category: "defensive",
      description: {
        value:
          "<p><strong>Requirements</strong> Your last action was to consume an alchemical consumable with the brew trait</p><hr />" +
          "<p><em>The first swallow goes down, and everything settles back into place.</em></p>" +
          "<p>For each of the clumsy, enfeebled, frightened and stupefied conditions you have, attempt a counteract check against the effect that gave it to you, and remove the condition if you counteract it. Your counteract modifier is your class DC proficiency bonus plus your Intelligence modifier, and your counteract rank is half your level, rounded up.</p>" +
          "<p>This can't remove a condition that comes from a brew's drawback. That condition stays until you recover from the drawback.</p>" +
          "<p>You also gain a +1 status bonus to saving throws until the start of your next turn, and the same bonus applies to these counteract checks. The bonus increases to +2 at 5th level, +3 at 11th level and +4 at 15th level.</p>" +
          `<p>You gain @UUID[${uuidOf(hitsEffectId)}]{Effect: Hits the Spot}.</p>` +
          "<p>Examples of brews: Grog, Spirit Tea, Silence Tea and Juice Refresher.</p>" +
          "<hr /><p><strong>Module</strong> Using this adds the effect for the saving throw bonus. Roll the counteract checks, with the bonus, and remove the conditions yourself. It can't check your last action or the drink.</p>",
      },
      selfEffect: { uuid: uuidOf(hitsEffectId), name: "Effect: Hits the Spot" },
      frequency: null,
      publication,
      rules: [],
      traits: { otherTags: [], rarity: "common", value: ["culinarian"] },
    },
  });
  items.push({
    _id: hitsEffectId,
    img: "icons/consumables/drinks/alcohol-beer-stein-wooden-metal-brown.webp",
    name: "Effect: Hits the Spot",
    type: "effect",
    system: {
      slug: "effect-hits-the-spot",
      description: { value: `<p>Granted by @UUID[${uuidOf(makeId("action:Hits the Spot"))}]{Hits the Spot}</p><p>You have a status bonus to saving throws until the start of your next turn: +1, or +2 from 5th level, +3 from 11th and +4 from 15th. It also applies to the counteract checks of Hits the Spot.</p>` },
      duration: { expiry: "turn-start", sustained: false, unit: "rounds", value: 1 },
      level: { value: 1 },
      publication,
      rules: [{ key: "FlatModifier", selector: "saving-throw", type: "status", value: "ternary(gte(@actor.level, 15), 4, ternary(gte(@actor.level, 11), 3, ternary(gte(@actor.level, 5), 2, 1)))" }],
      start: { initiative: null, value: 0 },
      tokenIcon: { show: true },
      traits: { rarity: "common", value: [] },
    },
  });

  // Culinary Identification: a level 1 Culinarian feat (the user's text, 2026-12-07; tidied by me). Identify Alchemy for alchemical foods in much less time, by Crafting rank, plus a free check of any food for poison and disease. The user
  // wrote "a full round action" for the trained time, which duplicates the expert step of three actions, so I made it 1 minute (flagged to the user). Poison and disease detection is rules text; nothing here is automated.
  items.push({
    _id: makeId("feat:Culinary Identification"),
    img: "icons/tools/cooking/mortar-herbs-yellow.webp",
    name: "Culinary Identification",
    type: "feat",
    system: {
      slug: "culinary-identification",
      actionType: { value: "action" },
      actions: { value: null },
      category: "class",
      description: {
        value:
          "<p><strong>Prerequisites</strong> Trained in Crafting</p><hr />" +
          "<p><em>A good cook knows at a sniff what is in the pot, and what shouldn't be.</em></p>" +
          "<p>Your breadth of knowledge about cooking is wide, and you can quickly assess and identify food. You can Identify Food or Drink, a Crafting check that works like @UUID[Compendium.pf2e.actionspf2e.Item.Identify Alchemy]{Identify Alchemy}, to learn what a food or drink is and what it does, in far less than the usual 10 minutes. The time depends on your Crafting proficiency rank: 1 minute if you're trained, 3 actions if you're an expert, 2 actions if you're a master, and 1 action if you're legendary. Exotic or rare foods and drinks that aren't broadly known can impose a circumstance penalty on the check.</p>" +
          "<p>Whenever you use this feat, you can also check any food or drink, alchemical or mundane, for poison and disease. A poison or disease in it that is your level or lower is detected automatically, though you learn only that the food is spoiled, not what the poison or disease is, what it does, or how many there are. To detect a poison or disease above your level, you must succeed at a Crafting check against its DC.</p>" +
          "<p>You can tell the poisons that belong to a dish from those that don't. A poison that is an intended part of a food or drink, such as the alcohol in a brew or the toxin in properly prepared blowfish, doesn't count. You detect only additional poisons and diseases that aren't part of the normal preparation.</p>" +
          "<hr /><p><strong>Module</strong> This feat isn't automated. The detection of poison and disease is for you and the GM to work out.</p>",
      },
      level: { value: 1 },
      prerequisites: { value: [{ value: "Trained in Crafting" }] },
      publication,
      rules: [],
      traits: { otherTags: [], rarity: "common", value: ["concentrate", "culinarian", "manipulate"] },
    },
  });

  // Toss Order: the follow-up to Order Up. A one-action Culinarian feat that throws a food to a willing creature up to 20 feet away, who eats it at once. It isn't automated.
  items.push({
    _id: makeId("feat:Toss Order"),
    img: "icons/consumables/food/bread-toast-tan.webp",
    name: "Toss Order",
    type: "feat",
    system: {
      slug: "toss-order",
      actionType: { value: "action" },
      actions: { value: 1 },
      category: "class",
      description: {
        value:
          "<p><strong>Prerequisites</strong> @UUID[" + uuidOf(makeId("feat:Order Up")) + "]{Order Up}</p>" +
          "<p><strong>Requirements</strong> You have a free hand and either you're holding a food or you meet the requirements of Order Up</p><hr />" +
          "<p><em>Why walk the plate over when you can lob it across the camp?</em></p>" +
          "<p>You toss a food to a willing creature within 20 feet, who catches it and eats it at once, gaining its effects. The food is either one you're holding, or one you make as you throw it " +
          "with the Create Food option of Quick Cooking, expending a food packet as Order Up does. You can toss only a food that takes no more than 1 action to activate. " +
          "The creature must be conscious and able to catch and eat the food, so this can't feed an unconscious ally; Order Up still can, when they're adjacent.</p>" +
          "<hr /><p><strong>Module</strong> This feat isn't automated. Toss the food, then use it for the creature and apply its healing or effect.</p>",
      },
      level: { value: 6 },
      prerequisites: { value: [{ value: "Order Up" }] },
      publication,
      rules: [],
      traits: { otherTags: [], rarity: "common", value: ["culinarian", "manipulate"] },
    },
  });

  // The first Culinarian class feats, ahead of the class itself: the Alchemist's Efficient Alchemy and Advanced Efficient Alchemy for Advanced Cooking. As PF2e's own do, they raise the
  // daily slots of the crafting section (here the Advanced Cooking one); the larger downtime batches aren't automated. The Culinarian trait is registered by scripts/culinarian-trait.js.
  const efficientCooking = [
    {
      name: "Efficient Cooking", slug: "efficient-cooking", level: 4, prerequisite: "Advanced Cooking",
      slots: "6 + @actor.system.abilities.int.mod",
      text:
        "<p><em>You've learned to stretch your morning preparations and your time in the kitchen much further.</em></p>" +
        "<p>The number of foods you can create each day with Advanced Cooking increases to 6 + your Intelligence modifier. In addition, when you Craft alchemical food during downtime, " +
        "you can make up to eight of the same food in one batch, rather than four, without extra setup time. Each food still requires its full ingredients, and additional downtime days " +
        "reduce the cost at the normal rate.</p>",
      note: "This raises the daily slots in the Advanced Cooking section on the Crafting tab. The larger downtime batches aren't automated.",
    },
    {
      name: "Advanced Efficient Cooking", slug: "advanced-efficient-cooking", level: 10, prerequisite: "Efficient Cooking",
      slots: "ternary(gte(@actor.level,16),10,8) + @actor.system.abilities.int.mod",
      text:
        "<p><em>Your mornings in the kitchen turn out enough to feed a small expedition.</em></p>" +
        "<p>The number of foods you can create each day with Advanced Cooking increases to 8 + your Intelligence modifier, or 10 + your Intelligence modifier at 16th level or higher.</p>",
      note: "This raises the daily slots in the Advanced Cooking section on the Crafting tab.",
    },
  ];
  for (const f of efficientCooking) {
    items.push({
      _id: makeId(`feat:${f.name}`),
      img: "icons/consumables/food/bowl-stew-brown.webp",
      name: f.name,
      type: "feat",
      system: {
        slug: f.slug,
        actionType: { value: "passive" },
        actions: { value: null },
        category: "class",
        description: { value: `<p><strong>Prerequisites</strong> ${f.prerequisite}</p><hr />${f.text}<hr /><p><strong>Module</strong> ${f.note}</p>` },
        level: { value: f.level },
        prerequisites: { value: [{ value: f.prerequisite }] },
        publication,
        rules: [{ key: "ActiveEffectLike", mode: "upgrade", path: "system.crafting.entries.advancedCooking.maxSlots", value: f.slots }],
        traits: { otherTags: [], rarity: "common", value: ["culinarian"] },
      },
    });
  }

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
      group: "axe", die: "d6", type: "slashing", traits: ["sweep"], price: { sp: 5 },
      text: "A heavy, broad-bladed knife made for chopping through meat and bone. It chops through just about anything else the same way.",
    },
    {
      name: "Tenderizer", slug: "tenderizer", img: "icons/tools/hand/hammer-mallet-brown.webp",
      group: "hammer", die: "d6", type: "bludgeoning", traits: ["forceful"], price: { sp: 1 },
      text: "A heavy, studded mallet for pounding tough cuts of meat until they give. It does the same to anything else you hit with it.",
    },
    {
      name: "Rolling Pin", slug: "rolling-pin", img: "systems/pf2e/icons/equipment/weapons/club.webp",
      group: "club", die: "d6", type: "bludgeoning", traits: [], price: { sp: 1 },
      text: "A smooth, heavy wooden cylinder for flattening dough. It flattens other things with the same enthusiasm.",
    },
    {
      name: "Tankard", slug: "tankard", img: "icons/consumables/drinks/alcohol-beer-stein-wooden-metal-brown.webp",
      group: "brawling", die: "d4", type: "bludgeoning", traits: ["agile"], price: { sp: 1 },
      text: "A sturdy wooden drinking mug banded in metal, with a thick handle that sits well in the fist. It is quick to swing, and quicker to swing again.",
    },
    {
      name: "Kettle", slug: "kettle", img: "icons/tools/cooking/pot-camping-iron-black.webp",
      group: "flail", die: "d6", type: "bludgeoning", traits: ["shove"], price: { sp: 5 },
      text: "A heavy iron kettle, swung by its handle. Its weight carries through a blow, enough to drive a foe back.",
    },
    {
      name: "Keg", slug: "keg", img: "icons/containers/barrels/barrel-hogshead-cask-oak-brown.webp",
      group: "hammer", die: "d6", type: "bludgeoning", traits: ["two-hand-d10"], price: { gp: 1 }, bulk: 1,
      text: "A small iron-banded cask fitted with a stout handle. One hand can swing it, but with two it lands like a falling barrel.",
    },
    {
      // The Frying Pan from PF2e (Treasure Vault) as a Kitchen weapon of its own: its statistics without the Halfling trait, made Makeshift like the rest.
      name: "Skillet", slug: "skillet", img: "systems/pf2e/icons/equipment/weapons/frying-pan.webp",
      group: "club", die: "d4", type: "bludgeoning", traits: ["fatal-d8"], price: { sp: 1 },
      text: "A heavy cast-iron pan with a long handle. It sears a steak beautifully, and rings off a skull just as well.",
    },
    {
      name: "Whisk", slug: "whisk", img: "icons/tools/cooking/spatula.webp",
      group: "club", die: "d4", type: "bludgeoning", traits: ["agile"], price: { sp: 1 },
      text: "A long-handled balloon whisk of sturdy steel wire. It moves as fast as the wrist that holds it, and the wire stings.",
    },
    {
      name: "Ice Pick", slug: "ice-pick", img: "icons/tools/hand/awl-steel-tan.webp",
      group: "pick", die: "d4", type: "piercing", traits: ["agile", "deadly-d6"], price: { sp: 5 },
      text: "A short, hard steel spike set in a wooden grip, for breaking up blocks of ice. It finds the gaps in armor as readily as the cracks in a block.",
    },
    {
      name: "Spit", slug: "spit", img: "icons/consumables/meat/kebab-skewer-vegetable-brown.webp",
      group: "spear", die: "d6", type: "piercing", traits: ["reach"], price: { sp: 5 }, bulk: 1, hands: 2,
      text: "A long iron rod for roasting a whole haunch over the fire, sharpened at one end to take the meat. Held in both hands, it keeps the cook well back from the flames, or from anything else.",
    },
    {
      name: "Cookpot", slug: "cookpot", img: "icons/tools/cooking/cauldron-empty.webp",
      group: "flail", die: "d6", type: "bludgeoning", traits: ["backswing"], price: { sp: 5 }, bulk: 1,
      text: "A deep, thick-walled iron pot with a wire handle, hung from a metal rod for setting it into the fire and lifting it out again. Swung from that rod, a miss only gives it room to come back harder.",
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
        bulk: { value: w.bulk ?? 0.1 },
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
        usage: { canBeAmmo: false, value: w.hands === 2 ? "held-in-two-hands" : "held-in-one-hand" },
      },
    });
  }

  // Kitchen Armaments: trains the character in the thirteen kitchen weapons (the twelve above and PF2e's frying pan) and unlocks their critical specialization at expert.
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
          "<p>You have spent enough time in a kitchen to know which tools make good weapons. You become trained in the chef's knife, cleaver, tenderizer, rolling pin, tankard, kettle, keg, skillet, whisk, ice pick, spit, cookpot, and frying pan. " +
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

  // The Butcher's two foods, each with the effect eating it gives. The Snack trait is Marquiste Additions' (scripts/common/food-traits.js).
  // Battle Jerky comes in four tiers. The Lesser tier keeps the ids of the original single item.
  const jerkyTiers = [
    { tier: "Lesser", level: 1, gp: 3, bonus: 1, speed: 5, idName: "Battle Jerky" },
    { tier: "Moderate", level: 3, gp: 12, bonus: 1, speed: 10 },
    { tier: "Greater", level: 7, gp: 70, bonus: 2, speed: 10 },
    { tier: "Major", level: 15, gp: 1300, bonus: 3, speed: 15 },
  ].map((t) => {
    const gains = `You gain a +${t.bonus} item bonus to Athletics checks and a +${t.speed}-foot status bonus to your Speed.`;
    return {
      name: `Battle Jerky (${t.tier})`, idName: t.idName, slug: `battle-jerky-${t.tier.toLowerCase()}`, img: "icons/consumables/food/dried-meat-jerky-fish-red.webp", kind: "snack", level: t.level, gp: t.gp,
      activate: '<span class="action-glyph">1</span> (manipulate)',
      flavor: "A tough strip of cured meat, black with pepper and alchemical salts. It takes some chewing, and the chewing puts you in a fighting mood.",
      benefit: `For 1 minute, you gain a +${t.bonus} item bonus to Athletics checks and a +${t.speed}-foot status bonus to your Speed.`,
      gains,
      duration: { unit: "minutes", value: 1 },
      note: "",
      rules: [
        { key: "FlatModifier", selector: "athletics", type: "item", value: t.bonus },
        { key: "FlatModifier", selector: "land-speed", type: "status", value: t.speed },
      ],
    };
  });
  // Blood Sausage, in four tiers (the Lesser keeps the ids of the original single item): a bonus against bleed and drained, and an easier flat check to end persistent bleed damage.
  const bloodSausage = [
    { tier: "Lesser", level: 1, gp: 3, bonus: 1, dc: 10, idName: "Blood Sausage" },
    { tier: "Moderate", level: 3, gp: 12, bonus: 2, dc: 10 },
    { tier: "Greater", level: 7, gp: 70, bonus: 2, dc: 5 },
    { tier: "Major", level: 15, gp: 1300, bonus: 3, dc: 5 },
  ].map((t) => {
    const gains = `You gain a +${t.bonus} item bonus to saving throws against bleed and drained effects, and the DC of your flat checks to end persistent bleed damage is ${t.dc} instead of 15.`;
    return {
      name: `Blood Sausage (${t.tier})`, idName: t.idName, slug: `blood-sausage-${t.tier.toLowerCase()}`, img: "icons/consumables/food/sausage-bratwurst-mustard-red-yellow.webp", kind: "processed", level: t.level, gp: t.gp,
      activate: "10 minutes (manipulate)",
      flavor: "A thick, dark sausage, fried until the skin splits and served hot with onions. It's heavy food that keeps the blood where it belongs.",
      benefit: `For 24 hours, ${gains[0].toLowerCase()}${gains.slice(1)}`,
      gains,
      duration: { unit: "hours", value: 24 },
      note: "",
      rules: [
        { key: "FlatModifier", predicate: [{ or: ["inflicts:bleed", "inflicts:drained", "item:damage:type:bleed"] }], selector: "saving-throw", type: "item", value: t.bonus },
        { itemType: "condition", key: "ItemAlteration", mode: "downgrade", predicate: ["item:damage:type:bleed"], property: "pd-recovery-dc", value: t.dc },
      ],
    };
  });
  const meatFoods = [
    ...jerkyTiers,
    ...bloodSausage,
  ];
  // The baker's foods, for the Confection cuisine, each in four tiers (the Lesser keeps the ids of the original single item). The muffin has to be baked, so it has PF2e's Processed trait rather than Snack.
  const spunSugar = [
    { tier: "Lesser", level: 1, gp: 3, speed: 10, idName: "Spun Sugar" },
    { tier: "Moderate", level: 3, gp: 12, speed: 15 },
    { tier: "Greater", level: 7, gp: 70, speed: 20 },
    { tier: "Major", level: 15, gp: 1300, speed: 25 },
  ].map((t) => ({
    name: `Spun Sugar (${t.tier})`, idName: t.idName, slug: `spun-sugar-${t.tier.toLowerCase()}`, img: "icons/consumables/food/candy-taffy-blue-white.webp", kind: "snack", level: t.level, gp: t.gp,
    activate: '<span class="action-glyph">1</span> (manipulate)',
    flavor: "A delicate nest of golden sugar threads, spun with alchemical reagents. It melts on the tongue and sets your feet itching to move.",
    benefit: `Until the end of your next turn, you gain a +${t.speed}-foot status bonus to your Speed.`,
    gains: `You gain a +${t.speed}-foot status bonus to your Speed.`,
    duration: { unit: "rounds", value: 1, expiry: "turn-end" },
    note: "",
    rules: [{ key: "FlatModifier", selector: "land-speed", type: "status", value: t.speed }],
  }));
  const muffins = [
    { tier: "Lesser", level: 1, gp: 3, bonus: 1, sick: 2, hours: 1, idName: "Hardy Bran Muffin" },
    { tier: "Moderate", level: 3, gp: 12, bonus: 1, sick: 2, hours: 4 },
    { tier: "Greater", level: 7, gp: 70, bonus: 2, sick: 3, hours: 8 },
    { tier: "Major", level: 15, gp: 1300, bonus: 3, sick: 4, hours: 24 },
  ].map((t) => {
    const gains = `You gain a +${t.bonus} item bonus to Fortitude saves, or +${t.sick} against effects that would make you sickened.`;
    return {
      name: `Hardy Bran Muffin (${t.tier})`, idName: t.idName, slug: `hardy-bran-muffin-${t.tier.toLowerCase()}`, img: "icons/consumables/grains/pastry-bread-brown.webp", kind: "processed", level: t.level, gp: t.gp,
      activate: '<span class="action-glyph">1</span> (manipulate)',
      flavor: "A dense, dark muffin studded with seeds and dried fruit. It sits solidly in the stomach and stays there.",
      benefit: `For ${t.hours === 1 ? "1 hour" : `${t.hours} hours`}, you gain a +${t.bonus} item bonus to Fortitude saves, or +${t.sick} against effects that would make you sickened.`,
      gains,
      duration: { unit: "hours", value: t.hours },
      note: "",
      rules: [
        { key: "FlatModifier", selector: "fortitude", type: "item", value: t.bonus },
        { key: "FlatModifier", predicate: ["inflicts:sickened"], selector: "fortitude", type: "item", value: t.sick },
      ],
    };
  });
  const shavedIce = [
    { tier: "Lesser", level: 1, gp: 3, bonus: 1, time: "10 minutes", duration: { unit: "minutes", value: 10 }, idName: "Clear-Head Shaved Ice" },
    { tier: "Moderate", level: 3, gp: 12, bonus: 2, time: "10 minutes", duration: { unit: "minutes", value: 10 } },
    { tier: "Greater", level: 7, gp: 70, bonus: 2, time: "1 hour", duration: { unit: "hours", value: 1 } },
    { tier: "Major", level: 15, gp: 1300, bonus: 3, time: "1 hour", duration: { unit: "hours", value: 1 } },
  ].map((t) => ({
    name: `Clear-Head Shaved Ice (${t.tier})`, idName: t.idName, slug: `clear-head-shaved-ice-${t.tier.toLowerCase()}`, img: "icons/consumables/food/berries-cream-bowl-mint-red.webp", kind: "snack", level: t.level, gp: t.gp,
    activate: '<span class="action-glyph">1</span> (manipulate)',
    flavor: "A heap of finely shaved ice soaked in pale mint syrup, which never quite melts. The chill goes straight to your head and sweeps it clean.",
    benefit: `For ${t.time}, you gain a +${t.bonus} item bonus to saving throws against mental effects.`,
    gains: `You gain a +${t.bonus} item bonus to saving throws against mental effects.`,
    duration: t.duration,
    note: "",
    rules: [{ key: "FlatModifier", predicate: ["item:trait:mental"], selector: "saving-throw", type: "item", value: t.bonus }],
  }));
  const bakerFoods = [...spunSugar, ...muffins, ...shavedIce];
  // Sugar Berries, in the four tiers the Marrow Bite has (levels 1, 3, 7 and 15), with bonuses on the Eagle Eye Elixir's pattern. The initiative increase isn't automated.
  const sugarBerries = [
    { tier: "Lesser", level: 1, gp: 3, bonus: 1, search: 0 },
    { tier: "Moderate", level: 3, gp: 12, bonus: 1, search: 2 },
    { tier: "Greater", level: 7, gp: 70, bonus: 2, search: 3 },
    { tier: "Major", level: 15, gp: 1300, bonus: 3, search: 4 },
  ].map((t) => {
    const perception = `a +${t.bonus} item bonus to Perception checks` + (t.search ? `, or +${t.search} when attempting to find secret doors and traps` : "");
    const initiative =
      `If you eat them during an encounter after rolling initiative, your initiative also increases by ${t.bonus} for the rest of the encounter. You can gain this increase only once per encounter. ` +
      "The new position takes effect at the start of the next round, and if it ties you with an enemy, you act first.";
    return {
      name: `Sugar Berries (${t.tier})`, slug: `sugar-berries-${t.tier.toLowerCase()}`, img: "icons/consumables/fruit/redcurrant-stem-red.webp", kind: "snack", level: t.level, gp: t.gp,
      activate: '<span class="action-glyph">1</span> (manipulate)',
      flavor: "A sprig of bright berries rolled in glittering alchemical sugar. The sweet, sharp burst snaps every sense to attention.",
      benefit: `For 10 minutes, you gain ${perception}. ${initiative}`,
      gains: `You gain ${perception}. If you ate them during an encounter, raise your initiative by ${t.bonus} from the start of the next round (once per encounter).`,
      duration: { unit: "minutes", value: 10 },
      note: "<hr /><p><strong>Module</strong> The initiative increase isn't automated: change the eater's initiative on the combat tracker at the start of the next round.</p>",
      rules: [
        { key: "FlatModifier", selector: "perception", type: "item", value: t.bonus },
        ...(t.search ? [{ key: "FlatModifier", predicate: [{ or: ["origin:trait:trap", "secret-door"] }], selector: "perception", type: "item", value: t.search }] : []),
      ],
    };
  });
  // Ghost Bell Flowers, in four tiers (the Lesser keeps the ids of the original single item). Seeing the creatures isn't automated, so their effect only tracks the duration.
  const flowerFoods = [
    { tier: "Lesser", level: 1, gp: 3, solid: 0, idName: "Ghost Bell Flowers" },
    { tier: "Moderate", level: 3, gp: 12, solid: 15 },
    { tier: "Greater", level: 7, gp: 70, solid: 30 },
    { tier: "Major", level: 15, gp: 1300, solid: 60, clear: true },
  ].map((t) => {
    const sight = `you can see invisible incorporeal creatures, which appear to you as pale, translucent shapes and ${t.clear ? "aren't concealed" : "are concealed"} to you`;
    const solid = t.solid ? ` You also notice incorporeal creatures inside solid objects within ${t.solid} feet of you: you know where they are, and they are hidden to you.` : "";
    return {
      name: `Ghost Bell Flowers (${t.tier})`, idName: t.idName, slug: `ghost-bell-flowers-${t.tier.toLowerCase()}`, img: "icons/commodities/flowers/lily-white.webp", kind: "snack", level: t.level, gp: t.gp,
      activate: '<span class="action-glyph">1</span> (manipulate)',
      flavor: "A sprig of pale, bell-shaped flowers, chilled until they frost. They taste sharply tart, and for a while afterward the world seems thinner than it did.",
      benefit: `For 10 minutes, ${sight}.${solid}`,
      gains: `You can see invisible incorporeal creatures, which appear to you as pale, translucent shapes and ${t.clear ? "aren't concealed" : "are concealed"} to you.${solid}`,
      duration: { unit: "minutes", value: 10 },
      note: "<hr /><p><strong>Module</strong> Seeing the creatures isn't automated: the effect tracks the duration, and the GM tells you what you can see.</p>",
      rules: [],
    };
  });
  // Dragon Pepper, in four tiers: fire resistance that the eater can give up to breathe a line of fire. The DC is the standard one for the tier's level.
  const dragonPepper = [
    { tier: "Lesser", level: 1, gp: 3, resist: 3, damage: "2d6", dc: 15 },
    { tier: "Moderate", level: 3, gp: 12, resist: 5, damage: "3d6", dc: 18 },
    { tier: "Greater", level: 7, gp: 70, resist: 8, damage: "5d6", dc: 23 },
    { tier: "Major", level: 15, gp: 1300, resist: 15, damage: "10d6", dc: 34 },
  ].map((t) => {
    const breath =
      `While you have this resistance, you can spend 1 action (concentrate) to expend it and breathe a @Template[line|distance:15] of fire, dealing @Damage[${t.damage}[fire]|options:area-damage] damage ` +
      `to creatures in the line (@Check[reflex|dc:${t.dc}|basic] save). Breathing the fire ends the effect.`;
    return {
      name: `Dragon Pepper (${t.tier})`, slug: `dragon-pepper-${t.tier.toLowerCase()}`, img: "icons/consumables/fruit/pepper-scorpion-chili-red.webp", kind: "snack", level: t.level, gp: t.gp,
      activate: '<span class="action-glyph">1</span> (manipulate)',
      flavor: "A small, wrinkled pepper the color of embers, warm to the touch. Chewing it fills your chest with a heat that wants to get out.",
      benefit: `For 10 minutes, you have resistance ${t.resist} to fire. ${breath}`,
      gains: `You have resistance ${t.resist} to fire. ${breath}`,
      duration: { unit: "minutes", value: 10 },
      note: "<hr /><p><strong>Module</strong> Use the buttons above for the line, damage and save, then remove the effect.</p>",
      rules: [{ key: "Resistance", type: "fire", value: t.resist }],
    };
  });
  // Grog, in four tiers: the first Brew (the trait is in Marquiste Additions' scripts/common/food-traits.js). Temporary Hit Points now, persistent poison when they end; the effect gives the
  // temporary Hit Points and a button for each size of the drawback.
  const grog = [
    { tier: "Lesser", level: 1, gp: 3, temp: 8, die: "d4", dice: 1 },
    { tier: "Moderate", level: 3, gp: 12, temp: 15, die: "d6", dice: 1 },
    { tier: "Greater", level: 7, gp: 70, temp: 30, die: "d6", dice: 2 },
    { tier: "Major", level: 15, gp: 1300, temp: 55, die: "d6", dice: 4 },
  ].map((t) => {
    const poison = (drinks) => `${t.dice * drinks}${t.die}`;
    const rules =
      `For 1 minute, you have ${t.temp} temporary Hit Points. When this ends, you take ${poison(1)} persistent poison damage, which your resistances and immunities don't reduce.</p>` +
      "<p><strong>Keep Drinking</strong> If you drink this Grog again while the benefit lasts or while you're taking its persistent damage, that damage stops, and you regain the temporary Hit Points " +
      `for another minute. When the new benefit ends, the persistent damage is ${poison(2)} after two drinks, or ${poison(3)} after three or more.`;
    const buttons = [1, 2, 3].map((n) => `@Damage[${poison(n)}[persistent,poison]]{${n} drink${n > 1 ? "s" : ""}}`).join(" ");
    return {
      name: `Grog (${t.tier})`, slug: `grog-${t.tier.toLowerCase()}`, img: "icons/consumables/drinks/alcohol-jug-spirits-brown.webp", kind: "snack", extraTraits: ["brew"], level: t.level, gp: t.gp,
      activate: '<span class="action-glyph">1</span> (manipulate)',
      flavor: "A battered flask of whatever liquor was to hand, tossed hastily together with alchemical salts and other bits. It hits like a fist, and keeps hitting after you stop feeling it.",
      benefit: rules,
      gains: `${rules}</p><p><strong>When the benefit ends</strong> ${buttons}`,
      duration: { unit: "minutes", value: 1 },
      note: "<hr /><p><strong>Module</strong> The effect gives the temporary Hit Points. When it ends, use the button on it that matches the number of drinks to apply the persistent damage.</p>",
      rules: [{ key: "TempHP", value: t.temp }],
    };
  });
  // Society Wine, in four tiers: a processed Brew. Its drawback is the same at every tier, so the tiers share one hangover effect, whose counter is the stupefied value.
  const hangoverId = makeId("effect:Society Wine Hangover");
  const societyWine = [
    { tier: "Lesser", level: 1, gp: 3, bonus: 1, time: "10 minutes", duration: { unit: "minutes", value: 10 } },
    { tier: "Moderate", level: 3, gp: 12, bonus: 2, time: "10 minutes", duration: { unit: "minutes", value: 10 } },
    { tier: "Greater", level: 7, gp: 70, bonus: 2, time: "1 hour", duration: { unit: "hours", value: 1 } },
    { tier: "Major", level: 15, gp: 1300, bonus: 3, time: "1 hour", duration: { unit: "hours", value: 1 } },
  ].map((t) => {
    const rules =
      `For ${t.time}, you gain a +${t.bonus} item bonus to Diplomacy and Deception checks. When this ends, you become stupefied 1. Nothing else reduces this condition, but its value drops by 1 every 10 minutes.</p>` +
      "<p><strong>Keep Drinking</strong> If you drink this wine again while the benefit lasts or while you're stupefied by it, the condition ends and the benefit starts over. " +
      "When the new benefit ends, you become stupefied 2 after two drinks, or stupefied 3 after three or more.";
    return {
      name: `Society Wine (${t.tier})`, slug: `society-wine-${t.tier.toLowerCase()}`, img: "icons/consumables/drinks/wine-bottle-glass-white.webp", kind: "brew", extraTraits: ["processed"], level: t.level, gp: t.gp,
      activate: '<span class="action-glyph">1</span> (manipulate)',
      flavor: "A slender bottle of deep red wine, steeped with alchemical spices. A glass of it makes every word come out just so, until the room starts to swim.",
      benefit: rules,
      gains: `${rules}</p><p><strong>When the benefit ends</strong> Add @UUID[${uuidOf(hangoverId)}]{Effect: Society Wine Hangover} and set its counter to the number of drinks.`,
      duration: t.duration,
      note: "<hr /><p><strong>Module</strong> The effect gives the bonus. When it ends, add the hangover effect it links to.</p>",
      rules: [{ key: "FlatModifier", selector: ["deception", "diplomacy"], type: "item", value: t.bonus }],
    };
  });
  items.push({
    _id: hangoverId,
    img: "icons/consumables/drinks/wine-bottle-glass-white.webp",
    name: "Effect: Society Wine Hangover",
    type: "effect",
    system: {
      slug: "effect-society-wine-hangover",
      badge: { type: "counter", value: 1, max: 3 },
      description: { value: "<p>The drawback of Society Wine. The counter is the value of your stupefied condition. Lower it by 1 every 10 minutes, and remove the effect when it would reach 0.</p>" },
      duration: { expiry: null, sustained: false, unit: "unlimited", value: -1 },
      level: { value: 1 },
      publication,
      rules: [
        { key: "GrantItem", uuid: "Compendium.pf2e.conditionitems.Item.e1XGnhKNSQIm5IXg", inMemoryOnly: true, alterations: [{ mode: "override", property: "badge-value", value: "@item.badge.value" }] },
      ],
      start: { initiative: null, value: 0 },
      tokenIcon: { show: true },
      traits: { rarity: "common", value: [] },
    },
  });
  // Scholar's Eggs, in four tiers: a processed breakfast that sharpens Recall Knowledge for the day. The Lesser tier covers one chosen skill, so its effect asks which.
  const scholarsEggs = [
    { tier: "Lesser", level: 1, gp: 3, bonus: 1, one: true },
    { tier: "Moderate", level: 3, gp: 12, bonus: 1 },
    { tier: "Greater", level: 7, gp: 70, bonus: 2 },
    { tier: "Major", level: 15, gp: 1300, bonus: 3 },
  ].map((t) => {
    const checks = t.one
      ? "Recall Knowledge checks with one skill you choose when you eat them: Arcana, Crafting, Nature, Occultism, Religion, Society or Lore"
      : "Recall Knowledge checks";
    const gains = `You gain a +${t.bonus} item bonus to ${checks}.`;
    const choose = {
      key: "ChoiceSet", flag: "skill", prompt: "Choose the skill the eggs sharpen",
      choices: ["arcana", "crafting", "nature", "occultism", "religion", "society", "lore"].map((s) => ({ label: s[0].toUpperCase() + s.slice(1), value: s === "lore" ? "lore-skill-check" : s })),
    };
    const modifier = { key: "FlatModifier", predicate: ["action:recall-knowledge"], selector: t.one ? "{item|flags.pf2e.rulesSelections.skill}" : "skill-check", type: "item", value: t.bonus };
    return {
      name: `Scholar's Eggs (${t.tier})`, slug: `scholars-eggs-${t.tier.toLowerCase()}`, img: "icons/consumables/eggs/eggs-white.webp", kind: "processed", level: t.level, gp: t.gp,
      activate: "10 minutes (manipulate)",
      flavor: "A pair of eggs, boiled with alchemical salts until the shells turn a speckled blue, and peeled at the breakfast fire. Old facts seem to come easier all day.",
      benefit: `You eat these as your breakfast. Until your next daily preparations, to a maximum of 24 hours, you gain a +${t.bonus} item bonus to ${checks}.`,
      gains,
      duration: { unit: "hours", value: 24 },
      note: "",
      rules: t.one ? [choose, modifier] : [modifier],
    };
  });
  // Hearth Stew, in four tiers: a processed meal that protects from environmental cold, up to the worst category at the Major tier. The environment isn't automated, so the effect only records it.
  const hearthStew = [
    { tier: "Lesser", level: 1, gp: 3, cold: "mild" },
    { tier: "Moderate", level: 3, gp: 12, cold: "severe" },
    { tier: "Greater", level: 7, gp: 70, cold: "extreme" },
    { tier: "Major", level: 15, gp: 1300, cold: "incredible" },
  ].map((t) => {
    const gains = `You are protected from ${t.cold} cold and anything milder: it doesn't damage you, and it doesn't make you fatigued sooner than normal temperatures would.`;
    return {
      name: `Hearth Stew (${t.tier})`, slug: `hearth-stew-${t.tier.toLowerCase()}`, img: "icons/consumables/food/bowl-stew-brown.webp", kind: "processed", level: t.level, gp: t.gp,
      activate: "10 minutes (manipulate)",
      flavor: "A thick stew of root vegetables and fatty meat, simmered for hours with alchemical peppers and served scalding in a wooden bowl. The warmth settles deep in your belly and stays there.",
      benefit: `For 8 hours, you are protected from ${t.cold} cold and anything milder: it doesn't damage you, and it doesn't make you fatigued sooner than normal temperatures would.`,
      gains,
      duration: { unit: "hours", value: 8 },
      note: "<hr /><p><strong>Module</strong> Environmental cold isn't automated, so the effect only records the protection.</p>",
      rules: [],
    };
  });
  // Flavored Ice Pops, in four tiers: the cold-weather Hearth Stew's counterpart, a processed food that protects from environmental heat. Not automated either.
  const icePops = [
    { tier: "Lesser", level: 1, gp: 3, heat: "mild" },
    { tier: "Moderate", level: 3, gp: 12, heat: "severe" },
    { tier: "Greater", level: 7, gp: 70, heat: "extreme" },
    { tier: "Major", level: 15, gp: 1300, heat: "incredible" },
  ].map((t) => {
    const gains = `You are protected from ${t.heat} heat and anything milder: it doesn't damage you, and it doesn't make you fatigued sooner than normal temperatures would.`;
    return {
      name: `Flavored Ice Pops (${t.tier})`, slug: `flavored-ice-pops-${t.tier.toLowerCase()}`, img: "icons/consumables/food/candy-taffy-blue-white.webp", kind: "processed", level: t.level, gp: t.gp,
      activate: "10 minutes (manipulate)",
      flavor: "A bundle of fruit-flavored ice pops, frozen hard around little sticks with alchemical salts so they never quite melt. Each one is sweet and bright, and the cold from it lingers long after the last bite.",
      benefit: `For 8 hours, you are protected from ${t.heat} heat and anything milder: it doesn't damage you, and it doesn't make you fatigued sooner than normal temperatures would.`,
      gains,
      duration: { unit: "hours", value: 8 },
      note: "<hr /><p><strong>Module</strong> Environmental heat isn't automated, so the effect only records the protection.</p>",
      rules: [],
    };
  });
  // Silence Tea, in four tiers: a processed Brew. Sonic resistance and a bonus to saves against auditory and linguistic effects, then the cook-style drawback of silence. The tiers share one aftermath effect, whose counter is the number of drinks.
  const silenceId = makeId("effect:Silence Tea Aftermath");
  const silenceTea = [
    { tier: "Lesser", level: 1, gp: 3, bonus: 1, resist: 3 },
    { tier: "Moderate", level: 3, gp: 12, bonus: 1, resist: 5 },
    { tier: "Greater", level: 7, gp: 70, bonus: 2, resist: 8 },
    { tier: "Major", level: 15, gp: 1300, bonus: 3, resist: 15 },
  ].map((t) => {
    const rules =
      `For 10 minutes, you have resistance ${t.resist} to sonic damage and a +${t.bonus} item bonus to saving throws against auditory and linguistic effects. When this ends, you are silenced for 10 minutes: you can't use language to communicate, and you can't use abilities or effects with the linguistic trait.</p>` +
      "<p><strong>Keep Drinking</strong> If you drink this tea again while the benefit lasts or while you're silenced by it, the silence ends and the benefit starts over. " +
      "When the new benefit ends, the silence lasts 20 minutes after two drinks, or 30 minutes after three or more.";
    return {
      name: `Silence Tea (${t.tier})`, slug: `silence-tea-${t.tier.toLowerCase()}`, img: "icons/consumables/drinks/tea-jug-glowing-brown-pink.webp", kind: "brew", extraTraits: ["processed"], level: t.level, gp: t.gp,
      activate: '<span class="action-glyph">1</span> (manipulate)',
      flavor: "A pale, bitter tea of numbing herbs and alchemical clay, brewed until the steam itself stops hissing. The first sip hushes the world, and the last takes your voice along with it.",
      benefit: rules,
      gains: `${rules}</p><p><strong>When the benefit ends</strong> Add @UUID[${uuidOf(silenceId)}]{Effect: Silence Tea Aftermath}, set its counter to the number of drinks, and set its duration to 10 minutes times that number.`,
      duration: { unit: "minutes", value: 10 },
      note: "<hr /><p><strong>Module</strong> The effect gives the resistance and the bonus. When it ends, add the aftermath effect it links to.</p>",
      rules: [
        { key: "Resistance", type: "sonic", value: t.resist },
        { key: "FlatModifier", predicate: [{ or: ["item:trait:auditory", "item:trait:linguistic"] }], selector: "saving-throw", type: "item", value: t.bonus },
      ],
    };
  });
  items.push({
    _id: silenceId,
    img: "icons/consumables/drinks/tea-jug-glowing-brown-pink.webp",
    name: "Effect: Silence Tea Aftermath",
    type: "effect",
    system: {
      slug: "effect-silence-tea-aftermath",
      badge: { type: "counter", value: 1, max: 3 },
      description: { value: "<p>The drawback of Silence Tea. You can't use language to communicate, and you can't use abilities or effects with the linguistic trait. The counter is the number of drinks; the effect lasts 10 minutes times that number.</p>" },
      duration: { expiry: "turn-start", sustained: false, unit: "minutes", value: 10 },
      level: { value: 1 },
      publication,
      rules: [],
      start: { initiative: null, value: 0 },
      tokenIcon: { show: true },
      traits: { rarity: "common", value: [] },
    },
  });
  // Black Bile Rum, in four tiers: a processed Brew. Void resistance and a bonus against death effects, then drained for an hour. The condition is granted in memory by the shared aftermath effect, so nothing else can reduce it while that effect lasts.
  const bileId = makeId("effect:Black Bile Rum Drained");
  const bileRum = [
    { tier: "Lesser", level: 1, gp: 3, bonus: 1, resist: 3 },
    { tier: "Moderate", level: 3, gp: 12, bonus: 2, resist: 5 },
    { tier: "Greater", level: 7, gp: 70, bonus: 2, resist: 8 },
    { tier: "Major", level: 15, gp: 1300, bonus: 3, resist: 15 },
  ].map((t) => {
    const rules =
      `For 10 minutes, you have resistance ${t.resist} to void damage and a +${t.bonus} item bonus to saving throws against death effects. When this ends, you become drained 1 for 1 hour. Nothing can reduce or remove this condition until the hour is over, including resting.</p>` +
      "<p><strong>Keep Drinking</strong> If you drink this rum again while the benefit lasts or while you're drained by it, the condition ends and the benefit starts over. " +
      "When the new benefit ends, you become drained 2 after two drinks, or drained 3 after three or more, for 1 hour.";
    return {
      name: `Black Bile Rum (${t.tier})`, slug: `black-bile-rum-${t.tier.toLowerCase()}`, img: "icons/consumables/drinks/alcohol-jar-spirits-gray.webp", kind: "brew", extraTraits: ["processed"], level: t.level, gp: t.gp,
      activate: '<span class="action-glyph">1</span> (manipulate)',
      flavor: "A heavy, oily rum the color of old ink, aged in sealed casks with alchemical reagents until it tastes of iron and ash. It deadens the terror of the grave, and takes a measure of your life in payment.",
      benefit: rules,
      gains: `${rules}</p><p><strong>When the benefit ends</strong> Add @UUID[${uuidOf(bileId)}]{Effect: Black Bile Rum Drained} and set its counter to the number of drinks.`,
      duration: { unit: "minutes", value: 10 },
      note: "<hr /><p><strong>Module</strong> The effect gives the resistance and the bonus. When it ends, add the drained effect it links to.</p>",
      rules: [
        { key: "Resistance", type: "void", value: t.resist },
        { key: "FlatModifier", predicate: ["item:trait:death"], selector: "saving-throw", type: "item", value: t.bonus },
      ],
    };
  });
  items.push({
    _id: bileId,
    img: "icons/consumables/drinks/alcohol-jar-spirits-gray.webp",
    name: "Effect: Black Bile Rum Drained",
    type: "effect",
    system: {
      slug: "effect-black-bile-rum-drained",
      badge: { type: "counter", value: 1, max: 3 },
      description: { value: "<p>The drawback of Black Bile Rum. The counter is the value of your drained condition. Nothing can reduce or remove it until this effect ends after 1 hour, including resting. Drinking the rum again ends it.</p>" },
      duration: { expiry: "turn-start", sustained: false, unit: "hours", value: 1 },
      level: { value: 1 },
      publication,
      rules: [
        { key: "GrantItem", uuid: "Compendium.pf2e.conditionitems.Item.4D2KBtexWXa6oUMR", inMemoryOnly: true, alterations: [{ mode: "override", property: "badge-value", value: "@item.badge.value" }] },
      ],
      start: { initiative: null, value: 0 },
      tokenIcon: { show: true },
      traits: { rarity: "common", value: [] },
    },
  });
  // Clarifying Tea Leaves, in four tiers: a Snack that counteracts a mental effect at the start of every round, at the price of being slowed. The counteract rank and modifier follow the published Bottled Catharsis elixir at comparable levels.
  const teaLeaves = [
    { tier: "Lesser", level: 1, gp: 3, rank: "1st", mod: 5 },
    { tier: "Moderate", level: 3, gp: 12, rank: "2nd", mod: 7 },
    { tier: "Greater", level: 7, gp: 70, rank: "4th", mod: 12 },
    { tier: "Major", level: 15, gp: 1300, rank: "8th", mod: 24 },
  ].map((t) => {
    const counteract = `At the start of each round, the leaves attempt to counteract one effect on you with the mental trait, which you choose, at ${t.rank} rank with a counteract modifier of [[/r 1d20+${t.mod} #Counteract]]{+${t.mod}}.`;
    return {
      name: `Clarifying Tea Leaves (${t.tier})`, slug: `clarifying-tea-leaves-${t.tier.toLowerCase()}`, img: "icons/consumables/plants/dried-herbs-leaves-brown.webp", kind: "snack", extraTraits: ["brew"], level: t.level, gp: t.gp,
      activate: '<span class="action-glyph">1</span> (manipulate)',
      flavor: "A pinch of dried, bitter tea leaves, black with alchemical resin, to be chewed rather than steeped. The sharp taste cuts through any fog in the head, and leaves the world moving a half-beat slower.",
      benefit: `For 1 minute, you are slowed 1. ${counteract}`,
      gains: `You are slowed 1. ${counteract}`,
      duration: { unit: "minutes", value: 1 },
      note: "<hr /><p><strong>Module</strong> The effect gives the slowed condition. The counteract roll button is in the effect; pick the effect to counteract and compare the result yourself.</p>",
      rules: [
        { key: "GrantItem", uuid: "Compendium.pf2e.conditionitems.Item.xYTAsEpcJE1Ccni3", inMemoryOnly: true, alterations: [{ mode: "override", property: "badge-value", value: 1 }] },
      ],
    };
  });
  // Lightfoot Popcorn, in four tiers: a Snack that adds to Acrobatics and to jumping, on the Boots of Bounding's pattern (extra distance when you Leap). Jump distances aren't automated.
  const popcorn = [
    { tier: "Lesser", level: 1, gp: 3, bonus: 1, far: 5, high: 3 },
    { tier: "Moderate", level: 3, gp: 12, bonus: 1, far: 10, high: 5 },
    { tier: "Greater", level: 7, gp: 70, bonus: 2, far: 15, high: 8 },
    { tier: "Major", level: 15, gp: 1300, bonus: 3, far: 20, high: 10 },
  ].map((t) => {
    const jump = `When you Leap, High Jump or Long Jump, you can move ${t.far} feet further if jumping horizontally or ${t.high} feet higher if jumping vertically, and a Long Jump can exceed your Speed by up to ${t.far} feet.`;
    return {
      name: `Lightfoot Popcorn (${t.tier})`, slug: `lightfoot-popcorn-${t.tier.toLowerCase()}`, img: "icons/consumables/vegetable/corn-cob-green-yellow.webp", kind: "snack", level: t.level, gp: t.gp,
      activate: '<span class="action-glyph">1</span> (manipulate)',
      flavor: "A bag of popcorn tossed in alchemical oil and salt, light as thistledown and hot from the pan. Every kernel seems to pop in your legs, and the ground feels farther away than it ought to.",
      benefit: `For 10 minutes, you gain a +${t.bonus} item bonus to Acrobatics checks. ${jump}`,
      gains: `You gain a +${t.bonus} item bonus to Acrobatics checks. ${jump}`,
      duration: { unit: "minutes", value: 10 },
      note: "<hr /><p><strong>Module</strong> The effect gives the Acrobatics bonus. The extra jumping distance isn't automated.</p>",
      rules: [{ key: "FlatModifier", selector: "acrobatics", type: "item", value: t.bonus }],
    };
  });
  // Bristle Boar Steak, in four tiers: a processed meal that adds damage to melee Strikes, with the barbarian's drawback of no concentrate actions. The status bonus follows the
  // Crimson Godsblood Serum's (+2, +3, +4), a little earlier. The drawback isn't automated.
  const boarSteak = [
    { tier: "Lesser", level: 1, gp: 3, bonus: 1 },
    { tier: "Moderate", level: 3, gp: 12, bonus: 2 },
    { tier: "Greater", level: 7, gp: 70, bonus: 3 },
    { tier: "Major", level: 15, gp: 1300, bonus: 4 },
  ].map((t) => {
    const text = `you gain a +${t.bonus} status bonus to damage rolls with melee Strikes. While it lasts, you can't use actions that have the concentrate trait.`;
    return {
      name: `Bristle Boar Steak (${t.tier})`, slug: `bristle-boar-steak-${t.tier.toLowerCase()}`, img: "icons/consumables/food/steak-cooked-grilled-brown.webp", kind: "processed", level: t.level, gp: t.gp,
      activate: '<span class="action-glyph">1</span> (manipulate)',
      flavor: "A thick steak from a boar with a spiked, bristling hide, charred hard and eaten with a hunter's appetite. It sets the blood roaring, and leaves no room in your head for anything but the fight.",
      benefit: `For 10 minutes, ${text}`,
      gains: `You gain a +${t.bonus} status bonus to damage rolls with melee Strikes. You can't use actions that have the concentrate trait.`,
      duration: { unit: "minutes", value: 10 },
      note: "<hr /><p><strong>Module</strong> The effect gives the damage bonus. The ban on concentrate actions isn't automated.</p>",
      rules: [{ key: "FlatModifier", predicate: ["item:melee"], selector: "damage", type: "status", value: t.bonus }],
    };
  });
  // Seasword Sashimi, in four tiers: a processed food that gives a swim Speed and lets you hold your breath longer, for an hour. The swim Speed is a BaseSpeed rule (as PF2e's Potion of
  // Swimming does); holding your breath (5 + Constitution modifier rounds in the rules) isn't automated, so the effect only records the multiplier.
  const seaswordSashimi = [
    { tier: "Lesser", level: 1, gp: 3, swim: "a swim Speed of 10 feet", value: 10, breath: 2 },
    { tier: "Moderate", level: 3, gp: 12, swim: "a swim Speed of 15 feet", value: 15, breath: 3 },
    { tier: "Greater", level: 7, gp: 70, swim: "a swim Speed equal to your land Speed", value: "@actor.system.movement.speeds.land.value", breath: 4 },
    { tier: "Major", level: 15, gp: 1300, swim: "a swim Speed 10 feet greater than your land Speed", value: "@actor.system.movement.speeds.land.value + 10", breath: 5 },
  ].map((t) => {
    const gains = `You have ${t.swim}, and the number of rounds you can hold your breath is multiplied by ${t.breath}.`;
    return {
      name: `Seasword Sashimi (${t.tier})`, slug: `seasword-sashimi-${t.tier.toLowerCase()}`, img: "icons/consumables/food/fish-fillet-steak-brown.webp", kind: "processed", level: t.level, gp: t.gp,
      activate: "10 minutes (manipulate)",
      flavor: "Paper-thin slices of seasword, a long-billed fish that hunts at speed in the open sea, cut raw and laid out with alchemical brine and a smear of green paste. It tastes of cold water, and leaves your lungs feeling much larger than they were.",
      benefit: `For 1 hour, you have ${t.swim}, and the number of rounds you can hold your breath is multiplied by ${t.breath}.`,
      gains,
      duration: { unit: "hours", value: 1 },
      note: "<hr /><p><strong>Module</strong> The effect gives the swim Speed. How long you can hold your breath isn't automated.</p>",
      rules: [{ key: "BaseSpeed", selector: "swim", value: t.value }],
    };
  });
  // Shellfish Gumbo, in four tiers: a processed food that hardens you like a shell, for an hour: a status bonus to AC (status, so it stacks with armor's item bonus, which an item bonus would not)
  // and resistance to bludgeoning damage (bashing), a Resistance rule. The AC bonus is the same kind as the other foods' bonuses, held to +2 at the top because it lasts an hour and comes with the resistance.
  const shellfishGumbo = [
    { tier: "Lesser", level: 1, gp: 3, ac: 1, resist: 2 },
    { tier: "Moderate", level: 3, gp: 12, ac: 1, resist: 4 },
    { tier: "Greater", level: 7, gp: 70, ac: 2, resist: 6 },
    { tier: "Major", level: 15, gp: 1300, ac: 2, resist: 10 },
  ].map((t) => {
    const gains = `You gain a +${t.ac} status bonus to AC and resistance ${t.resist} to bludgeoning damage.`;
    return {
      name: `Shellfish Gumbo (${t.tier})`, slug: `shellfish-gumbo-${t.tier.toLowerCase()}`, img: "icons/consumables/food/bowl-stew-tofu-potato-red.webp", kind: "processed", level: t.level, gp: t.gp,
      activate: "10 minutes (manipulate)",
      flavor: "A dark, peppery gumbo thick with crab, clam and shrimp, simmered with ground alchemical shell. Your skin tightens as you eat it, and blows seem to land on something harder than you.",
      benefit: `For 1 hour, you gain a +${t.ac} status bonus to AC and resistance ${t.resist} to bludgeoning damage.`,
      gains,
      duration: { unit: "hours", value: 1 },
      note: "<hr /><p><strong>Module</strong> The effect gives the AC bonus and the resistance.</p>",
      rules: [
        { key: "FlatModifier", selector: "ac", type: "status", value: t.ac },
        { key: "Resistance", type: "bludgeoning", value: t.resist },
      ],
    };
  });
  // Forager's Salad, in four tiers: a processed food that gives a status bonus to damage rolls with ranged Strikes for an hour. It's the ranged counterpart of the Bristle Boar Steak's melee bonus, but
  // lasts longer and has no drawback, so the bonus is a step lower: +1, +1, +2, +3.
  const foragersSalad = [
    { tier: "Lesser", level: 1, gp: 3, bonus: 1 },
    { tier: "Moderate", level: 3, gp: 12, bonus: 1 },
    { tier: "Greater", level: 7, gp: 70, bonus: 2 },
    { tier: "Major", level: 15, gp: 1300, bonus: 3 },
  ].map((t) => {
    const gains = `You gain a +${t.bonus} status bonus to damage rolls with ranged Strikes.`;
    return {
      name: `Forager's Salad (${t.tier})`, slug: `foragers-salad-${t.tier.toLowerCase()}`, img: "icons/consumables/food/bowl-salad-green.webp", kind: "processed", level: t.level, gp: t.gp,
      activate: "10 minutes (manipulate)",
      flavor: "A bowl of bitter wild greens, pine nuts and tart berries, picked fresh along the trail and dressed with alchemical vinegar. Your eyes sharpen as you eat it, and your hands settle on the string.",
      benefit: `For 1 hour, you gain a +${t.bonus} status bonus to damage rolls with ranged Strikes.`,
      gains,
      duration: { unit: "hours", value: 1 },
      note: "<hr /><p><strong>Module</strong> The effect gives the damage bonus.</p>",
      rules: [{ key: "FlatModifier", predicate: ["item:ranged"], selector: "damage", type: "status", value: t.bonus }],
    };
  });
  // Fruit Turnovers, in four tiers: a processed food that gives a status bonus to the Hit Points you restore with healing you perform, for an hour. The bonus follows PF2e's Staff of Healing (+1, +2, +3, +4 to the
  // Heal spell), but covers all your healing and is a status bonus from a consumable, at the item levels of the other processed foods. The rule is a FlatModifier on the healing roll selectors (spell-healing for a spell,
  // inline-healing for a healing button, and healing as the Staff of Healing uses), with one slug so a roll that matches more than one of them counts the bonus once. PF2e may not apply a healer's modifiers to the healing
  // of Treat Wounds and Battle Medicine, so the text says to add it by hand there.
  const fruitTurnovers = [
    { tier: "Lesser", level: 1, gp: 3, bonus: 1 },
    { tier: "Moderate", level: 3, gp: 12, bonus: 2 },
    { tier: "Greater", level: 7, gp: 70, bonus: 3 },
    { tier: "Major", level: 15, gp: 1300, bonus: 4 },
  ].map((t) => {
    const gains = `You gain a +${t.bonus} status bonus to the Hit Points you restore with healing you perform.`;
    return {
      name: `Fruit Turnovers (${t.tier})`, slug: `fruit-turnovers-${t.tier.toLowerCase()}`, img: "icons/consumables/food/berries-ration-round-red.webp", kind: "processed", level: t.level, gp: t.gp,
      activate: "10 minutes (manipulate)",
      flavor: "Warm, spiced fruit folded into a flaky pastry crust and baked golden. It is comfort in a pocket, and the care that went into it carries over into whatever you mend afterward.",
      benefit: `For 1 hour, you gain a +${t.bonus} status bonus to the Hit Points you restore with healing you perform, such as a healing spell. Each creature you heal gets the bonus once per healing effect.`,
      gains,
      duration: { unit: "hours", value: 1 },
      note: "<hr /><p><strong>Module</strong> The effect adds the bonus to healing spells and to healing rolled from a button. PF2e may not apply it to the healing of Treat Wounds and Battle Medicine; if the bonus doesn't show there, add it by hand.</p>",
      rules: [{ key: "FlatModifier", selector: ["healing", "spell-healing", "inline-healing"], slug: "fruit-turnovers", label: "Fruit Turnovers", type: "status", value: t.bonus }],
    };
  });
  // Juice Refresher, in four tiers: a processed food that gives a status bonus to the damage of your spell attacks for an hour. It's the spellcaster's counterpart of the Forager's Salad's ranged damage bonus and follows the
  // same numbers (+1, +1, +2, +3). The rule is a FlatModifier on spell damage for spells with the attack trait, which are the spells that make a spell attack roll.
  const juiceRefresher = [
    { tier: "Lesser", level: 1, gp: 3, bonus: 1 },
    { tier: "Moderate", level: 3, gp: 12, bonus: 1 },
    { tier: "Greater", level: 7, gp: 70, bonus: 2 },
    { tier: "Major", level: 15, gp: 1300, bonus: 3 },
  ].map((t) => {
    const gains = `You gain a +${t.bonus} status bonus to damage rolls for spell attacks.`;
    return {
      name: `Juice Refresher (${t.tier})`, slug: `juice-refresher-${t.tier.toLowerCase()}`, img: "icons/consumables/drinks/coconut-fruit-milk.webp", kind: "processed", extraTraits: ["brew"], level: t.level, gp: t.gp,
      activate: "10 minutes (manipulate)",
      flavor: "Pineapple, mango, passion fruit and a squeeze of lime, pressed together and chilled until the pitcher sweats. Every sip is bright and sharp, and the magic you cast afterward comes out the same way.",
      benefit: `For 1 hour, you gain a +${t.bonus} status bonus to damage rolls for spells that require a spell attack roll.`,
      gains,
      duration: { unit: "hours", value: 1 },
      note: "<hr /><p><strong>Module</strong> The effect adds the bonus to the damage of spells with the attack trait, which are the spells that require a spell attack roll.</p>",
      rules: [{ key: "FlatModifier", predicate: ["item:trait:attack"], selector: "spell-damage", slug: "juice-refresher", label: "Juice Refresher", type: "status", value: t.bonus }],
    };
  });
  // Adventurer's Feast, the first Meal (user, 2026-12-07): composed from a Bristle Boar Steak, a Forager's Salad, a Fruit Turnovers and a Juice Refresher of the same tier, it gives the bonuses of all four to damage and
  // healing for 24 hours or until a full rest. The bonuses are the ingredients' own, tier for tier, but the Steak's ban on concentrate actions is left out: that drawback fits ten minutes of rage, not a
  // day of casting. The Meal trait is on the item and its effect, and a character can be under only one meal effect at a time (not automated). Full Course Meal is a rules-only feature, so the item is crafted from its formula
  // at the price of its ingredients (four foods, making four servings, my placeholder for the diners).
  const feast = [
    { tier: "Lesser", level: 1, gp: 12, melee: 1, ranged: 1, heal: 1, spell: 1 },
    { tier: "Moderate", level: 3, gp: 48, melee: 2, ranged: 1, heal: 2, spell: 1 },
    { tier: "Greater", level: 7, gp: 280, melee: 3, ranged: 2, heal: 3, spell: 2 },
    { tier: "Major", level: 15, gp: 5200, melee: 4, ranged: 3, heal: 4, spell: 3 },
  ].map((t) => {
    const link = (family) => `@UUID[${uuidOf(makeId(`item:${family} (${t.tier})`))}]{${family} (${t.tier})}`;
    const gains = `You gain a +${t.melee} status bonus to damage rolls with melee Strikes, a +${t.ranged} status bonus to damage rolls with ranged Strikes, a +${t.spell} status bonus to damage rolls for spell attacks, and a +${t.heal} status bonus to the Hit Points you restore with healing you perform.`;
    return {
      name: `Adventurer's Feast (${t.tier})`, slug: `adventurers-feast-${t.tier.toLowerCase()}`, img: "icons/consumables/food/plate-chicken-grilled-mushroom-brown.webp", kind: null, extraTraits: ["meal"], effectTraits: ["meal"], level: t.level, gp: t.gp, per: 4,
      activate: "10 minutes (manipulate)",
      flavor: "A hearty spread with something for every kind of fighter: a roast boar steak, a bright trail salad, warm fruit turnovers and a pitcher of tropical juice, all laid on the same table. Everyone leaves it feeling ready for anything.",
      benefit:
        `<strong>Recipe</strong> ${link("Bristle Boar Steak")}, ${link("Forager's Salad")}, ${link("Fruit Turnovers")} and ${link("Juice Refresher")}, one of each, make four servings, or eight when a master Culinarian composes them with Full Course Meal, at the same cost.</p>` +
        `<p>For 24 hours, or until you finish a full rest, whichever comes first, ${gains.charAt(0).toLowerCase() + gains.slice(1)} You don't take the Bristle Boar Steak's penalty against concentrate actions. A character can be under the effect of only one meal at a time, so eating another meal ends this one.`,
      gains,
      duration: { unit: "hours", value: 24 },
      note: "<hr /><p><strong>Module</strong> The effect gives the bonuses. It doesn't end an earlier meal's effect: do that yourself, since a character can have only one. Full Course Meal only sets the rules, so the feast is crafted from its formula at the price of its ingredients.</p>",
      rules: [
        { key: "FlatModifier", predicate: ["item:melee"], selector: "damage", slug: "adventurers-feast-melee", label: "Adventurer's Feast", type: "status", value: t.melee },
        { key: "FlatModifier", predicate: ["item:ranged"], selector: "damage", slug: "adventurers-feast-ranged", label: "Adventurer's Feast", type: "status", value: t.ranged },
        { key: "FlatModifier", predicate: ["item:trait:attack"], selector: "spell-damage", slug: "adventurers-feast-spell", label: "Adventurer's Feast", type: "status", value: t.spell },
        { key: "FlatModifier", selector: ["healing", "spell-healing", "inline-healing"], slug: "adventurers-feast-healing", label: "Adventurer's Feast", type: "status", value: t.heal },
      ],
    };
  });
  // Lunar Wine, in four tiers: a processed Brew. For an hour you have low-light vision (a Sense rule, as PF2e's Dragonfly Potion does) and concealed creatures are easier to target; when that ends you
  // must save every round or fall asleep, for a minute per drink. The concealment and the sleep aren't automated: a shared aftermath effect (a counter of the drinks) records the drawback.
  const lunarId = makeId("effect:Lunar Wine Aftermath");
  const lunarWine = [
    { tier: "Lesser", level: 1, gp: 3, dc: 15, conceal: "DC 4 instead of DC 5" },
    { tier: "Moderate", level: 3, gp: 12, dc: 18, conceal: "DC 3 instead of DC 5" },
    { tier: "Greater", level: 7, gp: 70, dc: 23, conceal: "DC 2 instead of DC 5" },
    { tier: "Major", level: 15, gp: 1300, dc: 34, conceal: "no flat check at all" },
  ].map((t) => {
    const rules =
      `For 1 hour, you have low-light vision, and the flat check to target a creature that's concealed from you is ${t.conceal}. When this ends, for 1 minute you must attempt a DC ${t.dc} Fortitude save at the start of each of your turns. On a failure, you fall asleep: you're unconscious, and you stay asleep until the minute ends, unless you take damage or another creature spends an Interact action to shake you awake.</p>` +
      "<p><strong>Keep Drinking</strong> If you drink this wine again while the benefit lasts or while you're under its drawback, the drawback ends and the benefit starts over. " +
      "When the new benefit ends, the drawback lasts 2 minutes after two drinks, or 3 minutes after three or more, and the DC is 2 higher after two drinks, or 4 higher after three or more.";
    return {
      name: `Lunar Wine (${t.tier})`, slug: `lunar-wine-${t.tier.toLowerCase()}`, img: "icons/consumables/drinks/wine-amphora-clay-blue.webp", kind: "brew", extraTraits: ["processed"], level: t.level, gp: t.gp,
      activate: '<span class="action-glyph">1</span> (manipulate)',
      flavor: "A pale, silvery wine pressed from grapes ripened under the moon, with alchemical silver dissolved in it. The dark turns clear and bright as you drink, and the sleep it holds back is waiting for you at the bottom of the glass.",
      benefit: rules,
      gains: `${rules}</p><p><strong>When the benefit ends</strong> Add @UUID[${uuidOf(lunarId)}]{Effect: Lunar Wine Aftermath}, set its counter to the number of drinks, and set its duration to 1 minute times that number. The save is DC ${t.dc}, plus 2 for each drink after the first.`,
      duration: { unit: "hours", value: 1 },
      note: "<hr /><p><strong>Module</strong> The effect gives low-light vision. The concealment change and the sleep aren't automated: when it ends, add the aftermath effect it links to, and call for the saves.</p>",
      rules: [{ key: "Sense", selector: "low-light-vision" }],
    };
  });
  items.push({
    _id: lunarId,
    img: "icons/consumables/drinks/wine-amphora-clay-blue.webp",
    name: "Effect: Lunar Wine Aftermath",
    type: "effect",
    system: {
      slug: "effect-lunar-wine-aftermath",
      badge: { type: "counter", value: 1, max: 3 },
      description: { value: "<p>The drawback of Lunar Wine. At the start of each of your turns, attempt a Fortitude save. The DC is 15, 18, 23 or 34 for a Lesser, Moderate, Greater or Major wine, plus 2 for each drink after the first (the counter is the number of drinks). On a failure, you fall asleep: you're unconscious until this effect ends, unless you take damage or another creature spends an Interact action to shake you awake. The effect lasts 1 minute times the counter.</p>" },
      duration: { expiry: "turn-start", sustained: false, unit: "minutes", value: 1 },
      level: { value: 1 },
      publication,
      rules: [],
      start: { initiative: null, value: 0 },
      tokenIcon: { show: true },
      traits: { rarity: "common", value: [] },
    },
  });
  // Spirit Tea, in four tiers: a Snack and a Brew. For 1 minute you are concealed (Lesser), or invisible (the others), and at the top tier incorporeal for a round; when that ends you take persistent
  // spirit damage and a penalty to saves for 10 minutes. The concealed or invisible condition is granted in memory by the effect; the incorporeal round and the hostile-action rule aren't automated.
  // A shared aftermath effect (a counter of the drinks) gives the save penalty, as the number of drinks.
  const spiritId = makeId("effect:Spirit Tea Aftermath");
  const CONCEALED = "Compendium.pf2e.conditionitems.Item.DmAIPqOBomZ7H95W";
  const INVISIBLE = "Compendium.pf2e.conditionitems.Item.zJxUflt9np0q4yML";
  const spiritTea = [
    { tier: "Lesser", level: 1, gp: 3, dice: 1, die: "d4", condition: CONCEALED, text: "you're concealed from all creatures" },
    { tier: "Moderate", level: 3, gp: 12, dice: 1, die: "d6", condition: INVISIBLE, text: "you're invisible, but using a hostile action ends the effect" },
    { tier: "Greater", level: 7, gp: 70, dice: 2, die: "d6", condition: INVISIBLE, text: "you're invisible, and using a hostile action doesn't end it" },
    { tier: "Major", level: 15, gp: 1300, dice: 3, die: "d6", condition: INVISIBLE, text: "you're invisible, and using a hostile action doesn't end it. You're also incorporeal until the end of your next turn: you can move through solid objects, but you can't end your movement in one, and if you're inside a solid object when this ends, you're pushed to the nearest open space and take 1d6 force damage for every 5 feet you move" },
  ].map((t) => {
    const spirit = (drinks) => `${t.dice * drinks}${t.die}`;
    const rules =
      `For 1 minute, ${t.text}. When this ends, for 10 minutes you take a -1 status penalty to all saving throws, and you take ${spirit(1)} persistent spirit damage.</p>` +
      "<p><strong>Keep Drinking</strong> If you drink this tea again while the benefit lasts or while you're under its drawback, the persistent damage stops, the penalty ends, and the benefit starts over for another minute. " +
      `When the new benefit ends, the penalty is -2 and the persistent damage is ${spirit(2)} after two drinks, or the penalty is -3 and the damage is ${spirit(3)} after three or more.`;
    const buttons = [1, 2, 3].map((n) => `@Damage[${spirit(n)}[persistent,spirit]]{${n} drink${n > 1 ? "s" : ""}}`).join(" ");
    return {
      name: `Spirit Tea (${t.tier})`, slug: `spirit-tea-${t.tier.toLowerCase()}`, img: "icons/consumables/drinks/tea-jug-gourd-brown.webp", kind: "snack", extraTraits: ["brew"], level: t.level, gp: t.gp,
      activate: '<span class="action-glyph">1</span> (manipulate)',
      flavor: "A faintly glowing tea of grave-moss and pale petals, steeped in water drawn at midnight. It leaves you thin and cold as a rumor, and takes something from you in return.",
      benefit: rules,
      gains: `${rules}</p><p><strong>When the benefit ends</strong> Add @UUID[${uuidOf(spiritId)}]{Effect: Spirit Tea Aftermath}, set its counter to the number of drinks, and apply the persistent spirit damage: ${buttons}`,
      duration: { unit: "minutes", value: 1 },
      note: "<hr /><p><strong>Module</strong> The effect grants the concealed or invisible condition. The incorporeal round and the hostile action rule aren't automated. When it ends, add the aftermath effect it links to, and use the button on it that matches the number of drinks to apply the persistent damage.</p>",
      rules: [{ key: "GrantItem", uuid: t.condition, inMemoryOnly: true }],
    };
  });
  items.push({
    _id: spiritId,
    img: "icons/consumables/drinks/tea-jug-gourd-brown.webp",
    name: "Effect: Spirit Tea Aftermath",
    type: "effect",
    system: {
      slug: "effect-spirit-tea-aftermath",
      badge: { type: "counter", value: 1, max: 3 },
      description: { value: "<p>The drawback of Spirit Tea. You take a status penalty to all saving throws equal to the counter, which is the number of drinks. The persistent spirit damage is applied separately.</p>" },
      duration: { expiry: "turn-start", sustained: false, unit: "minutes", value: 10 },
      level: { value: 1 },
      publication,
      rules: [{ key: "FlatModifier", selector: "saving-throw", type: "status", value: "-@item.badge.value" }],
      start: { initiative: null, value: 0 },
      tokenIcon: { show: true },
      traits: { rarity: "common", value: [] },
    },
  });
  // Bog Beans, in four tiers: a Snack that makes you reek for a minute, a 5-foot olfactory aura. At the end of each of your turns every other creature in it (allies too) makes a Fortitude save or is
  // sickened. scripts/bog-beans.js does the saves and the condition; the effect has no rules of its own, it is what the script looks for.
  const bogBeans = [
    { tier: "Lesser", level: 1, gp: 3, dc: 15, failure: 1, critical: 2 },
    { tier: "Moderate", level: 3, gp: 12, dc: 18, failure: 1, critical: 2 },
    { tier: "Greater", level: 7, gp: 70, dc: 23, failure: 2, critical: 3 },
    { tier: "Major", level: 15, gp: 1300, dc: 34, failure: 2, critical: 3 },
  ].map((t) => {
    const text =
      `you give off a 5-foot aura (olfactory) of choking, rotten stench. At the end of each of your turns, each other creature in the aura, your allies included, must attempt a DC ${t.dc} Fortitude save. ` +
      `Failure: it's sickened ${t.failure}. Critical failure: it's sickened ${t.critical}. A creature that succeeds is immune to the stench for 1 minute. A creature that can't smell is unaffected.`;
    return {
      name: `Bog Beans (${t.tier})`, slug: `bog-beans-${t.tier.toLowerCase()}`, img: "icons/consumables/vegetable/lima-beans-pod-brown.webp", kind: "snack", level: t.level, gp: t.gp,
      activate: '<span class="action-glyph">1</span> (manipulate)',
      flavor: "A handful of pale, swollen beans pulled from the black mud of a bog and cooked until they split, still thick with marsh rot. They sit heavily in your gut, and what comes out of you afterward is a weapon.",
      benefit: `For 1 minute, ${text}`,
      gains: text[0].toUpperCase() + text.slice(1),
      duration: { unit: "minutes", value: 1 },
      note: "<hr /><p><strong>Module</strong> At the end of the turn of a character under this effect, the module rolls the Fortitude save for every other creature within 5 feet, applies sickened, and posts the result in chat (a GM has to be connected; the setting is under CorpseCap's Kitchen). It only does this in an encounter, where there are turns.</p>",
      rules: [],
    };
  });
  // Mystery Jelly, in four tiers: a Snack whose flavor is random (a d6) when it is eaten, each of the six giving a different benefit. A batch is four jellies (the price is for four, and Quick Cooking's Create Food makes four too), shared among up to four creatures, and a creature gains from only one jelly per 10 minutes. Each flavor is an effect of its own (24 in all); scripts/mystery-jelly.js
  // rolls the die when the jelly is eaten and gives the matching effect, and the food lists the six with a roll button for use without the script. The numbers are the same kinds as the other foods: temporary Hit Points, a Speed bonus and item bonuses.
  const jellyTiers = [
    { tier: "Lesser", level: 1, gp: 6, bonus: 1, speed: 5, temp: 5 },
    { tier: "Moderate", level: 3, gp: 24, bonus: 1, speed: 5, temp: 10 },
    { tier: "Greater", level: 7, gp: 140, bonus: 2, speed: 10, temp: 18 },
    { tier: "Major", level: 15, gp: 2600, bonus: 3, speed: 15, temp: 30 },
  ];
  const jellyFlavors = [
    { name: "Cherry", img: "icons/commodities/materials/slime-red.webp", text: (t) => `you gain ${t.temp} temporary Hit Points`, rules: (t) => [{ key: "TempHP", value: t.temp }] },
    { name: "Orange", img: "icons/commodities/materials/slime-thick-orange.webp", text: (t) => `you gain a +${t.speed}-foot status bonus to your Speed`, rules: (t) => [{ key: "FlatModifier", selector: "land-speed", type: "status", value: t.speed }] },
    { name: "Lemon", img: "icons/commodities/materials/slime-yellow.webp", text: (t) => `you gain a +${t.bonus} item bonus to Perception checks`, rules: (t) => [{ key: "FlatModifier", selector: "perception", type: "item", value: t.bonus }] },
    { name: "Lime", img: "icons/commodities/materials/slime-green.webp", text: (t) => `you gain a +${t.bonus} item bonus to Fortitude saves`, rules: (t) => [{ key: "FlatModifier", selector: "fortitude", type: "item", value: t.bonus }] },
    { name: "Blueberry", img: "icons/commodities/materials/slime-blue.webp", text: (t) => `you gain a +${t.bonus} item bonus to Reflex saves`, rules: (t) => [{ key: "FlatModifier", selector: "reflex", type: "item", value: t.bonus }] },
    { name: "Grape", img: "icons/commodities/materials/slime-purple.webp", text: (t) => `you gain a +${t.bonus} item bonus to Will saves`, rules: (t) => [{ key: "FlatModifier", selector: "will", type: "item", value: t.bonus }] },
  ];
  for (const t of jellyTiers) {
    const name = `Mystery Jelly (${t.tier})`;
    const jellyId = makeId(`item:${name}`);
    const effectIds = jellyFlavors.map((fl) => makeId(`effect:${name}:${fl.name}`));
    items.push({
      _id: jellyId,
      img: "icons/consumables/food/preserves-jam-jelly-jar-brown-red.webp",
      name,
      type: "consumable",
      system: {
        slug: `mystery-jelly-${t.tier.toLowerCase()}`,
        baseItem: null,
        bulk: { value: 0.1 },
        category: "other",
        containerId: null,
        damage: null,
        description: {
          value:
            '<p><strong>Activate</strong> <span class="action-glyph">1</span> (manipulate)</p><hr />' +
            `<p><em>${"A wobbling cube of jelly in a color that won't hold still, set with alchemical gelatin. You can never tell what flavor it will be until you bite in, and every one of them does you some good."}</em></p>` +
            "<p>When you Craft this item or create it with Quick Cooking, you make four jellies (the price is for all four, and Quick Cooking spends only one food packet). Each can be eaten by a different creature, so up to four creatures can share a batch. No creature can benefit from Mystery Jellies more than once every 10 minutes: a jelly eaten by a creature already under one does nothing.</p>" +
            "<p>When you eat it, its flavor is random: roll [[/r 1d6 #Mystery Jelly]]{1d6} to see which. For 10 minutes, you gain that flavor's benefit:</p><ol>" +
            jellyFlavors.map((fl, i) => `<li>@UUID[${uuidOf(effectIds[i])}]{${fl.name}}: ${fl.text(t)}.</li>`).join("") + "</ol>" +
            "<hr /><p><strong>Module</strong> Eating the jelly from your inventory rolls the d6 and gives you the matching effect (the Mystery Jelly setting in CorpseCap's Kitchen; with it off, roll the die and add the effect yourself). A creature that is already under a Mystery Jelly's effect gets nothing from another.</p>",
        },
        hardness: 0,
        hp: { max: 0, value: 0 },
        level: { value: t.level },
        material: { grade: null, type: null },
        price: { value: { gp: t.gp }, per: 4 },
        publication,
        quantity: 1,
        rules: [],
        size: "med",
        traits: { otherTags: ["alchemical-food"], rarity: "common", value: ["alchemical", "consumable", "snack", ...foodTags("Mystery Jelly")] },
        usage: { value: "held-in-one-hand" },
        uses: { autoDestroy: true, max: 1, value: 1 },
      },
    });
    jellyFlavors.forEach((fl, i) => items.push({
      _id: effectIds[i],
      img: fl.img,
      name: `Effect: ${name}, ${fl.name}`,
      type: "effect",
      system: {
        slug: `effect-mystery-jelly-${t.tier.toLowerCase()}-${fl.name.toLowerCase()}`,
        description: { value: `<p>Granted by @UUID[${uuidOf(jellyId)}]{${name}}</p><p>${fl.text(t)[0].toUpperCase()}${fl.text(t).slice(1)}.</p>` },
        duration: { expiry: "turn-start", sustained: false, unit: "minutes", value: 10 },
        level: { value: t.level },
        publication,
        rules: fl.rules(t),
        start: { initiative: null, value: 0 },
        tokenIcon: { show: true },
        traits: { rarity: "common", value: ["snack"] },
      },
    }));
  }
  for (const f of [...meatFoods, ...bakerFoods, ...sugarBerries, ...flowerFoods, ...dragonPepper, ...grog, ...societyWine, ...scholarsEggs, ...hearthStew, ...icePops, ...silenceTea, ...bileRum, ...teaLeaves, ...popcorn, ...boarSteak, ...seaswordSashimi, ...shellfishGumbo, ...foragersSalad, ...lunarWine, ...spiritTea, ...bogBeans, ...fruitTurnovers, ...juiceRefresher, ...feast]) {
    const foodId = makeId(`item:${f.idName ?? f.name}`);
    const effectId = makeId(`effect:${f.idName ?? f.name}`);
    items.push({
      _id: foodId,
      img: f.img,
      name: f.name,
      type: "consumable",
      system: {
        slug: f.slug,
        baseItem: null,
        bulk: { value: 0.1 },
        category: "other",
        containerId: null,
        damage: null,
        description: {
          value:
            `<p><strong>Activate</strong> ${f.activate}</p><hr /><p><em>${f.flavor}</em></p><p>${f.benefit}</p>` +
            `<p>@UUID[${uuidOf(effectId)}]{Effect: ${f.name}}</p>${f.note}`,
        },
        hardness: 0,
        hp: { max: 0, value: 0 },
        level: { value: f.level },
        material: { grade: null, type: null },
        price: { value: { gp: f.gp }, ...(f.per ? { per: f.per } : {}) },
        publication,
        quantity: 1,
        rules: [],
        size: "med",
        traits: { otherTags: ["alchemical-food"], rarity: "common", value: ["alchemical", "consumable", ...(f.kind ? [f.kind] : []), ...(f.extraTraits ?? []), ...foodTags(f.name)] },
        usage: { value: "held-in-one-hand" },
        uses: { autoDestroy: true, max: 1, value: 1 },
      },
    });
    items.push({
      _id: effectId,
      img: f.img,
      name: `Effect: ${f.name}`,
      type: "effect",
      system: {
        slug: `effect-${f.slug}`,
        description: { value: `<p>Granted by @UUID[${uuidOf(foodId)}]{${f.name}}</p><p>${f.gains}</p>` },
        duration: { expiry: "turn-start", sustained: false, ...f.duration },
        level: { value: f.level },
        publication,
        rules: f.rules,
        start: { initiative: null, value: 0 },
        tokenIcon: { show: true },
        traits: { rarity: "common", value: [...(f.kind === "snack" ? [f.kind] : []), ...(f.effectTraits ?? [])] },
      },
    });
  }

  // Dream Tea, in four tiers: a processed drink taken before sleep (the Lesser keeps the ids of the original single item). The rest healing is automated as PF2e's Fast Recovery feat does it;
  // the extra drained reduction isn't. The insight is an effect of its own, added on waking, so that a check made during the night doesn't use it up.
  const teaImg = "icons/consumables/drinks/tea-jug-gourd-brown.webp";
  const dreamTea = [
    { tier: "Lesser", level: 1, gp: 3, times: "twice", extra: 1, drained: 0, insight: 1, idName: "Dream Tea", insightName: "Dream Insight" },
    { tier: "Moderate", level: 3, gp: 12, times: "twice", extra: 1, drained: 1, insight: 1 },
    { tier: "Greater", level: 7, gp: 70, times: "three times", extra: 2, drained: 1, insight: 2 },
    { tier: "Major", level: 15, gp: 1300, times: "three times", extra: 2, drained: 2, insight: 3 },
  ];
  for (const t of dreamTea) {
    const teaId = makeId(`item:${t.idName ?? `Dream Tea (${t.tier})`}`);
    const teaEffectId = makeId(`effect:${t.idName ?? `Dream Tea (${t.tier})`}`);
    const insightEffectId = makeId(`effect:${t.insightName ?? `Dream Insight (${t.tier})`}`);
    const name = `Dream Tea (${t.tier})`;
    const rest = `you regain ${t.times} as many Hit Points from resting${t.drained ? `, and you reduce your drained condition by ${t.drained} more than normal` : ""}`;
    const insight = `you gain a +${t.insight} status bonus to the first check you attempt after you wake`;
    const slug = `dream-tea-${t.tier.toLowerCase()}`;
    items.push({
      _id: teaId,
      img: teaImg,
      name,
      type: "consumable",
      system: {
        slug,
        baseItem: null,
        bulk: { value: 0.1 },
        category: "other",
        containerId: null,
        damage: null,
        description: {
          value:
            "<p><strong>Activate</strong> 10 minutes (manipulate)</p><hr />" +
            "<p><em>A pale, fragrant tea of night-blooming leaves and alchemical honey. It is best sipped slowly, just before the lamps go out.</em></p>" +
            `<p>When you next rest for the night, ${rest}. The dream leaves you with an insight: ${insight}.</p>` +
            "<p>Even if the tea is infused, these benefits don't end when its cook next makes daily preparations. The insight is lost if you haven't attempted a check by the end of that day.</p>" +
            `<p>@UUID[${uuidOf(teaEffectId)}]{Effect: ${name}}</p>` +
            `<hr /><p><strong>Module</strong> The effect ${t.extra === 1 ? "doubles" : "triples"} the Hit Points from Rest for the Night. ${t.drained ? `Reduce drained by the extra ${t.drained} yourself, and add` : "Add"} Effect: Dream Insight when the drinker wakes.</p>`,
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
        traits: { otherTags: ["alchemical-food"], rarity: "common", value: ["alchemical", "consumable", "processed", "brew"] },
        usage: { value: "held-in-one-hand" },
        uses: { autoDestroy: true, max: 1, value: 1 },
      },
    });
    const teaEffect = (_id, effectName, effectSlug, description, rules) => ({
      _id,
      img: teaImg,
      name: effectName,
      type: "effect",
      system: {
        slug: effectSlug,
        description: { value: description },
        duration: { expiry: "turn-start", sustained: false, unit: "hours", value: 24 },
        level: { value: t.level },
        publication,
        rules,
        start: { initiative: null, value: 0 },
        tokenIcon: { show: true },
        traits: { rarity: "common", value: [] },
      },
    });
    items.push(
      teaEffect(
        teaEffectId, `Effect: ${name}`, `effect-${slug}`,
        `<p>Granted by @UUID[${uuidOf(teaId)}]{${name}}</p><p>When you next rest for the night, ${rest}.</p><p>When you wake, add @UUID[${uuidOf(insightEffectId)}]{Effect: Dream Insight (${t.tier})}.</p>`,
        [{ key: "ActiveEffectLike", mode: "add", path: "system.attributes.hp.recoveryMultiplier", value: t.extra }],
      ),
      teaEffect(
        insightEffectId, `Effect: Dream Insight (${t.tier})`, `effect-dream-insight-${t.tier.toLowerCase()}`,
        `<p>Granted by @UUID[${uuidOf(teaId)}]{${name}}</p><p>You gain a +${t.insight} status bonus to your next check. This effect is removed once you make it.</p>`,
        [{ key: "FlatModifier", selector: ["attack-roll", "saving-throw", "skill-check", "perception"], type: "status", value: t.insight, removeAfterRoll: true }],
      ),
    );
  }

  // Marrow Bite, the Butcher's healing snack. Its tiers come at the levels where a skill can reach each rank (1, 3, 7 and 15), with healing and prices on the Elixir of Life's curve and
  // without that elixir's bonus against diseases and poisons. Healing is instant, so it has no effect item. (The Lesser tier keeps the id of the original untiered Marrow Bite.)
  const marrowTiers = [
    { name: "Lesser", level: 1, gp: 3, healing: "1d6" },
    { name: "Moderate", level: 3, gp: 12, healing: "2d6+3" },
    { name: "Greater", level: 7, gp: 70, healing: "4d6+9" },
    { name: "Major", level: 15, gp: 1300, healing: "8d6+21" },
  ];
  for (const t of marrowTiers) items.push({
    _id: makeId(t.name === "Lesser" ? "item:Marrow Bite" : `item:Marrow Bite:${t.name}`),
    img: "icons/consumables/meat/roast-bone-red-white.webp",
    name: `Marrow Bite (${t.name})`,
    type: "consumable",
    system: {
      slug: `marrow-bite-${t.name.toLowerCase()}`,
      baseItem: null,
      bulk: { value: 0.1 },
      category: "other",
      containerId: null,
      damage: { formula: t.healing, kind: "healing", type: "untyped" },
      description: {
        value:
          '<p><strong>Activate</strong> <span class="action-glyph">1</span> (manipulate)</p><hr />' +
          "<p><em>Rich marrow, roasted in the bone with alchemical salts and eaten hot from the end of a knife. It settles in the stomach and gets straight to work.</em></p>" +
          `<p>A living creature that eats it regains @Damage[${t.healing.includes("+") ? `(${t.healing})` : t.healing}[healing]] Hit Points.</p>`,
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
      traits: { otherTags: ["alchemical-food"], rarity: "common", value: ["alchemical", "consumable", "healing", "snack", ...foodTags("Marrow Bite")] },
      usage: { value: "held-in-one-hand" },
      uses: { autoDestroy: true, max: 1, value: 1 },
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

  // A formula item for each family of foods, so a cookbook holds the whole family as one entry (Formula: Marrow Bite teaches every tier up to the character's level), as it does for the Ginger Chew
  // and Cinnamon Seers. The tiers are read from the foods built above, so a new tier or family is covered as soon as it exists.
  const made = {
    "Battle Jerky": "a peppery strip of cured meat that spurs you to fight",
    "Black Bile Rum": "a rum that wards off death, for a price",
    "Blood Sausage": "a hearty sausage that guards against bleeding",
    "Bristle Boar Steak": "a bristly boar steak that fills you with fury, but dulls your focus",
    "Clarifying Tea Leaves": "tea leaves that clear the mind of mental effects",
    "Clear-Head Shaved Ice": "shaved ice that clears the head",
    "Dragon Pepper": "a fiery pepper that you can breathe as fire",
    "Dream Tea": "a tea that deepens your rest",
    "Flavored Ice Pops": "ice pops that protect you from the heat",
    "Ghost Bell Flowers": "tart flowers that let you see incorporeal creatures",
    "Grog": "a hasty mix of liquors that hardens you, at a price",
    "Hardy Bran Muffin": "a dense muffin that toughens you",
    "Hearth Stew": "a stew that protects you from the cold",
    "Lightfoot Popcorn": "popcorn that makes you light on your feet",
    "Marrow Bite": "roasted bone marrow that heals",
    "Seasword Sashimi": "raw seasword that lets you swim fast and hold your breath",
    "Shellfish Gumbo": "a shellfish stew that hardens you against blows",
    "Forager's Salad": "a trail salad that sharpens your aim",
    "Fruit Turnovers": "a warm pastry that steadies your healing hands",
    "Juice Refresher": "a chilled tropical juice that sharpens your spell attacks",
    "Adventurer's Feast": "a hearty banquet that carries you through the day",
    "Lunar Wine": "a moonlit wine that sharpens your sight, then puts you to sleep",
    "Spirit Tea": "a ghostly tea that hides you, at a cost to your spirit",
    "Bog Beans": "marsh beans that make you reek",
    "Mystery Jelly": "a jelly whose flavor, and benefit, is a surprise",
    "Scholar's Eggs": "boiled eggs that sharpen the memory",
    "Silence Tea": "a tea that mutes sound and speech",
    "Society Wine": "a wine that loosens the tongue",
    "Spun Sugar": "spun sugar that quickens your feet",
    "Sugar Berries": "sugared berries that sharpen the senses",
  };
  const families = new Map();
  for (const item of items) {
    if (item.type !== "consumable" || !item.system.traits.otherTags?.includes("alchemical-food")) continue;
    const family = item.name.replace(/ \((Lesser|Moderate|Greater|Major)\)$/, "");
    if (!families.has(family)) families.set(family, []);
    families.get(family).push({ name: item.name, level: item.system.level.value, uuid: uuidOf(item._id), img: item.img });
  }
  for (const family of families.keys()) if (!made[family]) throw new Error(`No formula text for ${family}`);
  for (const family of Object.keys(made)) if (!families.has(family)) throw new Error(`No foods for the ${family} formula`);
  for (const [family, found] of [...families].sort(([a], [b]) => a.localeCompare(b))) {
    found.sort((a, b) => a.level - b.level);
    items.push(formulaItem({ family, img: found[0].img, made: made[family], pub: publication, tiers: found }));
  }
};
