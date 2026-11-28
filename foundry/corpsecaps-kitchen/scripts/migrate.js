// Flash Cook, the Food Projectile, Food Fight, Kitchen Armaments and the five kitchen weapons used to be in Marquiste Additions' Wandering Chef Enhancements compendium. They are here now, with the
// same ids, so only their compendium links changed. This runs once, on the active GM's client, and points everything in the world that came from the old compendium at the new one:
//   - the link an item remembers of where it came from (its compendium source), for the world's items and every character's (and unlinked token's) items;
//   - the links inside an item's rules, such as the Flash Cook feat's GrantItem that gives the Flash Cook action.
// It changes nothing else, and does nothing in a world with none of those items. It is safe to run again: it only touches links that still name the old compendium.
import { KITCHEN } from "./flash-cook.js";

const OLD = "Compendium.marquiste-additions.marquiste-wandering-chef.Item.";
const NEW = `Compendium.${KITCHEN}.${KITCHEN}.Item.`;

// A link to an item that moved becomes a link to it in this module; anything else comes back null.
export const moved = (link, ids) => (typeof link === "string" && link.startsWith(OLD) && ids.has(link.slice(OLD.length)) ? NEW + link.slice(OLD.length) : null);

// A copy of `value` with every moved link (as a whole string, or inside one such as an @UUID[...] reference) replaced, and whether anything changed.
export function relink(value, ids) {
  let changed = false;
  const walk = (v) => {
    if (typeof v === "string") {
      if (!v.includes(OLD)) return v;
      const out = v.replace(/Compendium\.marquiste-additions\.marquiste-wandering-chef\.Item\.([A-Za-z0-9]{16})/g, (all, id) => (ids.has(id) ? ((changed = true), NEW + id) : all));
      return out;
    }
    if (Array.isArray(v)) return v.map(walk);
    if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]));
    return v;
  };
  return { value: walk(value), changed };
}

// The updates one item needs, or null.
export function updatesFor(item, ids) {
  const update = {};
  const source = item._stats?.compendiumSource ?? item.flags?.core?.sourceId;
  const link = moved(source, ids);
  if (link) {
    update["_stats.compendiumSource"] = link;
    if (item.flags?.core?.sourceId) update["flags.core.sourceId"] = link;
  }
  const rules = relink(item._source?.system?.rules ?? item.system?.rules ?? [], ids);
  if (rules.changed) update["system.rules"] = rules.value;
  return Object.keys(update).length ? update : null;
}

export async function migrate() {
  if (!game.user.isGM || game.users.activeGM?.id !== game.user.id) return 0;
  if (game.settings.get(KITCHEN, "migrated")) return 0;
  const pack = game.packs.get(`${KITCHEN}.${KITCHEN}`);
  if (!pack) return 0;
  const ids = new Set((await pack.getIndex()).map((entry) => entry._id));

  const holders = new Set(game.actors.contents);
  for (const scene of game.scenes) for (const token of scene.tokens) if (token.actor) holders.add(token.actor);

  let count = 0;
  const fix = async (item) => {
    const update = updatesFor(item, ids);
    if (!update) return;
    await item.update(update);
    count += 1;
  };
  for (const item of game.items) await fix(item);
  for (const actor of holders) for (const item of actor.items) await fix(item);

  await game.settings.set(KITCHEN, "migrated", true);
  if (count) {
    const message = `CorpseCap's Kitchen: ${count} item${count === 1 ? "" : "s"} that moved here from Marquiste Additions now link to this module.`;
    ui.notifications.info(message);
    console.log(message);
  }
  return count;
}

Hooks.once("ready", () => migrate());
