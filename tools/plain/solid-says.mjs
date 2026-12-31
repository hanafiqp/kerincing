// Where the rules in solid.mjs guess wrong. The numbers are the strokes of the plain drawing, counted from 0 in the order
// they are written (node tools/plain/pairs.mjs --count name shows them).
//   fill   fill it, though it is open, and let it run together with its neighbours     shut   the same, and draw the missing side
//   line   leave it a line     hole   cut its line out     cut   cut out all of it     both   a hole inside a shape, a line outside
//   bare   the sign needs no room round it: it is a hole
//   under  { 2: path }: a full shape under stroke 2, in the same part, for a thing drawn with loose lines
const CLOUD = { shut: [0], both: [1, 2], bare: true }, PIN = { cut: [1] }, BIN = { line: [0, 1] };
// Letters and arrows: nothing to fill, though a line in them closes.
const LETTERS = "omega phi intersect-set rupiah-sign baht-sign dong-sign sort-1-9 sort-9-1 sort-a-z sort-z-a u-turn-down chevrons-up chevrons-down-up chevrons-to-axis-vertical arrows-to-axis-vertical text-bold";
export const SAY = {
  ...Object.fromEntries(LETTERS.split(" ").map((n) => [n, { line: [...Array(20).keys()] }])),
  "hand-stop": { fill: [0, 1, 2, 3], under: { 3: "M13.5 19 H41.5 V30 A13.5 13.5 0 0 1 28 43.5 H26 C21 43.5 17 40 13.5 34 Z" } }, "cursor-hand": { fill: [0, 1, 2, 3], under: { 3: "M13 22 H41 V30.5 A13 13 0 0 1 28 43.5 H25.5 C21 43.5 18 41.8 15.5 38 L13 33 Z" } }, "hand-wave": { fill: [0, 1, 2], under: { 2: "M17.5 20 H38.5 V29.5 A13 13 0 0 1 25.5 42.5 H24 C20 42.5 17 40.4 14.4 37.7 L17.5 28.5 Z" } },
  "phone-off": { fill: [0, 1] }, unpin: { fill: [0, 1] },
  hourglass: { line: [2, 3], under: { 2: "M14 5.5 H34 V13 C34 20 14 28 14 35 V42.5 H34 V35 C34 28 14 20 14 13 Z" } },
  bicycle: { line: [0, 1] }, "folder-open": { line: [0] }, "copy-pages": { line: [0] }, "copy-plus": { line: [0] }, "coins-stack": { fill: [0] }, "chat-group": { fill: [1] },
  lightning: { shut: [0], both: [1] }, "cloud-upload": CLOUD, "cloud-download": CLOUD,
  ship: { shut: [0] }, car: { shut: [0] }, helicopter: { fill: [2] },
  "shopping-cart": { line: [0], under: { 0: "M11.8 12 H42 L38.4 29 A3.5 3.5 0 0 1 35 32.4 H18.4 A3.5 3.5 0 0 1 15 29.5 Z" } },
  wallet: { fill: [0] }, "sun-moon": { line: [0, 1] }, ticket: { fill: [0, 4], hole: [1, 2, 3] }, receipt: { fill: [0, 2] },
  "trash-can": BIN, "trash-bin": BIN,
  "settings-gear": { cut: [1] }, "map-pin": PIN, "map-pin-plus": PIN, "map-pin-check": PIN, "map-pin-off": PIN,
  key: { line: [0] }, "api-key": { line: [0] }, scissors: { line: [0, 2] }, search: { line: [0] },
  dog: { line: [0, 1], under: { 0: "M15.5 9.5 H32.5 C35.4 12 35.4 15 35.4 18.5 L35 30.5 C35 37.5 30.2 42 24 42 S13 37.5 13 30.5 L12.6 18.5 C12.6 15 12.6 12 15.5 9.5 Z" } },
  "towel-stack": { fill: [0, 2] }, sofa: { fill: [0, 2] }, kettle: { fill: [0, 2] }, "chef-hat": { fill: [0, 2] }, toilet: { line: [2] },
  bathrobe: { fill: [0, 1], hole: [2, 3, 4] }, "baby-bottle": { fill: [0, 2], line: [1] },
};
