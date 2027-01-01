// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "usb-drive-lock-simple",
  label: "Usb drive lock simple",
  group: "Device actions",
  story: "Stick plugs in, lock snaps",
  color: "#FF7A59",
  accent: "#FFC83D",
  body: "metal",
  size: 0.2,
  simple: "usb-drive-lock",
  line: `<g data-part="base"><path class="s n" d="M22.5 41 L15 41 L14.04 40.88 L13.14 40.54 L12.35 39.99 L11.71 39.27 L11.46 38.86 L11.12 37.96 L11 37 L11 18.5 L29 18.5 L29 23.5 L28 24.76 L27.14 26.05 L26.27 28.14 L25.96 29.56 L25.56 30.11 L24.56 31.19 L23.67 32.42 L23.11 33.82 L22.83 34.55 L22.7 35.31 L22.61 38.43 L22.69 39.22 L22.64 40.08 Z"/><path d="M22.5 41 L15 41 L14.28 40.93 L13.36 40.65 L12.53 40.15 L11.85 39.47 L11.46 38.86 L11.12 37.96 L11 37 L11 18.5 L29 18.5 L29 23.5 M14.5 18.5 L14.5 6 L25.5 6 L25.5 18.5"/></g><g data-part="mark"><path class="s ac" d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z"/><g data-part="shackle"><path class="liq" d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5"/></g></g>`,
  glyph: `<g data-part="base"><path class="b" d="M11 18.5 H29 V37 A4 4 0 0 1 25 41 H15 A4 4 0 0 1 11 37 Z"/><path class="i" d="M14.5 18.5 V6 H25.5 V18.5"/></g><path class="gap b" d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z"/><path class="gap i" d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5"/><g data-part="mark"><path class="i" d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z"/><g data-part="shackle"><path class="i" d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M11 18.5 H29 V37 A4 4 0 0 1 25 41 H15 A4 4 0 0 1 11 37 Z" fill="#FF7A59" stroke="#FF7A59"/><path d="M14.5 18.5 V6 H25.5 V18.5" fill="none" stroke="#FF7A59"/></g><path d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z" fill="none" stroke="#FFC83D"/><g data-part="shackle"><path d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5" fill="none" stroke="#FFC83D"/></g></g></g></svg>`,
  parts: {base: null, mark: null, shackle: "mark"},
  motion: [{verb: "slide", by: [0, 2.4], hold: 50, sfx: "click", part: "base"}, {verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150}],
};
