// The Snack, Meal and Brew traits, and the Savory, Hearty and Sweet traits of the Culinarian's Cuisines. A snack is a quick alchemical food; a meal is composed from several alchemical foods in a cooking ritual; a brew is a drink whose drawback waits until its benefit ends. For now all are labels, registered in the lists
// PF2e shows traits from: nothing yet limits Quick Cooking to snacks, composes meals, or ends an earlier meal's effects.
const TRAITS = {
  brew: [
    "Brew",
    "An alchemical drink. Many brews pair a strong benefit with a drawback: you gain both when you drink it, but the drawback is held off until the benefit ends. Drinking the same brew again renews the benefit and holds the drawback off once more, but makes it worse, to a maximum of three drinks.",
  ],
  savory: ["Savory", "A savory alchemical food, whether meat, fish, vegetables or something salty or spiced, the kind a Butcher Cuisine Culinarian cooks. Butcher feats such as Savage Appetite work with savory foods."],
  hearty: ["Hearty", "A filling, comforting alchemical food, the kind a Hearth Cuisine Culinarian cooks. Hearth feats such as Comfort Food work with hearty foods."],
  sweet: ["Sweet", "A sweet or baked alchemical treat, the kind a Confection Cuisine Culinarian cooks. Confection abilities such as Sugar Rush work with sweet foods."],
  snack: ["Snack", "A small alchemical food that's eaten quickly. Quick Cooking can create only snacks."],
  meal: [
    "Meal",
    "A dish a cook composes from several alchemical foods in a cooking ritual, giving longer or better benefits than the foods that went into it. Its effects have the meal trait, and you " +
      "can be affected by only one meal at a time: eating a new meal ends the previous one's effects.",
  ],
};

// The labels are fixed text, so there is nothing to translate; set them again once translations are ready in case PF2e rebuilds its trait lists.
function registerTraits() {
  CONFIG.PF2E.traitsDescriptions ??= {};
  for (const [slug, [label, description]] of Object.entries(TRAITS)) {
    for (const list of ["equipmentTraits", "consumableTraits", "effectTraits"]) {
      if (CONFIG.PF2E[list]) CONFIG.PF2E[list][slug] = label;
    }
    CONFIG.PF2E.traitsDescriptions[slug] = description;
  }
}

Hooks.once("init", registerTraits);
Hooks.once("i18nInit", registerTraits);
