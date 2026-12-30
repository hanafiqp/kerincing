import { solid, gloss } from "./kit.js";
const C = { base: "#9C2B4E", shade: "#74203A", light: "#F2C9D6", key: "#E8B83A", keyShade: "#B98B1C", ring: "#B8C2D1", peg: "#5A6272" };
// Old-style hotel key and its big fob, both hanging from one ring on a peg.
// Drawn hanging straight down from the ring at (24,8), then tilted apart.
const KEY = "M22.5 22.79 A5.5 5.5 0 1 1 25.5 22.79 V34 H29 V37 H25.5 V40 H28 V43 H24 A1.5 1.5 0 0 1 22.5 41.5 Z M22 17.5 A2 2 0 1 0 26 17.5 A2 2 0 1 0 22 17.5 Z";
const FOB = "M24 11 C27 11 30.5 16 30.5 22 V38 A6 6 0 0 1 24.5 44 H23.5 A6 6 0 0 1 17.5 38 V22 C17.5 16 21 11 24 11 Z M22.2 15.5 A1.8 1.8 0 1 0 25.8 15.5 A1.8 1.8 0 1 0 22.2 15.5 Z";
const RING = "M20 8 A4 4 0 1 0 28 8 A4 4 0 1 0 20 8 Z M21.8 8 A2.2 2.2 0 1 1 26.2 8 A2.2 2.2 0 1 1 21.8 8 Z";
// Line layer (fun): the key bow is solid and the fob a bit wider, so color outweighs outline.
const FOB_L = "M24 10.5 C28 10.5 32 16 32 22 V38 A6 6 0 0 1 26 44 H22 A6 6 0 0 1 16 38 V22 C16 16 20 10.5 24 10.5 Z";
export default {
  name: "room-key", label: "Room key", group: "Room", story: "Key and fob swing on the hook, clink", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="keyset" fill-rule="evenodd">
    <g transform="rotate(28 24 8)">${solid(KEY, { base: C.key, shade: C.keyShade }, 1)}</g>
    <g data-part="fob"><g transform="rotate(-22 24 8)">
      ${solid(FOB, C, 1.2)}
      <rect x="20.5" y="26" width="7" height="10" rx="1.5" fill="${C.light}"/>
      <rect class="dt" x="22" y="28.5" width="4" height="1.6" rx=".8" fill="${C.base}"/><rect class="dt" x="22" y="32" width="4" height="1.6" rx=".8" fill="${C.base}"/>
      ${gloss(19.5, 21, 4)}</g></g>
    <path d="${RING}" fill="${C.ring}"/></g>
  <circle cx="24" cy="4.6" r="1.9" fill="${C.peg}"/>
</svg>`,
  glyph: `
  <g data-part="keyset" fill-rule="evenodd">
    <g transform="rotate(28 24 8)"><path d="${KEY}"/></g>
    <g data-part="fob"><g transform="rotate(-22 24 8)"><path class="gap" d="${FOB}"/><path d="${FOB}"/>
      <rect class="ko" x="20.5" y="26" width="7" height="10" rx="1.5"/></g></g>
    <path class="gap" d="${RING}"/><path d="${RING}"/></g>
  <circle class="gap" cx="24" cy="4.6" r="1.9"/><circle cx="24" cy="4.6" r="1.9"/>`,
  line: `
  <g data-part="keyset" fill-rule="evenodd">
    <g transform="rotate(28 24 8)"><path class="s lt" d="${KEY.slice(0, KEY.indexOf(" M22 17.5"))}"/></g>
    <g data-part="fob"><g transform="rotate(-22 24 8)"><path class="s" d="${FOB_L}"/><rect class="s lt" x="20.5" y="26" width="7" height="10" rx="2.5"/></g></g>
    <circle cx="24" cy="8" r="3.1"/></g>
  <circle class="dot" cx="24" cy="4.6" r="1.6"/>`,
  parts: { keyset: null, fob: "keyset" },
  motion: [{ verb: "ring", part: "keyset", pivot: [24, 4.6], amp: 12, cycles: 2, tone: "tick", lag: { part: "fob", pivot: [24, 9], amp: 18 } }],
  pen: { 1: [14.6, 6.3] },
};
