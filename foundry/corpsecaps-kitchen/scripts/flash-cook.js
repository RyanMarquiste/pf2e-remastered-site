// Flash Cook (the Flash Cook feat's action, and an option of Quick Cooking): a Wandering Chef with a free hand creates a Food Projectile, held in that hand and removed when their
// turn is over. Like Quick Vial, it does not check for the toolkit. With the Food Fight feat the projectile is stronger and the character can Strike with it straight away.
//
// This is CorpseCap's Kitchen, which needs Marquiste Additions. Quick Cooking (in Marquiste Additions) shows its options from a registry, and Flash Cook is registered there when the world is
// ready. The Food Projectile is also added to the bomb vials Marquiste Additions clears up once they are spent. The flags this script writes on the projectile stay in the Marquiste Additions
// namespace (as they were before Flash Cook moved here), because the Fleeting trait's rules there look for them.
import { MODULE, itemUsed, say, lifetimeStamp, expireWithClock } from "../../marquiste-additions/scripts/common/shared.js";
import { tierFor } from "../../marquiste-additions/scripts/alchemist/alchemist.js";

export const KITCHEN = "corpsecaps-kitchen";
const PACK = `${KITCHEN}.corpsecaps-kitchen`;
const FLAG = "flashCook";
const OLD_FLAG = "overcook"; // projectiles made before the rename
const SLUGS = ["flash-cook", "overcook"]; // the action's slug, and its earlier one
const FOOD_FIGHT = "food-fight"; // the slug of the Food Fight feat

Hooks.once("init", () => {
  game.settings.register(KITCHEN, "flashCook", {
    name: "Flash Cook",
    hint:
      "Using the Flash Cook action creates a Food Projectile in a free hand, tiered to the character's level, and removes it when their turn is over (with Food Fight it is deadlier and the " +
      "character can Strike with it as part of the action). Quick Cooking offers Flash Cook as an option to a character who has the action. Off: the action does nothing.",
    scope: "world",
    config: true,
    type: Boolean,
    default: true,
  });
  // Set once the items that moved here from Marquiste Additions have been pointed at this module (scripts/migrate.js).
  game.settings.register(KITCHEN, "migrated", { scope: "world", config: false, type: Boolean, default: false });
});

export const enabled = () => game.settings.get(KITCHEN, "flashCook");

const flashAction = (actor) => actor.items.find((i) => i.type === "action" && SLUGS.includes(i.slug));

export async function flashCook(actor) {
  const pack = game.packs.get(PACK);
  if (!pack) return ui.notifications.warn("CorpseCap's Kitchen: the CorpseCap's Kitchen compendium wasn't found.");

  // The projectile is created in a hand, so one has to be free.
  if (!(actor.handsFree > 0)) {
    say(actor, `<p>${actor.name} has no free hand, so Flash Cook creates nothing.</p>`);
    return ui.notifications.warn(`${actor.name} needs a free hand to use Flash Cook.`);
  }

  const name = `Food Projectile (${tierFor(actor.level)})`;
  const entry = (await pack.getIndex()).find((e) => e.name === name);
  if (!entry) return ui.notifications.warn(`CorpseCap's Kitchen: couldn't find ${name} in the compendium.`);

  const data = (await pack.getDocument(entry._id)).toObject();
  delete data._id;

  // Food Fight: the projectile gains the deadly d8 trait and reaches 15 feet instead of 10.
  const foodFight = actor.itemTypes.feat.some((f) => f.slug === FOOD_FIGHT);
  if (foodFight) {
    data.system.range = 15;
    data.system.traits.value = [...data.system.traits.value, "deadly-d8"];
    // The description ends with the Source line (after a rule), so the note goes before that.
    const note = "<p><strong>Food Fight</strong> This Food Projectile has the deadly d8 trait: on a critical hit it deals an extra d8 damage after the damage is doubled.</p>";
    const description = data.system.description.value;
    const at = description.lastIndexOf("<hr /><p><strong>Source</strong>");
    data.system.description.value = at >= 0 ? description.slice(0, at) + note + description.slice(at) : description + note;
  }
  data.system.equipped = { carryType: "held", handsHeld: 1 };
  const combatant = game.combat?.combatants.find((c) => c.actor?.id === actor.id);
  data.flags = { ...data.flags, [MODULE]: { [FLAG]: lifetimeStamp(actor) } };
  const [projectile] = await actor.createEmbeddedDocuments("Item", [data]);
  if (!projectile) return;

  say(
    actor,
    combatant
      ? `<p>${actor.name} flash-cooks a spare bit of food into ${projectile.name}, held in a free hand. It falls apart at the end of this turn.</p>`
      : `<p>${actor.name} flash-cooks a spare bit of food into ${projectile.name}, held in a free hand. It falls apart when the world clock moves on.</p>`,
  );

  // Food Fight: Flash Cook and Strike as part of the same action.
  if (!foodFight) return;
  const strike = actor.system.actions?.find((a) => a.item?.id === projectile.id);
  if (!strike?.variants?.length) return ui.notifications.info(`CorpseCap's Kitchen: Strike with ${projectile.name} from the Actions tab, as the Strike wasn't found.`);
  const go = await foundry.applications.api.DialogV2.confirm({
    window: { title: "Food Fight" },
    content: `<p>Strike with ${projectile.name} as part of this action?</p>`,
    rejectClose: false,
  });
  if (go) await strike.variants[0].roll();
}

