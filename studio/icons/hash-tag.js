import { solid } from "./kit.js";
const C = { base: "#F59E0B", shade: "#C97A05" };
// One outline: two uprights and two rungs, 7 wide, leaning a little.
const HASH = "M13.5 8.5 A3.5 3.5 0 0 1 20.5 8.5 V13.5 H27.5 V8.5 A3.5 3.5 0 0 1 34.5 8.5 V13.5 H39.5 A3.5 3.5 0 0 1 39.5 20.5 H34.5 V27.5 H39.5 A3.5 3.5 0 0 1 39.5 34.5 H34.5 V39.5 A3.5 3.5 0 0 1 27.5 39.5 V34.5 H20.5 V39.5 A3.5 3.5 0 0 1 13.5 39.5 V34.5 H8.5 A3.5 3.5 0 0 1 8.5 27.5 H13.5 V20.5 H8.5 A3.5 3.5 0 0 1 8.5 13.5 H13.5 Z M20.5 20.5 V27.5 H27.5 V20.5 Z";
const LEAN = "translate(3 0) skewX(-7)";
export default {
  name: "hash-tag", label: "Hashtag", group: "Code & git", story: "Hash hops up, lands with a thump", color: C.base,
  body: "ui", size: 1.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="hash"><g transform="${LEAN}"><path class="sh" d="${HASH}" fill="${C.shade}" fill-rule="evenodd" transform="translate(0 1.6)"/><path d="${HASH}" fill="${C.base}" fill-rule="evenodd"/></g></g>
</svg>`,
  glyph: `
  <g data-part="hash"><path d="${HASH}" fill-rule="evenodd" transform="${LEAN}"/></g>`,
  line: `
  <g data-part="hash"><path class="s" d="${HASH}" fill-rule="evenodd" transform="${LEAN}"/></g>`,
  parts: { hash: null },
  motion: [
    { verb: "slide", part: "hash", by: [0, -6], hold: 30, material: "drawer", sfx: "hash" },
  ],
  pen: { 0: "M17 6.4 V41.6 M31 6.4 V41.6 M6.4 17 H41.6 M6.4 31 H41.6" },
};
