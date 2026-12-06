// Mystery Jelly: eating one rolls its flavor at random. The jelly is a Snack in four tiers, and each tier has six effects, one per flavor (cherry, orange, lemon, lime, blueberry, grape).
// When a character uses a Mystery Jelly from their inventory, this rolls a d6 (shown in chat), and gives the character the matching effect from the Kitchen compendium. A jelly is made four to a
// batch (the item's price is per four), and no creature can benefit from Mystery Jellies more than once every 10 minutes: the effects last 10 minutes, so a character who already has one of them
// gets nothing from another jelly, which is used up all the same. Quick Cooking's Create Food also makes four (one food packet), by raising the quantity of the temporary jelly it creates. This is CorpseCap's Kitchen; it needs nothing from Marquiste Additions.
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

// A jelly made by Quick Cooking is a temporary item, and PF2e makes one of those singly, so set it to a batch of four. A jelly from Crafting gets its four from the item's price per four.
Hooks.on("createItem", async (item, options, userId) => {
  if (userId !== game.user.id || item.type !== "consumable" || !item.actor || !item.system.temporary) return;
  if (!SLUG.test(item.system.slug ?? "") || item.system.quantity >= 4) return;
  await item.update({ "system.quantity": 4 });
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

  // The effects of every jelly share this slug prefix.
  const under = actor.itemTypes.effect.find((e) => e.slug?.startsWith("effect-mystery-jelly-"));
  if (under) {
    return ChatMessage.create({
      speaker: ChatMessage.getSpeaker({ actor }),
      content: `<p>${actor.name} is already under the effect of a Mystery Jelly (${under.name.replace("Effect: ", "")}), and can't benefit from another for 10 minutes, so the ${jelly.name} does nothing.</p>`,
    });
  }

  const pack = game.packs.get(PACK);
  if (!pack) return ui.notifications.warn("CorpseCap's Kitchen: the CorpseCap's Kitchen compendium wasn't found.");

  const roll = await new Roll("1d6").evaluate();
  const flavor = FLAVORS[roll.total - 1];
  const entry = (await pack.getIndex()).find((e) => e.name === `Effect: Mystery Jelly (${capital(tier)}), ${flavor}`);
  await roll.toMessage({ speaker: ChatMessage.getSpeaker({ actor }), flavor: `${jelly.name}: the flavor is ${flavor.toLowerCase()}` });
  if (!entry) return ui.notifications.warn(`CorpseCap's Kitchen: couldn't find the ${flavor} effect for ${jelly.name}.`);

  const effect = (await pack.getDocument(entry._id)).toObject();
  delete effect._id;
  await actor.createEmbeddedDocuments("Item", [effect]);
});
