// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shower-plus-simple",
  label: "Shower plus simple",
  group: "Room & key actions",
  story: "Water runs, plus spins in",
  color: "#3C8CE7",
  accent: "#FFC83D",
  body: "metal",
  size: 0.7,
  simple: "shower-plus",
  line: `<g data-part="base"><path class="s" d="M13.52 23.16 A11 11 0 0 1 35.52 23.16 Z"/><path d="M6.48 38.12 V12.16 A7.48 7.48 0 0 1 13.96 4.68 H17.04 A7.48 7.48 0 0 1 24.52 12.16"/><path d="M17.04 30.2 L17.04 37.24"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M13.52 23.16 A11 11 0 0 1 35.52 23.16 Z"/><path class="i" d="M6.48 38.12 V12.16 A7.48 7.48 0 0 1 13.96 4.68 H17.04 A7.48 7.48 0 0 1 24.52 12.16"/><path class="i" d="M17.04 30.2 V37.24"/><path class="i" d="M24.52 30.2 V37.24"/><path class="i" d="M32 30.2 V37.24"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M13.52 23.16 A11 11 0 0 1 35.52 23.16 Z" fill="#3C8CE7" stroke="#3C8CE7"/><path d="M6.48 38.12 V12.16 A7.48 7.48 0 0 1 13.96 4.68 H17.04 A7.48 7.48 0 0 1 24.52 12.16" fill="none" stroke="#3C8CE7"/><path d="M17.04 30.2 V37.24" fill="none" stroke="#3C8CE7"/><path d="M24.52 30.2 V37.24" fill="none" stroke="#3C8CE7"/><path d="M32 30.2 V37.24" fill="none" stroke="#3C8CE7"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#FFC83D"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
