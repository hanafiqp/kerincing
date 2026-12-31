// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bug-simple",
  label: "Bug simple",
  group: "Security",
  story: "Shakes",
  color: "#34C26B",
  accent: "#FFB547",
  simple: "bug",
  line: `<g data-part="beetle"><path class="s" d="M24 14 H24 A10 10 0 0 1 34 24 V32.5 A10 10 0 0 1 24 42.5 H24 A10 10 0 0 1 14 32.5 V24 A10 10 0 0 1 24 14 Z"/><path d="M16 5.5 L20 14.5 M32 5.5 L28 14.5 M14 23 L6.5 18.5 M14 30 H5 M15.5 36.5 L7.5 41.5 M34 23 L41.5 18.5 M34 30 H43 M32.5 36.5 L40.5 41.5 M24 25 V33"/></g>`,
  glyph: `<g data-part="beetle"><path class="b" d="M24 14 H24 A10 10 0 0 1 34 24 V32.5 A10 10 0 0 1 24 42.5 H24 A10 10 0 0 1 14 32.5 V24 A10 10 0 0 1 24 14 Z"/><path class="i" d="M16 5.5 L20 14.5"/><path class="i" d="M32 5.5 L28 14.5"/><path class="i" d="M14 23 L6.5 18.5"/><path class="i" d="M14 30 H5"/><path class="i" d="M15.5 36.5 L7.5 41.5"/><path class="i" d="M34 23 L41.5 18.5"/><path class="i" d="M34 30 H43"/><path class="i" d="M32.5 36.5 L40.5 41.5"/><path class="ko i" d="M24 25 V33"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="beetle"><path d="M24 14 H24 A10 10 0 0 1 34 24 V32.5 A10 10 0 0 1 24 42.5 H24 A10 10 0 0 1 14 32.5 V24 A10 10 0 0 1 24 14 Z" fill="#34C26B" stroke="#34C26B"/><path d="M16 5.5 L20 14.5" fill="none" stroke="#34C26B"/><path d="M32 5.5 L28 14.5" fill="none" stroke="#34C26B"/><path d="M14 23 L6.5 18.5" fill="none" stroke="#34C26B"/><path d="M14 30 H5" fill="none" stroke="#34C26B"/><path d="M15.5 36.5 L7.5 41.5" fill="none" stroke="#34C26B"/><path d="M34 23 L41.5 18.5" fill="none" stroke="#34C26B"/><path d="M34 30 H43" fill="none" stroke="#34C26B"/><path d="M32.5 36.5 L40.5 41.5" fill="none" stroke="#34C26B"/><path d="M24 25 V33" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {beetle: null},
  motion: [{verb: "ring", part: "beetle", pivot: [24, 28], style: "rattle", amp: 6, tone: "none", sfx: "buzz"}],
};
