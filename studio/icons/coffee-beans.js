import { solid, gloss } from "./kit.js";
const C = { base: "#D9823B", shade: "#A85A1E", light: "#FFE2C2", crease: "#7A3F15" };
// Three roasted coffee beans, each an oval with an S-shaped crease. They crack one after another,
// like the first crack in a roaster. Each bean is drawn upright and turned by an inner group,
// so the pop animates the outer part group without fighting the turn.
const BEAN = "M0 -10 C5 -10 7.4 -5 7.4 0 C7.4 5 5 10 0 10 C-5 10 -7.4 5 -7.4 0 C-7.4 -5 -5 -10 0 -10 Z";
const CREASE = "M0.6 -8 C-3.2 -3.5 3.2 3.5 -0.6 8";
// The crease as a thin filled band, for the glyph knockout.
const CREASE_G = "M-0.4 -8.6 A1 1 0 0 1 1.6 -7.4 C-1.6 -3.4 4.4 3.2 0.4 8.6 A1 1 0 0 1 -1.6 7.4 C1.6 3.4 -4.4 -3.2 -0.4 -8.6 Z";
const BEANS = [["beanTop", 24, 13.5, 90], ["beanLeft", 14, 32, -28], ["beanRight", 34, 32, 28]];
const at = (x, y, r) => `transform="translate(${x} ${y}) rotate(${r})"`;
export default {
  name: "coffee-beans", label: "Coffee beans", group: "Drinks", story: "Beans crack one by one, roasting", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${BEANS.map(([n, x, y, r]) => `<g data-part="${n}"><g ${at(x, y, r)}>${solid(BEAN, C, 1.4)}
    <path d="${CREASE}" fill="none" stroke="${C.crease}" stroke-width="1.8" stroke-linecap="round"/>
    <path class="hl" d="M-4.6 -3 C-4.6 -5.6 -3.4 -7.4 -1.8 -8" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.6" stroke-linecap="round"/></g></g>`).join("\n  ")}
</svg>`,
  glyph: `
  ${BEANS.map(([n, x, y, r]) => `<g data-part="${n}"><g ${at(x, y, r)}><path d="${BEAN}"/><path class="ko" d="${CREASE_G}"/></g></g>`).join("\n  ")}`,
  line: `
  ${BEANS.map(([n, x, y, r]) => `<g data-part="${n}"><g ${at(x, y, r)}><path class="s" d="${BEAN}"/><path d="${CREASE}"/></g></g>`).join("\n  ")}`,
  parts: { beanTop: null, beanLeft: null, beanRight: null },
  motion: [
    { verb: "pop", part: "beanLeft", scale: 1.2 },
    { verb: "pop", part: "beanTop", scale: 1.2, delay: 230 },
    { verb: "pop", part: "beanRight", scale: 1.2, delay: 460 },
  ],
  pen: { 2: [9.8, 5.6], 4: [9.2, 5.6] },
};
