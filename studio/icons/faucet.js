import { solid, gloss } from "./kit.js";
const C = { base: "#84A0C6", shade: "#5F7BA3", light: "#E1E9F5", deck: "#C7CFDB", deckShade: "#A3AEBE", water: "#5BB8FF" };
const DECK = "M6 41 H42 A2 2 0 0 1 44 43 V44 H4 V43 A2 2 0 0 1 6 41 Z";
// Column and spout in one outline; the spout tip opens downward at x 33..38.
const BODY = "M9 41 V20 A2 2 0 0 1 11 18 H18 A2 2 0 0 1 20 20 H33 A5 5 0 0 1 38 25 V28 A1 1 0 0 1 37 29 H34 A1 1 0 0 1 33 28 V26 A1.5 1.5 0 0 0 31.5 24.5 H20 V41 Z";
// Single lever: a hub sitting on the column with an arm reaching right.
const LEVER = "M11.5 18 V14.1 A1.6 1.6 0 0 1 13.1 12.5 H26.4 A1.6 1.6 0 0 1 28 14.1 A1.6 1.6 0 0 1 26.4 15.7 H17.5 V18 Z";
// Line layer: a deeper spout arm (its top level with the column) and a lever paddle that sits flush on top
// (no thin gap under it), so fun has less navy ink.
const BODY_L = "M9 38.5 V20 A2 2 0 0 1 11 18 H33 A5.5 5.5 0 0 1 38.5 23.5 V28 A1 1 0 0 1 37.5 29 H33.5 A1 1 0 0 1 32.5 28 V26.5 A1.5 1.5 0 0 0 31 25 H20 V38.5 Z";
export default {
  name: "faucet", label: "Faucet", group: "Room", story: "Lever lifts, water pours out", color: C.base, accent: "#4fb3ee",
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(DECK, { base: C.deck, shade: C.deckShade }, 1)}
  <rect data-part="water" x="34" y="29.5" width="3" height="11.5" rx="1.5" fill="${C.water}" opacity="0"/>
  ${solid(BODY, C, 1.2)}${gloss(22, 21, 8)}
  <g data-part="lever">${solid(LEVER, C, 1)}</g>
</svg>`,
  glyph: `
  <path d="${DECK}"/>
  <rect data-part="water" x="34" y="29.5" width="3" height="11.5" rx="1.5" opacity="0"/>
  <path d="${BODY}"/>
  <g data-part="lever"><path class="gap" d="${LEVER}"/><path d="${LEVER}"/></g>`,
  line: `
  <rect class="s" x="4" y="38.5" width="40" height="6" rx="3"/>
  <path data-part="water" class="liq" d="M35.5 31 V39.5" opacity="0"/>
  <path class="s" d="${BODY_L}"/>
  <path data-part="lever" class="s" d="M11.5 18 V13 A2.5 2.5 0 0 1 14 10.5 H26.5 A2.5 2.5 0 0 1 29 13 V14.5 A3.5 3.5 0 0 1 25.5 18 Z"/>`,
  parts: { water: null, lever: null },
  motion: [{ verb: "pour", sfx: "water", part: "lever", pivot: [14.5, 18], angle: -25, hold: 900, stream: "water" }],
  pen: { 0: "M42.7 41.5 L5.3 41.5", 2: [69.2, 7.2] },
};
