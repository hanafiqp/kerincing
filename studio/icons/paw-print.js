import { solid } from "./kit.js";
const C = { base: "#F59E42", shade: "#C9741C", light: "#FFE2C2" };
// Pet-friendly paw: one big pad, four toe beans in an arc. Toes press in one by one, then the pad, and a woof.
const PAD = "M24 26 C29.8 26 34.5 31 34.5 36.2 C34.5 40.4 31.4 42.6 28.2 42 C26.6 41.7 25.3 41 24 41 C22.7 41 21.4 41.7 19.8 42 C16.6 42.6 13.5 40.4 13.5 36.2 C13.5 31 18.2 26 24 26 Z";
const TOES = [[9.6, 22.8, -28, 3.9, 5], [18.2, 12.8, -8, 4, 5.3], [29.8, 12.8, 8, 4, 5.3], [38.4, 22.8, 28, 3.9, 5]];
const toe = (i, attrs, k = 0) => {
  const [x, y, a, rx, ry] = TOES[i];
  return `<g data-part="toe${i + 1}"><ellipse ${attrs} cx="${x}" cy="${y}" rx="${rx - k}" ry="${ry - k}" transform="rotate(${a} ${x} ${y})"/></g>`;
};
const toes = (attrs, k) => TOES.map((_, i) => toe(i, attrs, k)).join("");
export default {
  name: "paw-print", label: "Pet friendly", group: "Concierge", story: "Toes press in one by one, then woof", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${toes(`fill="${C.base}"`)}
  <g data-part="pad">${solid(PAD, C, 1.4)}<ellipse class="hl" cx="20" cy="31" rx="2.6" ry="1.4" fill="#fff" opacity=".35" transform="rotate(-30 20 31)"/></g>
</svg>`,
  glyph: `
  ${toes("")}
  <g data-part="pad"><path d="${PAD}"/></g>`,
  line: `
  ${toes('class="s"', 0.2)}
  <g data-part="pad"><path class="s" d="${PAD}"/></g>`,
  parts: { toe1: null, toe2: null, toe3: null, toe4: null, pad: null },
  motion: [
    { verb: "pop", part: "toe1", scale: 1.22, tone: "none" },
    { verb: "pop", part: "toe2", scale: 1.22, tone: "none", delay: 90 },
    { verb: "pop", part: "toe3", scale: 1.22, tone: "none", delay: 180 },
    { verb: "pop", part: "toe4", scale: 1.22, tone: "none", delay: 270 },
    { verb: "pop", sfx: "woof", part: "pad", scale: 1.12, delay: 380 },
  ],
  pen: { 4: [6.2, 5.6] },
};
