// Mystery Jelly: eating one rolls its flavor at random. The jelly is a Snack in four tiers, and each tier has six effects, one per flavor (cherry, orange, lemon, lime, blueberry, grape).
// When a character uses a Mystery Jelly from their inventory, this rolls a d6 (shown in chat), and gives the character the matching effect from the Kitchen compendium. Eating a second
// jelly of a flavor the character is already under replaces that effect, so the 10 minutes start again. This is CorpseCap's Kitchen; it needs nothing from Marquiste Additions.
const KITCHEN = "corpsecaps-kitchen";
const PACK = `${KITCHEN}.${KITCHEN}`;
const FLAVORS = ["Cherry", "Orange", "Lemon", "Lime", "Blueberry", "Grape"]; // the d6 result, 1 to 6
const SLUG = /^mystery-jelly-(lesser|moderate|greater|major)$/;
const capital = (word) => word.charAt(0).toUpperCase() + word.slice(1);

Hooks.once("init", () => {
  game.settings.register(KITCHEN, "mysteryJelly", {
    name: "Mystery Jelly",
    hint: "Eating a Mystery Jelly from a character's inventory rolls a d6 for its flavor and gives the character the matching effect. Off: roll the die and add the effect yourself.",
    scope: "world",
    config: true,
    type: Boolean,
    default: true,
  });
});

// A chat card for the use of a consumable from the inventory: PF2e posts it as the food is used up, so the item itself may already be gone. Its compendium source says which jelly it was.
Hooks.on("createChatMessage", async (message) => {
  if (message.author?.id !== game.user.id || !game.settings.get(KITCHEN, "mysteryJelly")) return;
  const origin = message.flags?.pf2e?.origin;
  if (origin?.type !== "consumable" || message.flags.pf2e.context) return;
  if (/chat-card|item-card|data-item-id/.test(message.content)) return; // an item sent to chat, not used

  const jelly = (origin.sourceId && (await fromUuid(origin.sourceId))) || (await fromUuid(origin.uuid));
  const tier = SLUG.exec(jelly?.system?.slug ?? "")?.[1];
  if (!tier) return;
  const actor = ChatMessage.getSpeakerActor(message.speaker);
  if (!actor) return;

  const pack = game.packs.get(PACK);
  if (!pack) return ui.notifications.warn("CorpseCap's Kitchen: the CorpseCap's Kitchen compendium wasn't found.");

  const roll = await new Roll("1d6").evaluate();
  const flavor = FLAVORS[roll.total - 1];
  const entry = (await pack.getIndex()).find((e) => e.name === `Effect: Mystery Jelly (${capital(tier)}), ${flavor}`);
  await roll.toMessage({ speaker: ChatMessage.getSpeaker({ actor }), flavor: `${jelly.name}: the flavor is ${flavor.toLowerCase()}` });
  if (!entry) return ui.notifications.warn(`CorpseCap's Kitchen: couldn't find the ${flavor} effect for ${jelly.name}.`);

  const effect = (await pack.getDocument(entry._id)).toObject();
  delete effect._id;
  // The same flavor of the same tier is renewed, not doubled.
  const earlier = actor.itemTypes.effect.filter((e) => e.slug === effect.system.slug).map((e) => e.id);
  if (earlier.length) await actor.deleteEmbeddedDocuments("Item", earlier);
  await actor.createEmbeddedDocuments("Item", [effect]);
});
