// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "phone-mail-simple",
  label: "Phone mail simple",
  group: "Calls & robots",
  story: "Handset rattles, letter hops",
  color: "#22C55E",
  accent: "#3F9BFF",
  body: "plastic",
  size: 0.7,
  simple: "phone-mail",
  line: `<g data-part="handset"><path class="s" d="M21.47 34.37 L19.84 33.59 L18.1 32.59 L16.45 31.48 L14.89 30.25 L13.43 28.91 L12.08 27.47 L10.83 25.92 L9.81 24.47 L8.77 22.74 L7.85 20.93 L7.05 19.03 L6.45 17.27 L5.89 15.22 L5.47 13.1 L5.16 10.66 L5.16 10.16 L5.22 9.67 L5.34 9.18 L5.53 8.72 L5.77 8.28 L6.06 7.88 L6.4 7.51 L6.99 7.06 L7.43 6.82 L7.89 6.63 L8.38 6.51 L9.12 6.44 L14.84 6.44 L18.36 14.8 L13.96 18.32 L14.62 19.62 L15.5 21.07 L16.5 22.45 L17.62 23.75 L18.83 24.95 L20.14 26.05 L21.53 27.03 L22.78 27.78"/></g><g data-part="mark"><path class="s ac" d="M30.5 30 H42.5 A2.5 2.5 0 0 1 45 32.5 V41.1 A2.5 2.5 0 0 1 42.5 43.6 H30.5 A2.5 2.5 0 0 1 28 41.1 V32.5 A2.5 2.5 0 0 1 30.5 30 Z"/><path d="M29.2 32.4 L36.5 38 L43.8 32.4"/></g>`,
  glyph: `<g data-part="handset"><path class="b" d="M14.84 6.44 l3.52 8.36 l-4.4 3.52 c2.02 4.4 5.72 8.1 10.12 10.12 l3.52 -4.4 l8.36 3.52 v5.28 a3.96 3.96 0 0 1 -4.22 3.96 C17.04 35.92 6.48 25.36 5.16 10.66 A3.96 3.96 0 0 1 9.12 6.44 Z"/></g><path class="gap b" d="M30.5 30 H42.5 A2.5 2.5 0 0 1 45 32.5 V41.1 A2.5 2.5 0 0 1 42.5 43.6 H30.5 A2.5 2.5 0 0 1 28 41.1 V32.5 A2.5 2.5 0 0 1 30.5 30 Z"/><path class="gap i" d="M29.2 32.4 L36.5 38 L43.8 32.4"/><g data-part="mark"><path class="i" d="M30.5 30 H42.5 A2.5 2.5 0 0 1 45 32.5 V41.1 A2.5 2.5 0 0 1 42.5 43.6 H30.5 A2.5 2.5 0 0 1 28 41.1 V32.5 A2.5 2.5 0 0 1 30.5 30 Z"/><path class="i" d="M29.2 32.4 L36.5 38 L43.8 32.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="handset"><path d="M14.84 6.44 l3.52 8.36 l-4.4 3.52 c2.02 4.4 5.72 8.1 10.12 10.12 l3.52 -4.4 l8.36 3.52 v5.28 a3.96 3.96 0 0 1 -4.22 3.96 C17.04 35.92 6.48 25.36 5.16 10.66 A3.96 3.96 0 0 1 9.12 6.44 Z" fill="#22C55E" stroke="#22C55E"/></g><path d="M30.5 30 H42.5 A2.5 2.5 0 0 1 45 32.5 V41.1 A2.5 2.5 0 0 1 42.5 43.6 H30.5 A2.5 2.5 0 0 1 28 41.1 V32.5 A2.5 2.5 0 0 1 30.5 30 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M29.2 32.4 L36.5 38 L43.8 32.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M30.5 30 H42.5 A2.5 2.5 0 0 1 45 32.5 V41.1 A2.5 2.5 0 0 1 42.5 43.6 H30.5 A2.5 2.5 0 0 1 28 41.1 V32.5 A2.5 2.5 0 0 1 30.5 30 Z" fill="none" stroke="#3F9BFF"/><path d="M29.2 32.4 L36.5 38 L43.8 32.4" fill="none" stroke="#3F9BFF"/></g></g></svg>`,
  parts: {handset: null, mark: null},
  motion: [{verb: "ring", part: "handset", pivot: [21, 21.4], style: "rattle", amp: 7, cycles: 3, tone: "none", sfx: "phone-ring"}, {part: "mark", verb: "slide", by: [0, -2.6], hold: 70, sfx: "rustle", delay: 150}],
};
