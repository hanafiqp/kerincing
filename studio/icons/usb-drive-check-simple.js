// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "usb-drive-check-simple",
  label: "Usb drive check simple",
  group: "Device actions",
  story: "Stick plugs in, check lands",
  color: "#FF7A59",
  accent: "#2FC274",
  body: "metal",
  size: 0.2,
  simple: "usb-drive-check",
  line: `<g data-part="base"><path class="s n" d="M24.5 41 L14.52 40.97 L13.58 40.74 L12.73 40.29 L12.01 39.65 L11.46 38.86 L11.12 37.96 L11 37 L11 18.5 L29 18.5 L29 30.5 L26.92 31.15 L25.95 31.7 L25.1 32.41 L24.39 33.26 L23.75 34.19 L23.24 35.77 L23.12 37.43 L23.32 38.52 L23.5 39.05 L23.93 40.06 L24.27 40.52 Z"/><path d="M24.5 41 L14.52 40.97 L13.58 40.74 L12.93 40.42 L12.17 39.83 L11.58 39.07 L11.18 38.19 L11.07 37.72 L11 37 L11 18.5 L29 18.5 L29 30.5 M14.5 18.5 L14.5 6 L25.5 6 L25.5 18.5"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M11 18.5 H29 V37 A4 4 0 0 1 25 41 H15 A4 4 0 0 1 11 37 Z"/><path class="i" d="M14.5 18.5 V6 H25.5 V18.5"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M11 18.5 H29 V37 A4 4 0 0 1 25 41 H15 A4 4 0 0 1 11 37 Z" fill="#FF7A59" stroke="#FF7A59"/><path d="M14.5 18.5 V6 H25.5 V18.5" fill="none" stroke="#FF7A59"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, 2.4], hold: 50, sfx: "click", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
