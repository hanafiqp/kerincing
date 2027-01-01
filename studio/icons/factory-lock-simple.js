// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "factory-lock-simple",
  label: "Factory lock simple",
  group: "Building actions",
  story: "Steam goes up, lock snaps",
  color: "#F07A3A",
  accent: "#5B7CFF",
  body: "stone",
  size: 8,
  simple: "factory-lock",
  line: `<g data-part="base"><path class="s n" d="M22.3 36.8 L7.36 36.8 L6.41 36.65 L5.96 36.46 L5.18 35.9 L4.62 35.12 L4.43 34.67 L4.28 33.72 L4.28 16.56 L15.28 23.16 L15.28 16.56 L26.28 23.16 L26.28 6.44 L36.84 6.44 L36.84 20.33 L35.83 20.62 L33.84 20.84 L31.95 21.52 L30.25 22.53 L28.78 23.82 L27.61 25.34 L26.7 26.95 L26.39 27.82 L25.97 29.54 L25.5 30.22 L24.32 31.56 L23.31 33.12 L22.81 34.9 L22.7 35.83 Z"/><path d="M22.55 36.8 L7.12 36.79 L6.41 36.65 L5.96 36.46 L5.36 36.06 L5.02 35.72 L4.62 35.12 L4.43 34.67 L4.32 34.2 L4.28 33.72 L4.28 16.56 L15.28 23.16 L15.28 16.56 L26.28 23.16 L26.28 6.44 L36.84 6.44 L36.84 20.33"/><circle class="pt" cx="12.64" cy="29.76" r="2.4"/><circle class="pt" cx="20.56" cy="29.76" r="2.4"/></g><g data-part="mark"><path class="s ac" d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z"/><g data-part="shackle"><path class="liq" d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5"/></g></g>`,
  glyph: `<g data-part="base"><path class="b" d="M4.28 33.72 V16.56 L15.28 23.16 V16.56 L26.28 23.16 V6.44 H36.84 V33.72 A3.08 3.08 0 0 1 33.76 36.8 H7.36 A3.08 3.08 0 0 1 4.28 33.72 Z"/><circle class="ko pt" cx="12.64" cy="29.76" r="2.4"/><circle class="ko pt" cx="20.56" cy="29.76" r="2.4"/><circle class="ko pt" cx="28.48" cy="29.76" r="2.4"/></g><path class="gap b" d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z"/><path class="gap i" d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5"/><g data-part="mark"><path class="i" d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z"/><g data-part="shackle"><path class="i" d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M4.28 33.72 V16.56 L15.28 23.16 V16.56 L26.28 23.16 V6.44 H36.84 V33.72 A3.08 3.08 0 0 1 33.76 36.8 H7.36 A3.08 3.08 0 0 1 4.28 33.72 Z" fill="#F07A3A" stroke="#F07A3A"/><circle cx="12.64" cy="29.76" r="2.4" fill="#fff"/><circle cx="20.56" cy="29.76" r="2.4" fill="#fff"/><circle cx="28.48" cy="29.76" r="2.4" fill="#fff"/></g><path d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z" fill="none" stroke="#5B7CFF"/><g data-part="shackle"><path d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5" fill="none" stroke="#5B7CFF"/></g></g></g></svg>`,
  parts: {base: null, mark: null, shackle: "mark"},
  motion: [{verb: "press", depth: 1.4, sfx: "steam", part: "base"}, {verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150}],
};
