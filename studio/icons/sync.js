import { solid, gloss } from "./kit.js";
const C = {base: "#7C6CF2",shade: "#5B4BD1",light: "#E5E0FF"};
const TOP = "M8.03 18.19 A17 17 0 0 1 36.63 12.62 L39.98 9.61 L37.37 22.12 L28.09 20.32 L31.43 17.31 A10 10 0 0 0 14.6 20.58 A3.5 3.5 0 0 1 8.03 18.19 Z";
const BOTTOM = "M39.97 29.81 A17 17 0 0 1 11.37 35.38 L8.02 38.39 L10.63 25.88 L19.91 27.68 L16.57 30.69 A10 10 0 0 0 33.4 27.42 A3.5 3.5 0 0 1 39.97 29.81 Z";
export default {
  name: "sync", label: "Sync", group: "Files & documents", story: "Two arrows chase round one full turn", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="arrows">${solid(TOP, C, 1.5)}${solid(BOTTOM, C, 1.5)}</g>
</svg>`,
  glyph: `
  <g data-part="arrows"><path d="${TOP}"/><path d="${BOTTOM}"/></g>`,
  line: `
  <g data-part="arrows"><path class="s" d="${TOP}"/><path class="s" d="${BOTTOM}"/></g>`,
  parts: { arrows: null },
  motion: [{ verb: "spin", part: "arrows", pivot: [24, 24], turns: 1, dir: 1, duration: 850, sound: "whoosh" }],
  pen: { 0: "M11.3 19.4 A13.5 13.5 0 0 1 34 15 L36.6 20.8 M38.7 11.4 L36.6 20.8 L29.4 19.4", 1: "M36.7 28.6 A13.5 13.5 0 0 1 14 33 L11.4 27.2 M9.3 36.6 L11.4 27.2 L18.6 28.6" },
};
