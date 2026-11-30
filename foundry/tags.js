// The global tags: the name of each package, in a long and a short form, for use in item, feat and ability names. Change a tag here, run
// `node foundry/build.js`, and every name built from it follows, including the links between items (their ids come from the names' seeds, not the tags).
//   long  - the full name, such as for a publication title
//   short - the short form that can be added to a name (no item uses it now: each item names its source with a trait and a Source line instead)
// Marquiste is the Marquiste Additions module and its homebrew in general; the Cauldron is the CorpseCap's Cauldron module; the Kitchen is the CorpseCap's Kitchen module; the Library is the CorpseCap's Library module.
// The module scripts (foundry/marquiste-additions/scripts) are not built and cannot read these. The items that carry the Marquiste tag in their names no longer
// do (they are told apart by the source trait and the Source line), but quick-alchemy.js still accepts the old name "Quick Alchemy (Marquiste)" for characters who have it.
module.exports = {
  marquiste: { long: "Marquiste", short: "(M)" },
  cauldron: { long: "CorpseCap's Cauldron", short: "(CCC)" },
  kitchen: { long: "CorpseCap's Kitchen", short: "(CCK)" },
  library: { long: "CorpseCap's Library", short: "(CCL)" },
};
