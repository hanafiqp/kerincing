// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "wifi-lock-simple",
  label: "Wi-Fi lock simple",
  group: "Basic devices",
  story: "Waves pulse, lock snaps",
  color: "#1E9BF0",
  body: "ui",
  size: 0.8,
  simple: "wifi-lock",
  line: `<g data-part="base"><path class="liq" d="M4.28 17 c9.68 -9.24 23.76 -9.24 33.44 0"/><path class="liq" d="M10.88 24.48 L11.82 23.71 L13 22.89 L14.01 22.3 L15.25 21.7 L16.31 21.3 L17.6 20.92 L18.69 20.71 L20.01 20.55 L21.33 20.52 L22.43 20.59 L23.75 20.78 L24.83 21.04 L26.12 21.45 L27.17 21.89 L28.4 22.52 L29.4 23.15"/><circle class="pt" cx="21" cy="32.4" r="3"/></g><g data-part="mark"><path class="liq" d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z"/><g data-part="shackle"><path class="liq" d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5"/></g></g>`,
  glyph: `<g data-part="base"><path class="i o" d="M4.28 17 c9.68 -9.24 23.76 -9.24 33.44 0"/><path class="i o" d="M10.88 24.48 c5.98 -5.28 14.26 -5.28 20.24 0"/><circle class="pt" cx="21" cy="32.4" r="3"/></g><path class="gap b" d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z"/><path class="gap i" d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5"/><g data-part="mark"><path class="i o" d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z"/><g data-part="shackle"><path class="i o" d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M4.28 17 c9.68 -9.24 23.76 -9.24 33.44 0" fill="none" stroke="#1E9BF0" stroke-width="4.8"/><path d="M10.88 24.48 c5.98 -5.28 14.26 -5.28 20.24 0" fill="none" stroke="#1E9BF0" stroke-width="4.8"/><circle cx="21" cy="32.4" r="3" fill="#1E9BF0"/></g><path d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z" fill="none" stroke="#1E9BF0" stroke-width="4.8"/><g data-part="shackle"><path d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5" fill="none" stroke="#1E9BF0" stroke-width="4.8"/></g></g></g></svg>`,
  parts: {base: null, mark: null, shackle: "mark"},
  motion: [{verb: "pop", scale: 1.08, origin: "50% 90%", sfx: "touch", part: "base"}, {verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150}],
};
