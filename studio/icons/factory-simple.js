// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "factory-simple",
  label: "Factory simple",
  group: "Buildings",
  story: "Lights up",
  color: "#F07A3A",
  simple: "factory",
  line: `<path class="s" d="M5 38 V18.5 L17.5 26 V18.5 L30 26 V7 H42 V38 A3.5 3.5 0 0 1 38.5 41.5 H8.5 A3.5 3.5 0 0 1 5 38 Z"/><g data-part="windows"><circle class="pt" cx="14.5" cy="33.5" r="2.4"/><circle class="pt" cx="23.5" cy="33.5" r="2.4"/><circle class="pt" cx="32.5" cy="33.5" r="2.4"/></g>`,
  glyph: `<path class="b" d="M5 38 V18.5 L17.5 26 V18.5 L30 26 V7 H42 V38 A3.5 3.5 0 0 1 38.5 41.5 H8.5 A3.5 3.5 0 0 1 5 38 Z"/><g data-part="windows"><circle class="ko pt" cx="14.5" cy="33.5" r="2.4"/><circle class="ko pt" cx="23.5" cy="33.5" r="2.4"/><circle class="ko pt" cx="32.5" cy="33.5" r="2.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 38 V18.5 L17.5 26 V18.5 L30 26 V7 H42 V38 A3.5 3.5 0 0 1 38.5 41.5 H8.5 A3.5 3.5 0 0 1 5 38 Z" fill="#F07A3A" stroke="#F07A3A"/><g data-part="windows"><circle cx="14.5" cy="33.5" r="2.4" fill="#fff"/><circle cx="23.5" cy="33.5" r="2.4" fill="#fff"/><circle cx="32.5" cy="33.5" r="2.4" fill="#fff"/></g></g></svg>`,
  parts: {windows: null},
  motion: [{verb: "light", glow: "windows", hold: 420, tone: "none", sfx: "engine"}],
};
