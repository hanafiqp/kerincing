import { solid, gloss } from "./kit.js";
const C = { base: "#E3A469", shade: "#B9783F", light: "#F7D9B3" };
const BODY = "M8 22 H40 V38 A3 3 0 0 1 37 41 H11 A3 3 0 0 1 8 38 Z";
const LID = "M8 13 H40 A2 2 0 0 1 42 15 V20 A2 2 0 0 1 40 22 H8 A2 2 0 0 1 6 20 V15 A2 2 0 0 1 8 13 Z";
const HEART = "M24 21.5 C24 21.5 19 18.5 19 15.6 A2.6 2.6 0 0 1 24 14.6 A2.6 2.6 0 0 1 29 15.6 C29 18.5 24 21.5 24 21.5 Z";
export default {
  name: "box", label: "Gift box", group: "Room", story: "Lid lifts, a heart pops out", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="body">${solid(BODY, C)}
    <rect class="dt" x="21.5" y="22" width="5" height="10" fill="${C.light}" opacity=".9"/>
    <rect class="dt" x="12" y="31" width="8" height="5" rx="1" fill="${C.light}"/></g>
  <path data-part="gift" d="${HEART}" fill="#FF5C7A"/>
  <g data-part="lid">${solid(LID, C, 1.6)}
    <rect class="dt" x="21.5" y="13" width="5" height="9" fill="${C.light}"/>${gloss(10, 15, 9)}</g>
</svg>`,
  glyph: `
  <g data-part="body"><path d="${BODY}"/><rect class="ko" x="22.5" y="22" width="3" height="19"/></g>
  <path data-part="gift" d="${HEART}"/>
  <g data-part="lid"><path class="gap" d="${LID}"/><path d="${LID}"/><rect class="ko" x="22.5" y="13" width="3" height="9"/></g>`,
  line: `
  <g data-part="body"><path class="s" d="${BODY}"/><path d="M24 22 V41"/></g>
  <path data-part="gift" class="s" d="${HEART}"/>
  <g data-part="lid"><path class="s" d="${LID}"/><path d="M24 13 V22"/></g>`,
  parts: { body: null, gift: null, lid: null },
  motion: [{ verb: "open", part: "lid", hinge: [6, 22], angle: -38, lift: [0, -2], reveal: "gift", revealBy: -6, material: "soft" }],
};
