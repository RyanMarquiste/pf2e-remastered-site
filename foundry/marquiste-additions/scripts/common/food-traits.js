// The Snack and Meal traits, the two kinds of alchemical food. For now both are labels, registered in the lists PF2e shows traits from: nothing yet limits Quick Cooking to snacks,
// or ends an earlier meal's effects when another meal is eaten.
const TRAITS = {
  snack: ["Snack", "A small alchemical food that's eaten quickly. Quick Cooking can create only snacks."],
  meal: [
    "Meal",
    "A full course that takes 10 minutes to eat and gives lasting benefits. Its effects have the meal trait, and you can be affected by only one meal at a time: eating a new meal ends " +
      "the previous one's effects.",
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
