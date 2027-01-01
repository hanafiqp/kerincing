// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "elevator-warning-simple",
  label: "Elevator button warning simple",
  group: "Room & key actions",
  story: "Lift arrives, warning wobbles",
  color: "#F2A81D",
  accent: "#FF5263",
  body: "metal",
  size: 3,
  simple: "elevator-warning",
  line: `<g data-part="base"><path class="s n" d="M28.96 38.12 L9.07 38.09 L8.11 37.87 L7.22 37.45 L6.45 36.83 L5.83 36.06 L5.6 35.63 L5.27 34.7 L5.16 33.72 L5.16 9.08 L5.27 8.1 L5.41 7.63 L5.83 6.74 L6.45 5.97 L7.22 5.35 L8.11 4.93 L8.58 4.79 L9.56 4.68 L32.44 4.68 L33.42 4.79 L34.35 5.12 L34.78 5.35 L35.55 5.97 L36.17 6.74 L36.4 7.17 L36.73 8.1 L36.84 9.08 L36.84 21.4 L35.78 21.87 L34.74 22.05 L32.83 23.02 L32 23.69 L30.73 25.51 L30.35 26.63 L30.15 27.82 L30.1 31.76 L30.19 34.79 L30.11 36.62 L30.2 37.06 L29.92 37.52 Z"/><path d="M29.21 38.12 L9.31 38.11 L8.34 37.95 L7.43 37.57 L6.63 37 L6.12 36.46 L5.71 35.85 L5.41 35.17 L5.22 34.46 L5.16 33.72 L5.16 9.08 L5.27 8.1 L5.6 7.17 L6.12 6.34 L6.45 5.97 L7.01 5.49 L7.65 5.12 L8.11 4.93 L8.58 4.79 L9.31 4.69 L32.44 4.68 L33.42 4.79 L34.35 5.12 L35.18 5.64 L35.88 6.34 L36.17 6.74 L36.51 7.4 L36.78 8.34 L36.84 9.08 L36.84 21.77"/><path d="M14.84 28.44 V14.36 M10.88 18.32 L14.84 14.36 L18.8 18.32"/><path d="M27.16 14.36 V28.44 M23.2 24.48 L27.16 28.44 L31.12 24.48"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9.56 4.68 H32.44 A4.4 4.4 0 0 1 36.84 9.08 V33.72 A4.4 4.4 0 0 1 32.44 38.12 H9.56 A4.4 4.4 0 0 1 5.16 33.72 V9.08 A4.4 4.4 0 0 1 9.56 4.68 Z"/><path class="ko i" d="M14.84 28.44 V14.36"/><path class="ko i" d="M10.88 18.32 L14.84 14.36 L18.8 18.32"/><path class="ko i" d="M27.16 14.36 V28.44"/><path class="ko i" d="M23.2 24.48 L27.16 28.44 L31.12 24.48"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9.56 4.68 H32.44 A4.4 4.4 0 0 1 36.84 9.08 V33.72 A4.4 4.4 0 0 1 32.44 38.12 H9.56 A4.4 4.4 0 0 1 5.16 33.72 V9.08 A4.4 4.4 0 0 1 9.56 4.68 Z" fill="#F2A81D" stroke="#F2A81D"/><path d="M14.84 28.44 V14.36" fill="none" stroke="#fff"/><path d="M10.88 18.32 L14.84 14.36 L18.8 18.32" fill="none" stroke="#fff"/><path d="M27.16 14.36 V28.44" fill="none" stroke="#fff"/><path d="M23.2 24.48 L27.16 28.44 L31.12 24.48" fill="none" stroke="#fff"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FF5263"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "ping", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