// Using the Flash Cook action.
Hooks.on("createChatMessage", async (message) => {
  if (!enabled()) return;
  const action = await itemUsed(message);
  if (action?.type === "action" && SLUGS.includes(action.slug)) await flashCook(action.actor);
});

// A Food Projectile made outside combat is removed when the world clock moves on, and every one made in a combat when it ends.
expireWithClock({ flags: [FLAG, OLD_FLAG], isOn: enabled, text: (item) => `<p>${item.name} falls apart and is gone.</p>` });

// A Food Projectile made in combat is removed once its creator's turn is over.
Hooks.on("updateCombat", async (combat, changed) => {
  if (!("turn" in changed || "round" in changed) || !enabled()) return;
  if (game.users.activeGM?.id !== game.user.id) return; // only one client cleans up

  const actors = new Set(game.actors.contents);
  for (const scene of game.scenes) for (const token of scene.tokens) if (token.actor) actors.add(token.actor);

  for (const actor of actors) {
    for (const item of actor.items) {
      const flag = item.getFlag(MODULE, FLAG) ?? item.getFlag(MODULE, OLD_FLAG);
      if (!flag?.combatId || flag.combatId !== combat.id) continue;
      if (combat.round === flag.round && combat.combatant?.id === flag.combatantId) continue;
      await item.delete();
      say(actor, `<p>${item.name} falls apart and is gone.</p>`);
    }
  }
});

// What Marquiste Additions needs from this module, registered when the world is ready.
// A small outline flame for the Quick Cooking chooser.
const FLASH_ICON =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="flex: none; vertical-align: middle; margin-right: .5em;"><path d="M12 3c.6 3.6 5 5 5 10a5 5 0 0 1-10 0c0-2 .8-3.2 2-4.2.1 1.6.8 2.6 1.8 2.9C10.2 8.4 10.6 5.4 12 3z"/></svg>';

Hooks.once("ready", () => {
  const api = game.modules.get(MODULE)?.api;
  if (!api?.quickCooking || !api?.bombVials) return console.warn(KITCHEN, "Marquiste Additions has no Quick Cooking registry; update it. Flash Cook will not appear in Quick Cooking.");
  // The Food Projectile is thrown the same way as a bomb vial, so a spent one is cleared up the same way.
  api.bombVials.add("food-projectile");
  // Flash Cook is offered to a character who has the action (the Flash Cook feat gives it).
  api.quickCooking.registerOption({
    id: "flash",
    label: "Flash Cook",
    icon: FLASH_ICON,
    available: (actor) => enabled() && !!flashAction(actor),
    use: (actor) => game.pf2e.rollItemMacro(flashAction(actor).uuid),
  });
});
