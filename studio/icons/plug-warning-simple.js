// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "plug-warning-simple",
  label: "Plug warning simple",
  group: "Hardware",
  story: "Plug pulls out, warning wobbles",
  color: "#FFC233",
  accent: "#FF5263",
  body: "rubber",
  size: 0.7,
  simple: "plug-warning",
  line: `<g data-part="base"><path class="s n" d="M29.87 27.78 L28.14 28.96 L26.15 29.84 L23.93 30.4 L22.01 30.61 L19.5 30.58 L17.16 30.21 L15.03 29.52 L13.14 28.52 L11.51 27.22 L10.43 25.97 L9.54 24.55 L8.88 22.95 L8.44 21.19 L8.27 19.76 L8.24 13.04 L33.76 13.04 L33.75 19.27 L33.63 20.72 L33.37 22.09 L33.09 22.85 L31.76 23.98 L31.42 24.33 L31.13 24.77 L30.63 25.67 L30.22 27.3 Z"/><path d="M14.84 4.68 L14.84 12.6 M27.16 4.68 L27.16 12.6 M30.03 27.64 L29.21 28.28 L28.32 28.85 L27.37 29.35 L26.36 29.76 L25.29 30.1 L24.16 30.36 L22.98 30.53 L21.76 30.62 L20.49 30.63 L19.26 30.56 L18.07 30.4 L16.93 30.16 L15.85 29.84 L14.83 29.44 L13.86 28.96 L12.96 28.4 L12.13 27.78 L11.51 27.22 L10.95 26.62 L10.43 25.97 L9.85 25.1 L9.45 24.36 L9.1 23.57 L8.81 22.74 L8.44 21.19 L8.27 19.76 L8.24 13.04 L33.76 13.04 L33.74 19.51 L33.6 20.96 L33.25 22.53 M21 30.64 L21 38.56"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.24 13.04 H33.76 V18.76 C33.76 26.24 28.48 30.64 21 30.64 C13.52 30.64 8.24 26.24 8.24 18.76 Z"/><path class="i" d="M14.84 4.68 V12.6"/><path class="i" d="M27.16 4.68 V12.6"/><path class="i" d="M21 30.64 V38.56"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.24 13.04 H33.76 V18.76 C33.76 26.24 28.48 30.64 21 30.64 C13.52 30.64 8.24 26.24 8.24 18.76 Z" fill="#FFC233" stroke="#FFC233"/><path d="M14.84 4.68 V12.6" fill="none" stroke="#FFC233"/><path d="M27.16 4.68 V12.6" fill="none" stroke="#FFC233"/><path d="M21 30.64 V38.56" fill="none" stroke="#FFC233"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FF5263"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -3.4], hold: 50, material: "switch", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
