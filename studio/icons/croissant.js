import { solid, gloss } from "./kit.js";
const C = { base: "#F4A340", shade: "#C9741A", light: "#FFE2B0" };
// A croissant as five rolled lobes: a fat middle, two side lobes and two thin tips curling down.
// It tears along the seam between the middle and the right lobe (a real fold line, so no crack shows at rest).
const L = {
  tipL: [9, 30, 4.2, 6, -40], midL: [15.5, 24, 6.5, 9, -22], mid: [24, 21, 7.5, 10.5, 0],
  midR: [32.5, 24, 6.5, 9, 22], tipR: [39, 30, 4.2, 6, 40],
};
const at = ([cx, cy, rx, ry, rot]) => `cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"${rot ? ` transform="rotate(${rot} ${cx} ${cy})"` : ""}`;
const lobe = (k) => {
  const [cx, cy, rx, ry, rot] = L[k];
  return `<ellipse class="sh" cx="${cx}" cy="${cy + 1.2}" rx="${rx}" ry="${ry}"${rot ? ` transform="rotate(${rot} ${cx} ${cy + 1.2})"` : ""} fill="${C.shade}"/><ellipse ${at(L[k])} fill="${C.base}"/>`;
};
const CRUMBS = [[29, 13], [30.5, 21], [29.5, 29]];
export default {
  name: "croissant", label: "Croissant", group: "Food", story: "Croissant tears in two, flakes fly", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="right">${lobe("tipR")}${lobe("midR")}
    <path class="dt" d="M31 19 Q34 22 33.5 28" fill="none" stroke="${C.light}" stroke-width="1.6" stroke-linecap="round"/></g>
  <g data-part="left">${lobe("tipL")}${lobe("midL")}${lobe("mid")}
    <path class="dt" d="M17 19 Q14 22 14.5 28" fill="none" stroke="${C.light}" stroke-width="1.6" stroke-linecap="round"/>
    ${gloss(20, 15, 6)}</g>
  <g data-part="flecks" opacity="0">${CRUMBS.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.4" fill="${C.shade}"/>`).join("")}</g>
</svg>`,
  glyph: `
  <g data-part="right"><ellipse ${at(L.tipR)}/><ellipse class="gap" ${at(L.midR)}/><ellipse ${at(L.midR)}/></g>
  <g data-part="left"><ellipse ${at(L.tipL)}/><ellipse class="gap" ${at(L.midL)}/><ellipse ${at(L.midL)}/>
    <ellipse class="gap" ${at(L.mid)}/><ellipse ${at(L.mid)}/></g>
  <g data-part="flecks" opacity="0">${CRUMBS.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.4"/>`).join("")}</g>`,
  line: `
  <g data-part="right"><ellipse class="s" ${at(L.tipR)}/><ellipse class="s" ${at(L.midR)}/></g>
  <g data-part="left"><ellipse class="s" ${at(L.tipL)}/><ellipse class="s" ${at(L.midL)}/><ellipse class="s" ${at(L.mid)}/></g>
  <g data-part="flecks" opacity="0">${CRUMBS.map(([x, y]) => `<circle class="dot" cx="${x}" cy="${y}" r="1"/>`).join("")}</g>`,
  parts: { right: null, left: null, flecks: null },
  motion: [{ verb: "tear", sfx: "rustle", a: "left", b: "right", hingeA: [20, 31], hingeB: [32, 32], angleA: -6, angleB: 14, driftB: [3, 1.5], flecks: "flecks" }],
  pen: { 0: "M40.03 34.51 L39.52 32.25 Q39 30 39.52 27.75 L40.03 25.49", 2: "M10.03 34.51 L9.52 32.25 Q9 30 9.52 27.75 L10.03 25.49", 3: [30.8, 5.6], 4: [41.6, 5.6] },
};
