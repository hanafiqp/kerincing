// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "trophy-simple",
  label: "Trophy simple",
  group: "Celebration",
  story: "Swings",
  color: "#FFC233",
  simple: "trophy",
  line: `<g data-part="cup"><path class="s" d="M14 5.5 H34 V18 A10 10 0 0 1 14 18 Z"/><path d="M14 10 H5.5 V12.5 A8.5 8.5 0 0 0 14 21 M34 10 H42.5 V12.5 A8.5 8.5 0 0 1 34 21 M24 28 V42.5 M14.5 42.5 H33.5"/></g>`,
  glyph: `<g data-part="cup"><path class="b" d="M14 5.5 H34 V18 A10 10 0 0 1 14 18 Z"/><path class="i" d="M14 10 H5.5 V12.5 A8.5 8.5 0 0 0 14 21"/><path class="i" d="M34 10 H42.5 V12.5 A8.5 8.5 0 0 1 34 21"/><path class="i" d="M24 28 V42.5"/><path class="i" d="M14.5 42.5 H33.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cup"><path d="M14 5.5 H34 V18 A10 10 0 0 1 14 18 Z" fill="#FFC233" stroke="#FFC233"/><path d="M14 10 H5.5 V12.5 A8.5 8.5 0 0 0 14 21" fill="none" stroke="#FFC233"/><path d="M34 10 H42.5 V12.5 A8.5 8.5 0 0 1 34 21" fill="none" stroke="#FFC233"/><path d="M24 28 V42.5" fill="none" stroke="#FFC233"/><path d="M14.5 42.5 H33.5" fill="none" stroke="#FFC233"/></g></g></svg>`,
  parts: {cup: null},
  motion: [{verb: "ring", part: "cup", pivot: [24, 42.5], amp: 7, cycles: 2, tone: "none", sfx: "sparkle"}],
};
