// The Diluted trait. An item or effect with it has been diluted: the duration of its effect is halved, an item's price is halved (rounded down), and it can't be diluted again.
// It is only a label, so it is registered in the lists PF2e shows traits from. The Dilution Alembic (CorpseCap's Cauldron) is what puts it on an item, and its text says how.
const SLUG = "diluted";

// The label is fixed text, so there is nothing to translate; set it again once translations are ready in case PF2e rebuilds its trait lists.
function registerTrait() {
  for (const list of ["equipmentTraits", "consumableTraits", "effectTraits"]) {
    if (CONFIG.PF2E[list]) CONFIG.PF2E[list][SLUG] = "Diluted";
  }
  CONFIG.PF2E.traitsDescriptions ??= {};
  CONFIG.PF2E.traitsDescriptions[SLUG] =
    "This item or effect has been diluted. The duration of its effect is half what it would otherwise be. If it is an item with a price, the price is reduced by half (round down). " +
    "Something with this trait can't be diluted again.";
}

Hooks.once("init", registerTrait);
Hooks.once("i18nInit", registerTrait);
