// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "door-key-simple",
  label: "Door key simple",
  group: "Room & key actions",
  story: "Someone knocks, key turns",
  color: "#2E7DD1",
  accent: "#FF8F4A",
  body: "wood",
  size: 3,
  simple: "door-key",
  line: `<g data-part="base"><path class="s n" d="M21.99 37.24 L9.56 37.24 L9.56 9.08 L9.68 8.17 L10.03 7.32 L10.29 6.94 L10.94 6.29 L11.73 5.83 L12.62 5.59 L13.08 5.56 L29.38 5.59 L30.27 5.83 L31.06 6.29 L31.71 6.94 L32.17 7.73 L32.41 8.62 L32.44 9.08 L32.44 29.34 L32.29 29.87 L31.01 29.97 L29.17 30.4 L27.78 31 L26.84 31.54 L25.94 32.19 L25.08 32.98 L24.28 33.88 L23.56 34.89 L22.8 36.61 Z"/><path d="M9.56 37.24 L9.57 8.84 L9.63 8.36 L9.76 7.9 L9.95 7.46 L10.2 7.05 L10.51 6.68 L10.86 6.35 L11.46 5.95 L11.9 5.76 L12.6 5.59 L13.08 5.56 L29.16 5.57 L29.87 5.69 L30.54 5.95 L31.14 6.35 L31.65 6.86 L32.05 7.46 L32.24 7.9 L32.37 8.36 L32.43 8.84 L32.44 29.76"/><circle class="pt" cx="25.4" cy="22.28" r="2.4"/><path d="M4.28 37.24 L22.25 37.24"/></g><g data-part="mark"><path class="s ac" d="M36.8 40.4 A4.2 4.2 0 0 1 32.6 44.6 A4.2 4.2 0 0 1 28.4 40.4 A4.2 4.2 0 0 1 32.6 36.2 A4.2 4.2 0 0 1 36.8 40.4 Z"/><path class="liq" d="M35.6 37.4 L43.8 29.2 M40 33 L43.6 36.6"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9.56 37.24 V9.08 A3.52 3.52 0 0 1 13.08 5.56 H28.92 A3.52 3.52 0 0 1 32.44 9.08 V37.24"/><path class="i" d="M4.28 37.24 H37.72"/><circle class="ko pt" cx="25.4" cy="22.28" r="2.4"/></g><path class="gap b" d="M36.8 40.4 A4.2 4.2 0 0 1 32.6 44.6 A4.2 4.2 0 0 1 28.4 40.4 A4.2 4.2 0 0 1 32.6 36.2 A4.2 4.2 0 0 1 36.8 40.4 Z"/><path class="gap i" d="M35.6 37.4 L43.8 29.2"/><path class="gap i" d="M40 33 L43.6 36.6"/><g data-part="mark"><path class="i" d="M36.8 40.4 A4.2 4.2 0 0 1 32.6 44.6 A4.2 4.2 0 0 1 28.4 40.4 A4.2 4.2 0 0 1 32.6 36.2 A4.2 4.2 0 0 1 36.8 40.4 Z"/><path class="i" d="M35.6 37.4 L43.8 29.2"/><path class="i" d="M40 33 L43.6 36.6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9.56 37.24 V9.08 A3.52 3.52 0 0 1 13.08 5.56 H28.92 A3.52 3.52 0 0 1 32.44 9.08 V37.24" fill="#2E7DD1" stroke="#2E7DD1"/><path d="M4.28 37.24 H37.72" fill="none" stroke="#2E7DD1"/><circle cx="25.4" cy="22.28" r="2.4" fill="#fff"/></g><path d="M36.8 40.4 A4.2 4.2 0 0 1 32.6 44.6 A4.2 4.2 0 0 1 28.4 40.4 A4.2 4.2 0 0 1 32.6 36.2 A4.2 4.2 0 0 1 36.8 40.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35.6 37.4 L43.8 29.2" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M40 33 L43.6 36.6" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.8 40.4 A4.2 4.2 0 0 1 32.6 44.6 A4.2 4.2 0 0 1 28.4 40.4 A4.2 4.2 0 0 1 32.6 36.2 A4.2 4.2 0 0 1 36.8 40.4 Z" fill="none" stroke="#FF8F4A"/><path d="M35.6 37.4 L43.8 29.2" fill="none" stroke="#FF8F4A"/><path d="M40 33 L43.6 36.6" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.8, sfx: "knock", part: "base"}, {part: "mark", verb: "ring", pivot: [36.5, 36.5], amp: 24, cycles: 1, tone: "none", sfx: "turn", delay: 150}],
};
