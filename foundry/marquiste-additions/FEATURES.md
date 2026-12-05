# Marquiste Additions (Alpha): features

Everything Marquiste Additions adds to Foundry VTT (PF2e system), in one list. It is an **alpha version**: it is still being built and tested, and some parts have not yet been tried in a live game, so expect changes and rough edges. The settings listed are under **Settings → Configure Settings → Marquiste Additions (Alpha)**. The three content modules, CorpseCap's Cauldron, CorpseCap's Kitchen and CorpseCap's Library, need this module and are listed at the end only where they plug into it. `foundry/README.md` has the full detail of how each part is built.

## Traits

| Trait | What it does |
| --- | --- |
| **Fleeting** | An item or effect with it is removed when the turn it was made in ends. Outside combat it goes when the world clock moves on a round or more, and everything made in a combat goes when the combat ends. |
| **Mutable** (Mutable Acid, Mutable Poison, Mutable Fire and so on, one per damage type) | Like Versatile, but the target decides: damage can change to the named type against a creature for which that is better (immune to the original type, or resists it more). |
| **Broken** | A trait on the item, not worked out from Hit Points, so it works on items that have none. A broken weapon can't Strike, a broken shield gives no bonus and can't be raised, a broken tool's rule elements stop applying, and a broken wand or scroll can't be cast. It is mended by raising Hit Points above the Broken Threshold or by a successful Repair check. |
| **Makeshift** | An everyday object used as a weapon, shield or armor. A makeshift weapon becomes broken on a critical failure; a raised makeshift shield (or, with none raised, worn makeshift armor) breaks when you are critically hit. A reroll that saves the item puts it back. |
| **Formula** | Marks an item as a formula: a record of how to craft another item. It can be found by trait in the Compendium Browser and put in a formula book. |
| **Diluted** | Marks something that has been diluted: half the duration, half the price, and it can't be diluted again. It is a label; the Dilution Alembic (CorpseCap's Cauldron) hands it out. |
| **Snack** and **Meal** | A snack is an alchemical food that's eaten quickly. A meal is composed from several alchemical foods in a cooking ritual and gives longer or better benefits, one meal at a time. For now they are labels: nothing is automated. |
| **Vessel** | A hollow weapon that can hold one drink (the Tankard, Kettle and Keg in CorpseCap's Kitchen). It is a label; nothing tracks what a vessel holds. |
| **Source traits** (Marquiste, Cauldron, Kitchen, Library) | A chip on every item that says which module it came from, plus a Source line at the bottom of its description. |

Fleeting, Mutable, Broken and Makeshift can each be switched off (Broken and Makeshift in the main settings, Fleeting and Mutable under Troubleshooting). Off, a trait is only a label.

## Crafting and formulas

- **Formula books on the Crafting tab.** PF2e's own Formula Book (Blank) holds formulas, shown as groups above Known Formulas with the highest level first. A book holds *formula items* (one item that teaches every tier of a family at or below your level, so the next tier arrives on levelling up) and *plain items* (which teach only that item). Drag entries onto a group, use the book icon on a row to move a formula between books, and deleting a book makes the character forget what it gave. Formulas a player added by hand are never taken away.
- **Items and Formulas buttons** on each book open the Compendium Browser's Equipment tab, the second with the Formula trait already chosen.
- **Cookbook (Blank).** A formula book that holds only alchemical food. Its **Add recipes** window lists every alchemical food, with search, a Common only box, hover to read the item, and click the picture to share it in chat. **Take formulas** adds them free, and **Buy formulas** charges PF2e's Formula Price table (a multi-tier formula costs only its lowest tier).
- **Alchemy Formula Book (Blank).** The Alchemist's own book for alchemical items that are not food, with the same Add formulas window. It can be set to one **Formula category** (Mutagens, Poisons, Elixirs, Bombs or Tools) from a dropdown on its sheet and on the Crafting tab.
- **Formula items for PF2e's tiered items.** One formula item for each of PF2e's mutagen families that start at level 1 (16), a further 49 tiered alchemical items such as Acid Flask, Alchemist's Fire, Antidote and Elixir of Life, Cooperative Waffles and eight other tiered foods, Ginger Chew and Cinnamon Seers.
- **No duplicates in the lists.** The Add lists hide a food or mutagen that a formula item already covers, and the PF2e original that one of this module's copies replaces.
- Setting: **Formula Books**. Troubleshooting: **Crafting tab layout** and **Formula sync**.

## Alchemist

- **Quick Alchemy (Marquiste).** An action with the revised text (Quick Vial doesn't spend a versatile vial, and items last at most 10 minutes). Adding it also adds Quick Vial and Create Consumable, and they go with it. With the setting on, using it asks you to choose Quick Vial or Create Consumable. Setting: **Quick Alchemy** (off by default).
- **Quick Vial.** A picker, styled like PF2e's formula picker, showing the best tier of each Volatile Vial and research-field Field Vial the character can make, with a **Show all tiers** button. It checks for a free hand, puts the vial in it, and removes it when the turn ends. A Toxicologist also gets **Toxic Coating** and, from 11th level, **Advanced Toxic Coating**, which ask which weapon to coat.
- **Create Consumable.** Spends one versatile vial, opens PF2e's formula picker (Processed items left out), and puts the infused item in a free hand. In combat it is removed at the start of the creator's next turn.
- **Volatile Vial** (4 tiers) and the four **Field Vials**: Bomber (acid, with Versatile Cold, Electricity and Fire), Toxicologist (poison, with a Toxic Coating and Advanced Toxic Coating effect for each tier), Chirurgeon (healing) and Mutagenist (suppresses a mutagen drawback).
- **Versatile vials as a resource.** PF2e keeps the count as the quantity of its Versatile Vial weapon. This module keeps it on a non-weapon Versatile Vial instead, because the thrown bomb is now the Volatile Vial. A character that already has PF2e's is switched over when the world loads. Setting: **Versatile vials as a resource**.
- **Alchemist Dedication (Marquiste).** PF2e's Alchemist Dedication with the same level, prerequisite, traits and rules, except that it grants the Marquiste Quick Alchemy (and so Quick Vial and Create Consumable) in place of PF2e's.
- **Toxicologist feature.** Any infused poison item a Toxicologist creates gets Mutable Acid. Setting: **Mutable Acid**.
- **Using up bomb vials.** A spent vial is kept until its damage is rolled, then deleted, so the chat card still works.
- **Mutagenist Field Vial drawback suppression.** When the vial's effect is applied, one of the character's mutagen drawbacks is switched off (asking which, if there are several). The effect is renamed "(suppressed)" and shows a greyed icon with a red slash. It comes back when the vial's effect ends.
- **Infused poison expiry.** An infused injury poison or Toxic Coating on a weapon ends when the character rests for the night or resets daily crafting. Setting: **Infused Poison Expiry**.
- **Mutagen copies of PF2e's mutagens** (Drakeheart, Cognitive, Juggernaut, Serene, Quicksilver, Bestial and Theatrical): same art, text, levels, prices and numbers, but with the benefit and the drawback as separate effects so the Mutagenist Field Vial can suppress the drawback. Where a Mutant Physique or Mutant Innervation feat applies, the benefit is built in. A formula item covers each one's four tiers.

## Poisons and weapons

- **Injury poisons.** Using one asks which held or worn piercing or slashing weapon to poison, adds a Poisoned Weapon effect, warns before replacing a poison already on the weapon, and posts the poison's description and save when the weapon hits. Setting: **Application**.
- **Removal.** The poison, or a Toxic Coating, is used up by the first successful Strike (or by firing ammunition) or by a critical failure; a miss leaves it on. Setting: **Removal**.
- **Splash targets.** A weapon with the Splash trait lists everyone else within 5 feet of the target (more with Expanded Splash, Splash 10 ft and the bomb's critical specialization) in its damage card, each with a Splash button. A miss becomes just the splash, and a critical failure deals none. It works on square grids. Settings: **Splash targets** and **Apply splash automatically** (off by default).

## Bard

- **Versatile Performance.** Three actions (Make an Impression, Impersonate and Demoralize) that roll PF2e's own action with Performance in place of the usual skill, so the DC, degrees of success and roll options are PF2e's. Select your token and target the creature first.

## Wandering Chef

- **Wandering Chef Dedication.** Replaces the Tian Xia Character Guide's dedication. It trains Crafting, grants Alchemical Cooking and Quick Cooking, and gives four **food packets**, a resource tied to the quantity of the Food Packet item and refilled at daily preparations. **Additional Servings** raises the maximum.
- **Quick Cooking.** Asks you to choose **Create Food** or **Create Processed Food** (1 minute), each spending a packet and opening the formula picker for the alchemical foods you know. Another module can add choices through a registry, and CorpseCap's Kitchen adds Flash Cook. In combat the food is removed at the start of the creator's next turn; outside combat it goes when the world clock moves on.
- **Morning Side Dishes and Advanced Cooking.** An Advanced Cooking section on the Crafting tab, up to 5 alchemical foods prepared at daily preparations, like an Alchemist's Advanced Alchemy.
- **Foods built on PF2e's.** **Ginger Chew** (Lesser, plus a copy of PF2e's as the Moderate) and **Cinnamon Seers** (Lesser, a copy of PF2e's Moderate, and a Greater), each with a Bite action that spends the food, a Cooking Toolkit, and the Cookbook. Setting: **Wandering Chef enhancements**.

## Game Master

- **Call for Recall Knowledge** macro (in the Marquiste Macros compendium). Asks which skills could recall the knowledge and a DC (typed, or set from a creature's level), then posts a prompt card for everyone and a private summary for the GM. Each player's Recall Knowledge button is rolled by the GM's client against the hidden DC, and the summary fills in as players answer. A GM has to be connected. Setting: **Call for Recall Knowledge**.

## Compendiums

| Compendium | What is in it |
| --- | --- |
| **Common Enhancements** | The copied mutagens (with their effects) and a formula item for each. |
| **Alchemist Enhancements** | The Volatile Vial, Field Vials, Toxic Coatings, Quick Alchemy, Quick Vial, Create Consumable, the Alchemist Dedication, the Versatile Vial resource, the Alchemy Formula Book and the formula items for PF2e's tiered alchemical items. |
| **Bard Enhancements** | The three Versatile Performance actions. |
| **Wandering Chef Enhancements** | The Dedication and its feats, Quick Cooking, the Cooking Toolkit, the Cookbook, Ginger Chew, Cinnamon Seers, and the formula items for the tiered foods. |
| **Marquiste Macros** | Call for Recall Knowledge (GM only). |

The Alchemist Enhancements pack is switched off for the Compendium Browser's Equipment tab the first time the module runs, so its items stay out of the general equipment list. It is still in the Compendium sidebar, and you can tick it back on in the browser's settings.

## Item art and icons

- The site's high-resolution art is shown in the description of the Volatile Vial, the Field Vials, the Toxic Coatings and the Cooking Toolkit, to the right of the Appearance paragraph.
- The Volatile Vial and Field Vials have small, shaded vector icons in the style of Foundry's own potion icons, drawn to stay readable at small sizes.

## What it offers to other modules

- `game.modules.get("marquiste-additions").api` exposes `callForRecallKnowledge()`, the Quick Cooking registry (`quickCooking.registerOption({ id, label, icon, available(actor), use(actor) })`) and the bomb vial list (`bombVials`), which is how CorpseCap's Kitchen adds Flash Cook and has its Food Projectile cleaned up like a spent vial.
- The Cauldron, Kitchen and Library use this module's traits and helpers (the Library only for its source trait).

## Troubleshooting

Tick **Troubleshooting mode** when the module clashes with another module. A switch then appears for each feature (Fleeting trait, Mutable traits, Crafting tab layout, Formula sync, Alchemist actions, Bomb vial upkeep, Compendium Browser pack, Log activity), all on; switch them off one at a time to find the one that clashes. The switches only count while Troubleshooting mode is on, and the GM is told on loading if any are off. **Log activity** writes what the module is doing to the browser console (F12).

The Broken trait uses libWrapper when it is installed, and works without it.
