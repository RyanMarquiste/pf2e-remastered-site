// Rallying Hearth: a Hearth Culinarian feat. Whenever a character who has it uses the Create Food option of Quick Cooking (the Create Food action, which Order Up also uses), the cook and every ally within
// 20 feet gain Effect: Rallying Hearth, a +1 status bonus to attack rolls and to saves against fear until the start of the cook's next turn. A creature already under it has the effect renewed, not doubled.
// Allies of other players' characters can't be changed from a player's client, so the active GM's client does the work: a GM has to be connected. This is CorpseCap's Kitchen; the Create Food action and
// Quick Cooking are in Marquiste Additions.
const KITCHEN = "corpsecaps-kitchen";
const PACK = `${KITCHEN}.${KITCHEN}`;
const FEAT = "rallying-hearth"; // the feat's slug
const EFFECT = "effect-rallying-hearth"; // the effect's slug
const CREATE_FOOD = ["create-food", "create-cooking-consumable"]; // the action's slug, and its earlier one
const RANGE = 20; // feet

Hooks.once("init", () => {
  game.settings.register(KITCHEN, "rallyingHearth", {
    name: "Rallying Hearth",
    hint:
      "When a character with the Rallying Hearth feat uses Create Food (Quick Cooking), the cook and every ally within 20 feet get the Rallying Hearth effect until the start of the cook's next turn. " +
      "A GM must be connected, since it adds the effect to other players' characters. Off: add the effect yourself.",
    scope: "world",
    config: true,
    type: Boolean,
    default: true,
  });
});

// The cook and the allies in the emanation, as actors with the token that stands for each (the cook's own token first), without a duplicate for an actor that has several tokens.
function rallied(cook) {
  const source = cook.getActiveTokens()[0];
  const found = new Map([[cook.uuid, source ?? null]]);
  if (!source) return { source, found };
  for (const token of canvas.tokens.placeables) {
    const actor = token.actor;
    if (!actor || found.has(actor.uuid) || token.document.hidden) continue;
    if (actor.isAllyOf?.(cook) && source.distanceTo(token) <= RANGE) found.set(actor.uuid, token);
  }
  return { source, found };
}

Hooks.on("createChatMessage", async (message) => {
  if (game.users.activeGM?.id !== game.user.id || !game.settings.get(KITCHEN, "rallyingHearth")) return;
  const origin = message.flags?.pf2e?.origin;
  if (origin?.type !== "action" || !origin.uuid) return;
  const action = await fromUuid(origin.uuid);
  if (action?.type !== "action" || !CREATE_FOOD.includes(action.slug)) return;
  const cook = action.actor;
  if (!cook?.items.some((i) => i.type === "feat" && i.slug === FEAT)) return;

  const pack = game.packs.get(PACK);
  const entry = pack ? (await pack.getIndex()).find((e) => e.name === "Effect: Rallying Hearth") : null;
  if (!entry) return ui.notifications.warn("CorpseCap's Kitchen: couldn't find the Rallying Hearth effect in the CorpseCap's Kitchen compendium.");
  const source = (await pack.getDocument(entry._id)).toObject();
  delete source._id;

  const { source: cookToken, found } = rallied(cook);
  // The effect ends at the start of the cook's next turn, so it remembers the cook as its origin (PF2e then counts the turn from the cook's initiative, not the ally's).
  source.system.context = { origin: { actor: cook.uuid, token: cookToken?.document.uuid ?? null, item: action.uuid, spellcasting: null }, target: null, roll: null };

  const names = [];
  for (const [uuid, token] of found) {
    const actor = token?.actor ?? (await fromUuid(uuid));
    if (!actor) continue;
    const earlier = actor.itemTypes.effect.filter((e) => e.slug === EFFECT).map((e) => e.id);
    if (earlier.length) await actor.deleteEmbeddedDocuments("Item", earlier);
    try {
      await actor.createEmbeddedDocuments("Item", [source]);
    } catch (error) {
      // If PF2e refuses the origin, give the effect without it.
      console.warn(KITCHEN, "Rallying Hearth: could not add the effect with its origin, adding it without", error);
      const plain = foundry.utils.deepClone(source);
      delete plain.system.context;
      await actor.createEmbeddedDocuments("Item", [plain]);
    }
    names.push(actor.name);
  }
  ChatMessage.create({
    speaker: ChatMessage.getSpeaker({ actor: cook }),
    content: `<p>The warmth and smell of ${cook.name}'s cooking rally ${names.join(", ")}: a +1 status bonus to attack rolls and to saves against fear until the start of ${cook.name}'s next turn.</p>`,
  });
});
