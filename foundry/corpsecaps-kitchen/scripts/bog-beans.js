// Bog Beans: eating them gives the character Effect: Bog Beans for a minute, a 5-foot olfactory aura of stench. At the end of each of the character's turns in an encounter, every other creature within 5 feet
// attempts a Fortitude save against the tier's DC and is sickened if it fails (more on a critical failure); a creature that succeeds is immune to the stench for 1 minute. The effect itself has no rules: it
// is what this script looks for. The active GM's client does the work, so a GM has to be connected. This is CorpseCap's Kitchen; it needs nothing from Marquiste Additions.
const KITCHEN = "corpsecaps-kitchen";
const SLUG = /^effect-bog-beans-(lesser|moderate|greater|major)$/;
const RANGE = 5; // feet
const IMMUNE_FLAG = "bogBeansImmune"; // the world time until which a creature that saved is immune
const IMMUNE_SECONDS = 60;
// The Fortitude DC, and the sickened value on a failure and on a critical failure, by tier (the DC is the level-based DC of the tier's item level).
const TIERS = {
  lesser: { dc: 15, failure: 1, critical: 2 },
  moderate: { dc: 18, failure: 1, critical: 2 },
  greater: { dc: 23, failure: 2, critical: 3 },
  major: { dc: 34, failure: 2, critical: 3 },
};

Hooks.once("init", () => {
  game.settings.register(KITCHEN, "bogBeans", {
    name: "Bog Beans",
    hint:
      "At the end of the turn of a character under the Bog Beans effect, every other creature within 5 feet makes a Fortitude save and is sickened on a failure. A GM must be connected, " +
      "since the save is rolled for the other creatures. Off: apply the stench yourself.",
    scope: "world",
    config: true,
    type: Boolean,
    default: true,
  });
});

// Sets a creature's sickened value to at least `value`.
async function sicken(actor, value) {
  const current = actor.conditions.bySlug("sickened")[0];
  const had = current ? (current.value ?? current.system?.value?.value ?? 0) : 0;
  if (had >= value) return had;
  if (current) await current.update({ "system.value.value": value });
  else await actor.increaseCondition("sickened", { value });
  return value;
}

Hooks.on("combatTurnChange", async (combat, prior) => {
  if (game.users.activeGM?.id !== game.user.id || !game.settings.get(KITCHEN, "bogBeans")) return;
  const combatant = combat.combatants.get(prior?.combatantId);
  const cook = combatant?.actor;
  const effect = cook?.itemTypes.effect.find((e) => SLUG.test(e.slug ?? ""));
  if (!effect) return;
  const tier = TIERS[SLUG.exec(effect.slug)[1]];
  const source = combatant.token?.object;
  if (!source) return;

  const now = game.time.worldTime;
  const near = new Map();
  for (const token of canvas.tokens.placeables) {
    const actor = token.actor;
    if (!actor || token.document.hidden || token === source || actor.uuid === cook.uuid || near.has(actor.uuid)) continue;
    if (!actor.isOfType?.("creature") || actor.statuses?.has("dead")) continue;
    if (source.distanceTo(token) <= RANGE) near.set(actor.uuid, actor);
  }

  const lines = [];
  for (const actor of near.values()) {
    const until = actor.getFlag(KITCHEN, IMMUNE_FLAG);
    if (until && until > now) {
      lines.push(`${actor.name} is immune to the stench for now.`);
      continue;
    }
    // The save is rolled for the creature, and shown in chat, with the stench's trait as a roll option for any bonus a creature has against it.
    const roll = await actor.saves?.fortitude?.roll({ dc: { value: tier.dc }, extraRollOptions: ["olfactory", "item:trait:olfactory"], skipDialog: true });
    const degree = roll?.degreeOfSuccess;
    if (degree === undefined) {
      lines.push(`${actor.name} should attempt a DC ${tier.dc} Fortitude save.`);
    } else if (degree >= 2) {
      await actor.setFlag(KITCHEN, IMMUNE_FLAG, now + IMMUNE_SECONDS);
      lines.push(`${actor.name} resists the stench, and is immune to it for 1 minute.`);
    } else {
      const value = await sicken(actor, degree === 0 ? tier.critical : tier.failure);
      lines.push(`${actor.name} is sickened ${value}.`);
    }
  }
  if (!lines.length) return;
  ChatMessage.create({
    speaker: ChatMessage.getSpeaker({ actor: cook }),
    content: `<p>The stench of ${cook.name}'s bog beans rolls over the creatures near them (DC ${tier.dc} Fortitude).</p><ul>${lines.map((l) => `<li>${l}</li>`).join("")}</ul>`,
  });
});
