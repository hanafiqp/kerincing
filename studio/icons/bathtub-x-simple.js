// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bathtub-x-simple",
  label: "Bathtub x simple",
  group: "Room & key actions",
  story: "Water laps, x shakes no",
  color: "#FF9F43",
  accent: "#FF5263",
  body: "ceramic",
  size: 2.4,
  simple: "bathtub-x",
  line: `<g data-part="base"><path class="s n" d="M35.52 26.24 L35.52 22.28 L6.48 22.28 L6.48 26.24 L6.61 27.69 L6.83 28.64 L7.16 29.55 L7.86 30.83 L8.44 31.61 L9.1 32.32 L9.85 32.95 L10.66 33.48 L11.53 33.92 L12.44 34.25 L13.39 34.47 L14.35 34.59 L25.68 34.6 L25.68 34.01 L25.11 31.91 L25.22 30.53 L25.58 29.17 L25.89 28.56 L26.63 27.37 L27.11 26.87 L28.22 26.03 L28.83 25.69 L30.86 25.16 L32.28 25.18 L32.99 25.35 L34.33 25.81 L34.97 26.2 Z"/><path d="M3.84 22.28 L38.16 22.28 M6.48 22.28 L6.49 26.74 L6.61 27.72 L6.92 28.92 L7.4 30.06 L7.77 30.7 L8.2 31.31 L8.67 31.88 L9.2 32.41 L9.77 32.88 L10.38 33.31 L11.24 33.79 L12.16 34.16 L13.12 34.42 L14.1 34.57 L14.84 34.6 L25.68 34.6 M35.52 26.49 L35.52 22.28 M12.2 34.6 L10.88 38.12"/><path d="M9.12 22.28 V9.96 A5.06 5.06 0 0 1 19.24 9.96"/><circle class="pt" cx="19.24" cy="15.77" r="2.4"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M6.48 22.28 V26.24 A8.36 8.36 0 0 0 14.84 34.6 H27.16 A8.36 8.36 0 0 0 35.52 26.24 V22.28"/><path class="i" d="M12.2 34.6 L10.88 38.12"/><path class="i" d="M29.8 34.6 L31.12 38.12"/><path class="i" d="M9.12 22.28 V9.96 A5.06 5.06 0 0 1 19.24 9.96"/><path class="ko i" d="M3.84 22.28 H38.16"/><circle class="pt" cx="19.24" cy="15.77" r="2.4"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M6.48 22.28 V26.24 A8.36 8.36 0 0 0 14.84 34.6 H27.16 A8.36 8.36 0 0 0 35.52 26.24 V22.28" fill="#FF9F43" stroke="#FF9F43"/><path d="M12.2 34.6 L10.88 38.12" fill="none" stroke="#FF9F43"/><path d="M29.8 34.6 L31.12 38.12" fill="none" stroke="#FF9F43"/><path d="M9.12 22.28 V9.96 A5.06 5.06 0 0 1 19.24 9.96" fill="none" stroke="#FF9F43"/><path d="M3.84 22.28 H38.16" fill="none" stroke="#fff"/><circle cx="19.24" cy="15.77" r="2.4" fill="#FF9F43"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 4, cycles: 1, tone: "none", sfx: "bubble", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
