// Cuisines: using a Cuisine's ability (Hone, Heat Up, Frosting or Bad Brew) gives the character its effect from the Kitchen compendium, lasting a number of rounds equal to the character's Intelligence modifier
// (at least 1). The effect holds the rules: while it lasts, Strikes with the Cuisine's weapons deal extra damage, and Heat Up also gives the weapons the fire trait. Using the ability again replaces the effect,
// so it refreshes and doesn't stack. The character's own client does the work, so no GM has to be connected. This is CorpseCap's Kitchen; it needs nothing from Marquiste Additions.
const KITCHEN = "corpsecaps-kitchen";
const PACK = `${KITCHEN}.${KITCHEN}`;
const ABILITIES = { hone: "Hone", "heat-up": "Heat Up", frosting: "Frosting", "bad-brew": "Bad Brew" }; // the action's slug, and the name of its ability and effect

Hooks.once("init", () => {
  game.settings.register(KITCHEN, "cuisines", {
    name: "Cuisines",
    hint: "Using Hone, Heat Up, Frosting or Bad Brew gives the character its effect for a number of rounds equal to their Intelligence modifier (at least 1). Off: add the effect and set its duration yourself.",
    scope: "world",
    config: true,
    type: Boolean,
    default: true,
  });
});

Hooks.on("createChatMessage", async (message) => {
  if (message.author?.id !== game.user.id || !game.settings.get(KITCHEN, "cuisines")) return;
  const origin = message.flags?.pf2e?.origin;
  if (origin?.type !== "action" || !origin.uuid) return;
  const action = await fromUuid(origin.uuid);
  const name = action?.type === "action" ? ABILITIES[action.slug] : null;
  const actor = action?.actor;
  if (!name || !actor) return;

  const pack = game.packs.get(PACK);
  const entry = pack ? (await pack.getIndex()).find((e) => e.name === `Effect: ${name}`) : null;
  if (!entry) return ui.notifications.warn(`CorpseCap's Kitchen: couldn't find the ${name} effect in the CorpseCap's Kitchen compendium.`);
  const source = (await pack.getDocument(entry._id)).toObject();
  delete source._id;
  const rounds = Math.max(1, actor.system.abilities?.int?.mod ?? 1);
  source.system.duration.value = rounds;
  source.system.duration.unit = "rounds";

  const earlier = actor.itemTypes.effect.filter((e) => e.slug === source.system.slug).map((e) => e.id);
  if (earlier.length) await actor.deleteEmbeddedDocuments("Item", earlier);
  await actor.createEmbeddedDocuments("Item", [source]);
  ChatMessage.create({
    speaker: ChatMessage.getSpeaker({ actor }),
    content: `<p>${name} lasts ${rounds} round${rounds === 1 ? "" : "s"} for ${actor.name}.</p>`,
  });
});
