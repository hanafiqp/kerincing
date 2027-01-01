// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "door-clock-simple",
  label: "Door clock simple",
  group: "Room & key actions",
  story: "Someone knocks, hands tick",
  color: "#2E7DD1",
  accent: "#B98CFF",
  body: "wood",
  size: 3,
  simple: "door-clock",
  line: `<g data-part="base"><path class="s n" d="M19.51 37.24 L9.56 37.24 L9.56 9.08 L9.68 8.17 L10.03 7.32 L10.29 6.94 L10.94 6.29 L11.73 5.83 L12.62 5.59 L13.08 5.56 L29.38 5.59 L30.27 5.83 L31.06 6.29 L31.71 6.94 L32.17 7.73 L32.41 8.62 L32.44 9.08 L32.44 19.45 L31.58 20.09 L30.66 20.33 L28.88 20.98 L28.02 21.38 L26.39 22.35 L25.62 22.91 L24.2 24.16 L22.94 25.58 L22.38 26.35 L21.41 27.98 L20.64 29.71 L20.34 30.61 L20.1 31.53 L19.78 33.4 L19.71 34.35 L19.75 36.25 Z"/><path d="M9.56 37.24 L9.57 8.84 L9.69 8.13 L9.95 7.46 L10.35 6.86 L10.86 6.35 L11.46 5.95 L11.9 5.76 L12.6 5.59 L13.08 5.56 L28.92 5.56 L29.4 5.59 L29.87 5.69 L30.32 5.85 L30.75 6.07 L31.32 6.51 L31.8 7.05 L32.05 7.46 L32.24 7.9 L32.41 8.6 L32.44 9.08 L32.44 19.8"/><circle class="pt" cx="25.4" cy="22.28" r="2.4"/><path d="M4.28 37.24 L19.75 37.24"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9.56 37.24 V9.08 A3.52 3.52 0 0 1 13.08 5.56 H28.92 A3.52 3.52 0 0 1 32.44 9.08 V37.24"/><path class="i" d="M4.28 37.24 H37.72"/><circle class="ko pt" cx="25.4" cy="22.28" r="2.4"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9.56 37.24 V9.08 A3.52 3.52 0 0 1 13.08 5.56 H28.92 A3.52 3.52 0 0 1 32.44 9.08 V37.24" fill="#2E7DD1" stroke="#2E7DD1"/><path d="M4.28 37.24 H37.72" fill="none" stroke="#2E7DD1"/><circle cx="25.4" cy="22.28" r="2.4" fill="#fff"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#B98CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#B98CFF"/></g></g></g></svg>`,
  parts: {base: null, mark: null, hands: "mark"},
  motion: [{verb: "press", depth: 1.8, sfx: "knock", part: "base"}, {verb: "spin", part: "hands", pivot: [36.5, 36.5], style: "tick", step: 90, steps: 4, delay: 50}],
};
