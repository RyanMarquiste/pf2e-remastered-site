// The Vessel trait: a hollow weapon that can hold a drink (the Tankard, Kettle and Keg in CorpseCap's Kitchen). For now it is a label, registered in the lists PF2e shows
// traits from: nothing tracks what a vessel holds.
const SLUG = "vessel";
const DESCRIPTION =
  "This weapon is hollow and can hold one drink. You can Interact to fill it, and you can drink from it as you would from the drink's own container. Swinging the weapon doesn't spill the drink.";

// The label is fixed text, so there is nothing to translate; set it again once translations are ready in case PF2e rebuilds its trait lists.
function registerTrait() {
  for (const list of ["equipmentTraits", "npcAttackTraits", "weaponTraits"]) {
    if (CONFIG.PF2E[list]) CONFIG.PF2E[list][SLUG] = "Vessel";
  }
  CONFIG.PF2E.traitsDescriptions ??= {};
  CONFIG.PF2E.traitsDescriptions[SLUG] = DESCRIPTION;
}

Hooks.once("init", registerTrait);
Hooks.once("i18nInit", registerTrait);
