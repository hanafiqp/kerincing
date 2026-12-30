import { solid } from "./kit.js";
const C = { base: "#5B6CFF", shade: "#3D4CD1" };
// Build, test, deploy: three stages, each pointing to the next.
const ONE = "M7 10.5 H11.6 A2.5 2.5 0 0 1 13.8 11.8 L18.4 22.8 A3 3 0 0 1 18.4 25.2 L13.8 36.2 A2.5 2.5 0 0 1 11.6 37.5 H7 A3 3 0 0 1 4 34.5 V13.5 A3 3 0 0 1 7 10.5 Z";
const TWO = "M18.7 10.5 H24.3 A2.5 2.5 0 0 1 26.5 11.8 L31.1 22.8 A3 3 0 0 1 31.1 25.2 L26.5 36.2 A2.5 2.5 0 0 1 24.3 37.5 H18.7 A1.6 1.6 0 0 1 17.2 35.3 L21.6 25 A2.6 2.6 0 0 0 21.6 23 L17.2 12.7 A1.6 1.6 0 0 1 18.7 10.5 Z";
const THREE = "M31.5 10.5 H37.1 A2.5 2.5 0 0 1 39.3 11.8 L43.9 22.8 A3 3 0 0 1 43.9 25.2 L39.3 36.2 A2.5 2.5 0 0 1 37.1 37.5 H31.5 A1.6 1.6 0 0 1 30 35.3 L34.4 25 A2.6 2.6 0 0 0 34.4 23 L30 12.7 A1.6 1.6 0 0 1 31.5 10.5 Z";
export default {
  name: "pipeline", label: "Pipeline", group: "Build & deploy", story: "Stages turn green, one by one", color: C.base, glowColor: "#4ADE80",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(ONE, C, 1.6)}${solid(TWO, C, 1.6)}
  <path data-part="one" d="${ONE}" fill="#34C96B" opacity="0"/><path data-part="two" d="${TWO}" fill="#34C96B" opacity="0"/>
  <g data-part="last">${solid(THREE, C, 1.6)}<path data-part="three" d="${THREE}" fill="#34C96B" opacity="0"/></g>
</svg>`,
  glyph: `
  <path d="${ONE}"/><path d="${TWO}"/>
  <circle data-part="one" class="ko" cx="10.5" cy="24" r="3" opacity="0"/><circle data-part="two" class="ko" cx="26" cy="24" r="3" opacity="0"/>
  <g data-part="last"><path d="${THREE}"/><circle data-part="three" class="ko" cx="39" cy="24" r="3" opacity="0"/></g>`,
  line: `
  <path class="s" d="${ONE}"/><path class="s" d="${TWO}"/>
  <path data-part="one" class="lit" d="${ONE}" opacity="0"/><path data-part="two" class="lit" d="${TWO}" opacity="0"/>
  <g data-part="last"><path class="s" d="${THREE}"/><path data-part="three" class="lit" d="${THREE}" opacity="0"/></g>`,
  parts: { one: null, two: null, last: null, three: "last" },
  glass: { front: [], back: [] },
  motion: [
    { verb: "light", sequence: ["one", "two", "three"], fill: true, hold: 420, tone: "beep" },
    { verb: "pop", part: "last", scale: 1.12, tone: "none", sfx: "success", delay: 900 },
  ],
  pen: { 0: [58.4, 6.2], 4: [11.6, 6.2] },
};
