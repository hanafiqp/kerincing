import { solid, gloss } from "./kit.js";
const C = { base: "#3FB65F", shade: "#2A9047", light: "#FFF6DE", pawn: "#FF4D6D", pawnShade: "#D9304F" };
const rr = (x, y, w, h, r) => `M${x + r} ${y} H${x + w - r} A${r} ${r} 0 0 1 ${x + w} ${y + r} V${y + h - r} A${r} ${r} 0 0 1 ${x + w - r} ${y + h} H${x + r} A${r} ${r} 0 0 1 ${x} ${y + h - r} V${y + r} A${r} ${r} 0 0 1 ${x + r} ${y} Z`;
// A cross-and-circle race board seen from above (the Ludo family), with a big pawn standing in the middle.
const BOARD = rr(5, 5, 38, 38, 4);
const CROSS = "M17 9 H31 V17 H39 V31 H31 V39 H17 V31 H9 V17 H17 Z";
const HOMES = [[11.5, 11.5], [36.5, 11.5], [11.5, 36.5], [36.5, 36.5]];
// Pawn: a round head on a bell-shaped body, base centre (cx, by).
const PX = 24, PY = 28.4;
const PAWN_BODY = `M${PX - 6} ${PY} Q${PX - 6} ${PY - 4} ${PX - 2.6} ${PY - 7.8} H${PX + 2.6} Q${PX + 6} ${PY - 4} ${PX + 6} ${PY} Q${PX + 6} ${PY + 1.4} ${PX + 4.6} ${PY + 1.4} H${PX - 4.6} Q${PX - 6} ${PY + 1.4} ${PX - 6} ${PY} Z`;
const PAWN_HEAD = `M${PX - 4} ${PY - 10.6} A4 4 0 1 0 ${PX + 4} ${PY - 10.6} A4 4 0 1 0 ${PX - 4} ${PY - 10.6} Z`;
export default {
  name: "board-game", label: "Board game", group: "Games & toys", story: "Pawn hops to the next square", color: C.base, accent: C.pawn,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BOARD, C, 1.8)}
  <path d="${CROSS}" fill="${C.light}"/>
  ${HOMES.map(([x, y]) => `<circle class="dt" cx="${x}" cy="${y}" r="2.6" fill="${C.light}" opacity=".7"/>`).join("")}
  <path class="dt" d="M24 12 V36 M12 24 H36" stroke="${C.base}" stroke-width="1.4" stroke-dasharray="1.6 3" opacity=".5"/>
  ${gloss(10, 7.2, 8)}
  <g data-part="move"><g data-part="pawn">
    <path d="${PAWN_BODY}" fill="${C.pawn}"/><path d="${PAWN_HEAD}" fill="${C.pawn}"/>
    <circle class="hl" cx="${PX - 1.2}" cy="${PY - 11.8}" r=".9" fill="#fff" opacity=".6"/></g></g>
</svg>`,
  glyph: `
  <path d="${BOARD}"/><path class="ko" d="${CROSS}"/>
  ${HOMES.map(([x, y]) => `<circle class="ko dt" cx="${x}" cy="${y}" r="2.4"/>`).join("")}
  <g data-part="move"><g data-part="pawn"><path class="gap" d="${PAWN_BODY} ${PAWN_HEAD}"/><path d="${PAWN_BODY}"/><path d="${PAWN_HEAD}"/></g></g>`,
  line: `
  <path class="s" d="${BOARD}"/><path class="s lt" d="${CROSS}"/>
  ${HOMES.map(([x, y]) => `<circle class="dot dt" cx="${x}" cy="${y}" r="1.6"/>`).join("")}
  <g data-part="move"><g data-part="pawn"><path class="s ac" d="${PAWN_BODY}"/><path class="s ac" d="${PAWN_HEAD}"/></g></g>`,
  parts: { move: null, pawn: "move" },
  // Outer group carries the pawn out along the right arm; the inner group hops (snap slide: click up, click on landing).
  motion: [
    { verb: "slide", part: "move", by: [9, 0], material: "none", hold: 450 },
    { verb: "slide", part: "pawn", by: [0, -6], material: "switch", hold: 140 },
  ],
  pen: { 0: [38, 7.4] },
};
