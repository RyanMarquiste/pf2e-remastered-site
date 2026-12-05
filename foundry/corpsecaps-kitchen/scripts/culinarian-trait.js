// The Culinarian class trait, carried by the Culinarian's feats. The class itself isn't built yet, so for now this only puts the trait in the list PF2e shows feat traits from.
const LABEL = "Culinarian";
const DESCRIPTION = "This indicates abilities from the Culinarian class, a battlefield cook.";

// The label is fixed text, so there is nothing to translate; set it again once translations are ready in case PF2e rebuilds its trait lists.
function registerTrait() {
  if (CONFIG.PF2E.featTraits) CONFIG.PF2E.featTraits.culinarian = LABEL;
  CONFIG.PF2E.traitsDescriptions ??= {};
  CONFIG.PF2E.traitsDescriptions.culinarian = DESCRIPTION;
}

Hooks.once("init", registerTrait);
Hooks.once("i18nInit", registerTrait);
