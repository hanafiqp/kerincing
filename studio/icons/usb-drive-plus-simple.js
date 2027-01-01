// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "usb-drive-plus-simple",
  label: "USB drive plus simple",
  group: "Device actions",
  story: "Stick plugs in, plus spins in",
  color: "#FF7A59",
  accent: "#5B7CFF",
  body: "metal",
  size: 0.2,
  simple: "usb-drive-plus",
  line: `<g data-part="base"><path class="s n" d="M24.5 41 L14.52 40.97 L13.58 40.74 L12.73 40.29 L12.01 39.65 L11.46 38.86 L11.12 37.96 L11 37 L11 18.5 L29 18.5 L29 30 L28.59 30.22 L27.41 30.48 L26.41 30.99 L25.42 31.64 L24.94 32.01 L24.57 32.44 L24.22 32.9 L23.66 33.91 L23.29 35 L23.2 36.71 L23.27 37.84 L23.84 39.46 L24.52 40.41 Z"/><path d="M24.75 41 L14.52 40.97 L13.58 40.74 L12.93 40.42 L12.17 39.83 L11.58 39.07 L11.18 38.19 L11.07 37.72 L11 37 L11 18.5 L29 18.5 L29 30 M14.5 18.5 L14.5 6 L25.5 6 L25.5 18.5"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M11 18.5 H29 V37 A4 4 0 0 1 25 41 H15 A4 4 0 0 1 11 37 Z"/><path class="i" d="M14.5 18.5 V6 H25.5 V18.5"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M11 18.5 H29 V37 A4 4 0 0 1 25 41 H15 A4 4 0 0 1 11 37 Z" fill="#FF7A59" stroke="#FF7A59"/><path d="M14.5 18.5 V6 H25.5 V18.5" fill="none" stroke="#FF7A59"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, 2.4], hold: 50, sfx: "click", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
