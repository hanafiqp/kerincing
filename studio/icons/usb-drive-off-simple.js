// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "usb-drive-off-simple",
  label: "Usb drive off simple",
  group: "Device actions",
  story: "Stick plugs in, line strikes it out",
  color: "#FF7A59",
  accent: "#FFC83D",
  body: "metal",
  size: 0.2,
  simple: "usb-drive-off",
  line: `<g data-part="base"><path class="s" d="M28.88 37.96 L28.74 38.42 L28.42 39.07 L27.99 39.65 L27.65 39.99 L27.07 40.42 L26.64 40.65 L25.96 40.88 L25.48 40.97 L14.76 40.99 L14.04 40.88 L13.36 40.65 L12.73 40.29 L12.17 39.83 L11.71 39.27 L11.35 38.64 L11.12 37.96 L11.01 37.24 L11 20.25"/><path d="M27.75 18.5 L29 18.5 L29 19.75 M15.25 6 L25.5 6 L25.5 16.25"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M11 18.5 H29 V37 A4 4 0 0 1 25 41 H15 A4 4 0 0 1 11 37 Z"/><path class="i" d="M14.5 18.5 V6 H25.5 V18.5"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M11 18.5 H29 V37 A4 4 0 0 1 25 41 H15 A4 4 0 0 1 11 37 Z" fill="#FF7A59" stroke="#FF7A59"/><path d="M14.5 18.5 V6 H25.5 V18.5" fill="none" stroke="#FF7A59"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, 2.4], hold: 50, sfx: "click", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
