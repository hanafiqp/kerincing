// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "usb-drive-x-simple",
  label: "Usb drive x simple",
  group: "Device actions",
  story: "Stick plugs in, x shakes no",
  color: "#FF7A59",
  accent: "#FFC83D",
  body: "metal",
  size: 0.2,
  simple: "usb-drive-x",
  line: `<g data-part="base"><path class="s n" d="M25 41 L14.52 40.97 L14.04 40.88 L13.14 40.54 L12.35 39.99 L11.71 39.27 L11.26 38.42 L11.03 37.48 L11 37 L11 18.5 L29 18.5 L29 25.5 L28.46 25.97 L27.23 26.76 L26.72 27.27 L25.6 29.13 L25.22 30.54 L25.23 32.72 L25.42 33.44 L26.02 34.81 L27.55 36.56 L27.45 37.04 L26.89 37.58 L25.95 38.82 L25.36 40.2 Z"/><path d="M25 41 L14.52 40.97 L13.58 40.74 L12.93 40.42 L12.17 39.83 L11.58 39.07 L11.18 38.19 L11.07 37.72 L11 37 L11 18.5 L29 18.5 L29 25.5 M14.5 18.5 L14.5 6 L25.5 6 L25.5 18.5"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M11 18.5 H29 V37 A4 4 0 0 1 25 41 H15 A4 4 0 0 1 11 37 Z"/><path class="i" d="M14.5 18.5 V6 H25.5 V18.5"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M11 18.5 H29 V37 A4 4 0 0 1 25 41 H15 A4 4 0 0 1 11 37 Z" fill="#FF7A59" stroke="#FF7A59"/><path d="M14.5 18.5 V6 H25.5 V18.5" fill="none" stroke="#FF7A59"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FFC83D"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, 2.4], hold: 50, sfx: "click", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
