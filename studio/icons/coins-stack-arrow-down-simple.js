// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "coins-stack-arrow-down-simple",
  label: "Coins stack arrow down simple",
  group: "Work & school",
  story: "Coins clink, arrow darts",
  color: "#FFBE2E",
  accent: "#5B7CFF",
  body: "metal",
  size: 0.2,
  simple: "coins-stack-arrow-down",
  line: `<path class="s n" d="M20.74 10.33 A9.5 9.5 0 1 1 32.16 23.11 A17 17 0 0 0 20.74 10.33 Z"/><g data-part="base"><path class="s" d="M26.5 26.5 A11 11 0 0 1 15.5 37.5 A11 11 0 0 1 4.5 26.5 A11 11 0 0 1 15.5 15.5 A11 11 0 0 1 26.5 26.5 Z"/><path d="M20.74 10.33 A9.5 9.5 0 1 1 32.16 23.11"/></g><g data-part="mark"><path class="liq" d="M36.5 29 V43 M30.5 37.5 L36.5 43.5 L42.5 37.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M26.5 26.5 A11 11 0 0 1 15.5 37.5 A11 11 0 0 1 4.5 26.5 A11 11 0 0 1 15.5 15.5 A11 11 0 0 1 26.5 26.5 Z"/><path class="b" d="M20.74 10.33 A9.5 9.5 0 1 1 32.16 23.11 A17 17 0 0 0 20.74 10.33 Z"/><path class="ko i" d="M20.74 10.33 A9.5 9.5 0 1 1 32.16 23.11"/></g><g data-part="mark"><path class="i" d="M36.5 29 V43"/><path class="i" d="M30.5 37.5 L36.5 43.5 L42.5 37.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M26.5 26.5 A11 11 0 0 1 15.5 37.5 A11 11 0 0 1 4.5 26.5 A11 11 0 0 1 15.5 15.5 A11 11 0 0 1 26.5 26.5 Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M20.74 10.33 A9.5 9.5 0 1 1 32.16 23.11 A17 17 0 0 0 20.74 10.33 Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M20.74 10.33 A9.5 9.5 0 1 1 32.16 23.11" fill="none" stroke="#fff"/></g><g data-part="mark"><path d="M36.5 29 V43" fill="none" stroke="#5B7CFF"/><path d="M30.5 37.5 L36.5 43.5 L42.5 37.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2], hold: 50, sfx: "jingle", part: "base"}, {part: "mark", verb: "slide", by: [0, 3.4], hold: 70, sfx: "fall", delay: 150}],
};
