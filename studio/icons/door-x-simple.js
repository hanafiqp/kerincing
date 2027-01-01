// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "door-x-simple",
  label: "Door x simple",
  group: "Room & key actions",
  story: "Someone knocks, x shakes no",
  color: "#2E7DD1",
  accent: "#FF5263",
  body: "wood",
  size: 3,
  simple: "door-x",
  line: `<g data-part="base"><path class="s n" d="M26.97 37.24 L9.56 37.24 L9.56 9.08 L9.68 8.17 L10.03 7.32 L10.59 6.59 L11.32 6.03 L12.17 5.68 L13.08 5.56 L28.92 5.56 L29.83 5.68 L30.68 6.03 L31.41 6.59 L31.97 7.32 L32.32 8.17 L32.44 9.08 L32.44 24.89 L31.85 25.14 L31.14 25.14 L29.09 25.63 L27.29 26.71 L26.79 27.2 L25.95 28.32 L25.4 29.62 L25.23 30.31 L25.23 32.45 L25.62 33.85 L25.88 34.5 L26.7 35.72 L27.75 36.74 Z"/><path d="M9.56 37.24 L9.57 8.84 L9.69 8.13 L9.85 7.68 L10.07 7.25 L10.35 6.86 L10.68 6.51 L11.05 6.2 L11.46 5.95 L12.13 5.69 L12.6 5.59 L13.08 5.56 L28.92 5.56 L29.64 5.63 L30.32 5.85 L30.75 6.07 L31.32 6.51 L31.65 6.86 L32.05 7.46 L32.31 8.13 L32.43 8.84 L32.44 25.03"/><circle class="pt" cx="25.4" cy="22.28" r="2.4"/><path d="M4.28 37.24 L26.99 37.24"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9.56 37.24 V9.08 A3.52 3.52 0 0 1 13.08 5.56 H28.92 A3.52 3.52 0 0 1 32.44 9.08 V37.24"/><path class="i" d="M4.28 37.24 H37.72"/><circle class="ko pt" cx="25.4" cy="22.28" r="2.4"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9.56 37.24 V9.08 A3.52 3.52 0 0 1 13.08 5.56 H28.92 A3.52 3.52 0 0 1 32.44 9.08 V37.24" fill="#2E7DD1" stroke="#2E7DD1"/><path d="M4.28 37.24 H37.72" fill="none" stroke="#2E7DD1"/><circle cx="25.4" cy="22.28" r="2.4" fill="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.8, sfx: "knock", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
