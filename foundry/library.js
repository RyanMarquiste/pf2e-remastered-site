// CorpseCap's Library: the Bottomless Tome, a book that takes in other books. Called from build.js, which supplies the shared helpers.
//
// It is built the way PF2e builds its own extradimensional containers (the Spacious Pouch): a "backpack" item whose Bulk capacity and ignored Bulk are the same number, so
// everything stored inside weighs nothing, while the Tome itself stays Light Bulk. PF2e keeps those two numbers as whole Bulk, so the capacity is counted in Bulk and a Light
// book is a tenth of a Bulk: 1 Bulk holds 10 Light books, 2 hold 20, 5 hold 50 and 10 hold 100 (or that many books of 1 Bulk). The limit is the Bulk of the books, so books of Light
// Bulk or 1 Bulk may go in. That a stored item must be a book of Light or 1 Bulk is text; PF2e's containers
// have no rule for what may go in them.
module.exports = function buildLibrary({ items, publication, makeId }) {
  const IMG = "icons/sundries/books/book-embossed-jewel-blue-red.webp";
  const tiers = [
    { name: "Lesser", level: 3, gp: 60, books: 10, bulk: 1 },
    { name: "Moderate", level: 7, gp: 250, books: 20, bulk: 2 },
    { name: "Greater", level: 11, gp: 1200, books: 50, bulk: 5 },
    { name: "Major", level: 15, gp: 6000, books: 100, bulk: 10 },
  ];

  for (const t of tiers) {
    items.push({
      _id: makeId(`item:Bottomless Tome:${t.name}`),
      img: IMG,
      name: `Bottomless Tome (${t.name})`,
      type: "backpack",
      system: {
        slug: `bottomless-tome-${t.name.toLowerCase()}`,
        baseItem: null,
        // The Tome is Light Bulk whatever it holds. Capacity and ignored are the same, so all of the Bulk stored in it is ignored.
        bulk: { value: 0.1, heldOrStowed: 0.1, capacity: t.bulk, ignored: t.bulk },
        collapsed: false,
        containerId: null,
        description: {
          value:
            "<p><em>A thick, heavy book bound in dark leather, with a clasp of tarnished silver. Its pages stay blank until another book is pressed to the cover, when the book sinks into the page like a stone into still water, and the page ripples and settles.</em></p>" +
            "<p><strong>Usage</strong> held in 1 hand; <strong>Bulk</strong> L</p><hr />" +
            "<p>The pages of a Bottomless Tome open into an extradimensional space that holds other books. You Interact to press a book to the cover and stow it, and to draw one out again. " +
            `It holds books and nothing else. A book is any bound book, such as a spellbook, a formula book, a cookbook or an ordinary book, and it must be of Light Bulk or 1 Bulk. The books together can't be more than ${t.bulk} Bulk (${t.books} books of Light Bulk, or ${t.bulk} of 1 Bulk).</p>` +
            "<p>The books inside weigh nothing. The Bulk of a Bottomless Tome is always light, however many books it holds. A book inside the Tome can't be read or used until you take it out. " +
            "A book in the Tome can't be detected by magic that detects only things on the same plane.</p>" +
            `<p><strong>Capacity</strong> ${t.bulk} Bulk of books (${t.books} Light books, or ${t.bulk} books of 1 Bulk)</p>`,
        },
        hardness: 0,
        hp: { max: 0, value: 0 },
        level: { value: t.level },
        material: { grade: null, type: null },
        price: { value: { gp: t.gp } },
        publication,
        quantity: 1,
        rules: [],
        size: "med",
        stowing: true,
        traits: { rarity: "common", value: ["extradimensional", "magical"] },
        usage: { value: "held-in-one-hand" },
      },
    });
  }
};
