import { solid } from "./kit.js";
const C = { base: "#E89B45", shade: "#B8702A", light: "#FFE9CC", chip: "#7A4526" };
// The cookie a site leaves behind: round, chocolate chips, one bite out of the top right corner.
const COOKIE = "M25.5 5 A5.6 5.6 0 0 0 31 12.6 A6.2 6.2 0 0 0 36 20.4 A5.8 5.8 0 0 0 43 23.4 A19 19 0 1 1 25.5 5 Z";
const CHIPS = [[17.5, 15.5, 2.9], [14.5, 28, 2.7], [25.5, 25.5, 2.9], [32.5, 33, 2.7]];
const CRUMBS = [["c1", 36.4, 8.6, 3.1], ["c2", 42.4, 15.4, 2.4]];
export default {
  name: "website-cookie", label: "Website cookie", group: "Browser & web", story: "A bite crunches, crumbs fall", color: C.base, accent: C.chip,
  body: "food", size: 0.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="cookie">${solid(COOKIE, C, 1.8)}
    ${CHIPS.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.chip}"/>`).join("")}<circle class="dt" cx="22.5" cy="36" r="2.1" fill="${C.chip}"/>
    <path class="hl" d="M9.6 20.5 A15 15 0 0 1 13.5 13.4" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.8" stroke-linecap="round"/></g>
  ${CRUMBS.map(([n, x, y, r]) => `<circle data-part="${n}" cx="${x}" cy="${y}" r="${r}" fill="${C.base}"/>`).join("")}
</svg>`,
  glyph: `
  <g data-part="cookie"><path d="${COOKIE}"/>${CHIPS.map(([x, y, r]) => `<circle class="ko" cx="${x}" cy="${y}" r="${r}"/>`).join("")}<circle class="ko dt" cx="22.5" cy="36" r="2"/></g>
  ${CRUMBS.map(([n, x, y, r]) => `<circle data-part="${n}" cx="${x}" cy="${y}" r="${r}"/>`).join("")}`,
  line: `
  <g data-part="cookie"><path class="s" d="${COOKIE}"/>${CHIPS.map(([x, y]) => `<circle class="dot" cx="${x}" cy="${y}" r="1.6"/>`).join("")}<circle class="dot dt" cx="22.5" cy="36" r="1.6"/></g>
  ${CRUMBS.map(([n, x, y, r]) => `<circle data-part="${n}" class="s" cx="${x}" cy="${y}" r="${r}"/>`).join("")}`,
  parts: { cookie: null, c1: null, c2: null },
  glass: { front: ["cookie"], back: ["c1", "c2"] },
  motion: [
    { verb: "ring", sfx: "crunch", part: "cookie", pivot: [24, 24], style: "swing", amp: 8, cycles: 2, tone: "none" },
    { verb: "slide", sfx: "none", part: "c1", by: [2, 7], hold: 160, delay: 80, material: "none" },
    { verb: "slide", sfx: "none", part: "c2", by: [2.5, 6], hold: 160, delay: 180, material: "none" },
  ],
  pen: { 0: [32, 7.4] },
};
