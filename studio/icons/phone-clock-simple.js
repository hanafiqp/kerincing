// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "phone-clock-simple",
  label: "Phone clock simple",
  group: "Calls & calendar",
  story: "Handset rattles, hands tick",
  color: "#22C55E",
  accent: "#B98CFF",
  body: "plastic",
  size: 0.7,
  simple: "phone-clock",
  line: `<g data-part="handset"><path class="s n" d="M19.65 33.48 L18.1 32.59 L16.63 31.61 L15.23 30.53 L13.59 29.07 L12.08 27.47 L10.96 26.1 L9.69 24.28 L8.77 22.74 L7.76 20.72 L6.89 18.59 L6.19 16.37 L5.74 14.52 L5.32 12.13 L5.16 10.16 L5.34 9.18 L5.77 8.28 L6.06 7.88 L6.78 7.2 L7.21 6.93 L8.13 6.56 L9.12 6.44 L14.84 6.44 L18.36 14.8 L13.96 18.32 L15.11 20.46 L15.92 21.67 L16.81 22.83 L17.79 23.92 L19.2 25.27 L20.34 26.19 L21.53 27.03 L21.7 27.44 L21.09 28.63 L20.5 30.11 L20.07 31.65 L19.8 33.23 Z"/><path d="M19.65 33.48 L18.1 32.59 L16.63 31.61 L15.23 30.53 L13.75 29.22 L12.37 27.8 L11.23 26.45 L10.05 24.84 L9.1 23.33 L8.14 21.54 L7.39 19.88 L6.66 17.93 L6.12 16.14 L5.6 13.81 L5.23 11.4 L5.16 10.16 L5.22 9.67 L5.34 9.18 L5.53 8.72 L5.77 8.28 L6.06 7.88 L6.4 7.51 L6.78 7.2 L7.21 6.93 L7.66 6.72 L8.13 6.56 L8.62 6.47 L9.12 6.44 L14.84 6.44 L18.36 14.8 L13.96 18.32 L14.62 19.62 L15.37 20.87 L16.21 22.06 L17.13 23.2 L18.3 24.44 L19.38 25.43 L20.53 26.34 L21.74 27.17"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="handset"><path class="b" d="M14.84 6.44 l3.52 8.36 l-4.4 3.52 c2.02 4.4 5.72 8.1 10.12 10.12 l3.52 -4.4 l8.36 3.52 v5.28 a3.96 3.96 0 0 1 -4.22 3.96 C17.04 35.92 6.48 25.36 5.16 10.66 A3.96 3.96 0 0 1 9.12 6.44 Z"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="handset"><path d="M14.84 6.44 l3.52 8.36 l-4.4 3.52 c2.02 4.4 5.72 8.1 10.12 10.12 l3.52 -4.4 l8.36 3.52 v5.28 a3.96 3.96 0 0 1 -4.22 3.96 C17.04 35.92 6.48 25.36 5.16 10.66 A3.96 3.96 0 0 1 9.12 6.44 Z" fill="#22C55E" stroke="#22C55E"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#B98CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#B98CFF"/></g></g></g></svg>`,
  parts: {handset: null, mark: null, hands: "mark"},
  motion: [{verb: "ring", part: "handset", pivot: [21, 21.4], style: "rattle", amp: 7, cycles: 3, tone: "none", sfx: "phone-ring"}, {verb: "spin", part: "hands", pivot: [36.5, 14.9], style: "tick", step: 90, steps: 4, delay: 50}],
};
