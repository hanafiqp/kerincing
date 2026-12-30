import { solid, gloss } from "./kit.js";
const C = { base: "#26B07E", shade: "#16865E", light: "#FFF6E4", jingle: "#FFC23D", jingleShade: "#D9961A" };
// Tambourine held up to face us, a little tipped: a wide wooden hoop round a pale skin, with
// round metal jingles set all the way round, sticking out past the rim. Shaken, it rocks and the jingles jangle.
const TILT = `transform="rotate(-14 24 24)"`;
const HOOP = "M6 22 A18 15.5 0 0 1 42 22 V25 A18 15.5 0 0 1 6 25 Z";
const SKIN = `cx="24" cy="22" rx="12.8" ry="10.6"`;
const J = [[24, 39.2], [7.8, 30], [40.2, 30], [12.2, 11], [35.8, 11]];
const jingle = (x, y) => `cx="${x}" cy="${y}" r="3.6"`;
export default {
  name: "tambourine", label: "Tambourine", group: "Music", story: "Shaken, the jingles jangle", color: C.base, accent: C.jingle,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="tambourine"><g ${TILT}>
    ${solid(HOOP, C, 1.6)}
    <ellipse ${SKIN} fill="${C.light}"/>
    ${J.map(([x, y]) => `<circle ${jingle(x, y)} fill="${C.jingle}"/><circle class="dt" cx="${x}" cy="${y}" r="1.4" fill="${C.jingleShade}"/>`).join("")}
    ${gloss(20, 8.6, 8)}</g></g>
</svg>`,
  glyph: `
  <g data-part="tambourine"><g ${TILT}><path d="${HOOP}"/><ellipse class="ko" ${SKIN}/>
    ${J.map(([x, y]) => `<circle class="gap" ${jingle(x, y)}/><circle ${jingle(x, y)}/>`).join("")}</g></g>`,
  line: `
  <g data-part="tambourine"><g ${TILT}><path class="s" d="${HOOP}"/><ellipse class="s lt" ${SKIN}/>
    ${J.map(([x, y]) => `<circle class="s ac" ${jingle(x, y)}/>`).join("")}</g></g>`,
  parts: { tambourine: null },
  motion: [{ verb: "ring", sfx: "ice", part: "tambourine", pivot: [24, 40], style: "rattle", amp: 7 }],
  pen: { 0: [23, 7.4] },
};
