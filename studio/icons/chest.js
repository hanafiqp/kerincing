import { solid, gloss } from "./kit.js";
const C = { base: "#C8773D", shade: "#94511F", gold: "#F7C53F", goldShade: "#C9951A", coin: "#FFD84D" };
const BODY = "M7 25 H41 V38 A3 3 0 0 1 38 41 H10 A3 3 0 0 1 7 38 Z";
const LID = "M7 25 V19 A6 6 0 0 1 13 13 H35 A6 6 0 0 1 41 19 V25 Z";
export default {
  name: "chest", label: "Chest", group: "Leisure", story: "Latch flips, lid opens, coins rise", color: C.base,
  body: "wood", size: 1.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="body">${solid(BODY, C)}
    <rect class="dt" x="12" y="25" width="3.5" height="16" fill="${C.gold}"/><rect class="dt" x="32.5" y="25" width="3.5" height="16" fill="${C.gold}"/>
    <rect class="dt" x="21.8" y="26.5" width="4.4" height="2.6" rx=".8" fill="${C.goldShade}"/></g>
  <g data-part="coins">
    <circle cx="19" cy="22" r="2.8" fill="${C.coin}" stroke="${C.goldShade}" stroke-width=".8"/>
    <circle cx="29" cy="22" r="2.8" fill="${C.coin}" stroke="${C.goldShade}" stroke-width=".8"/>
    <circle cx="24" cy="21" r="2.8" fill="${C.coin}" stroke="${C.goldShade}" stroke-width=".8"/></g>
  <g data-part="lid">${solid(LID, C, 1.6)}
    <rect class="dt" x="12" y="13" width="3.5" height="12" fill="${C.gold}"/><rect class="dt" x="32.5" y="13" width="3.5" height="12" fill="${C.gold}"/>${gloss(17, 15.5, 12)}
    <g data-part="latch"><rect x="21" y="21.5" width="6" height="7.5" rx="1.6" fill="${C.gold}"/><circle class="dt" cx="24" cy="25.5" r="1.1" fill="${C.goldShade}"/></g></g>
</svg>`,
  glyph: `
  <g data-part="body"><path d="${BODY}"/><rect class="ko dt" x="13" y="25" width="2" height="16"/><rect class="ko dt" x="33" y="25" width="2" height="16"/></g>
  <g data-part="coins"><circle cx="19" cy="22" r="3"/><circle cx="29" cy="22" r="3"/><circle class="gap" cx="24" cy="21" r="3"/><circle cx="24" cy="21" r="3"/></g>
  <g data-part="lid"><path class="gap" d="${LID}"/><path d="${LID}"/><rect class="ko dt" x="13" y="13" width="2" height="12"/><rect class="ko dt" x="33" y="13" width="2" height="12"/>
    <g data-part="latch"><rect class="gap" x="20.5" y="21" width="7" height="8.5" rx="2.6"/><rect x="20.5" y="21" width="7" height="8.5" rx="2.6"/><circle class="ko" cx="24" cy="25.5" r="1.4"/></g></g>`,
  line: `
  <g data-part="body"><path class="s" d="${BODY}"/><path class="dt" d="M14 28 V41 M34 28 V41"/></g>
  <g data-part="coins"><circle class="s lt" cx="19" cy="22" r="2.8"/><circle class="s lt" cx="29" cy="22" r="2.8"/><circle class="s lt" cx="24" cy="21" r="2.8"/></g>
  <g data-part="lid"><path class="s" d="${LID}"/><path class="dt" d="M14 13 V25 M34 13 V25"/>
    <g data-part="latch"><rect class="s lt" x="20.5" y="21" width="7" height="8.5" rx="2.6"/><circle class="dot dt" cx="24" cy="25.5" r="1.2"/></g></g>`,
  parts: { body: null, coins: null, lid: null, latch: "lid" },
  motion: [{ verb: "open", part: "lid", hinge: [7, 25], angle: -20, lift: [0, -1], latches: "latch", reveal: "coins", revealBy: -6, material: "hard" }],
  pen: { 0: [39.2, 6.9], 5: [29, 6.3] },
};
