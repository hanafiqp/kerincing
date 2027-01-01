// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "passport-x-simple",
  label: "Passport x simple",
  group: "Travel actions",
  story: "Passport opens, x shakes no",
  color: "#D9456E",
  accent: "#FFC83D",
  body: "paper",
  size: 0.3,
  simple: "passport-x",
  line: `<g data-part="base"><path class="s n" d="M26.38 37.68 L11.71 37.65 L11.22 37.57 L10.29 37.24 L9.46 36.72 L8.76 36.02 L8.24 35.19 L7.91 34.26 L7.8 33.28 L7.8 9.52 L7.91 8.54 L8.24 7.61 L8.76 6.78 L9.46 6.08 L9.86 5.79 L10.75 5.37 L11.22 5.23 L12.2 5.12 L30.29 5.15 L31.25 5.37 L32.14 5.79 L32.91 6.41 L33.53 7.18 L33.95 8.07 L34.17 9.03 L34.2 9.52 L34.2 25.36 L33.54 25.5 L32.73 25.23 L31.13 25.14 L30.33 25.22 L28.81 25.71 L27.46 26.55 L26.89 27.1 L26 28.42 L25.62 29.11 L25.17 30.62 L25.11 31.43 L25.2 32.25 L25.34 33.05 L25.97 34.58 L26.35 35.27 L26.88 35.93 L27.55 36.51 L27.45 37.05 Z"/><path class="s lt" d="M26.72 17.88 A5.72 5.72 0 0 1 21 23.6 A5.72 5.72 0 0 1 15.28 17.88 A5.72 5.72 0 0 1 21 12.16 A5.72 5.72 0 0 1 26.72 17.88 Z"/><path d="M26.58 37.68 L11.71 37.65 L10.75 37.43 L9.86 37.01 L9.09 36.39 L8.47 35.62 L8.24 35.19 L7.97 34.5 L7.83 33.77 L7.8 33.28 L7.8 9.52 L7.86 8.78 L7.97 8.3 L8.13 7.84 L8.47 7.18 L8.76 6.78 L9.27 6.24 L10.07 5.67 L10.98 5.29 L11.95 5.13 L30.05 5.13 L30.54 5.18 L31.25 5.37 L31.71 5.56 L32.35 5.93 L33.08 6.59 L33.53 7.18 L33.95 8.07 L34.17 9.03 L34.2 25.61"/><path d="M15.72 30.64 L25.05 30.64"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M12.2 5.12 H29.8 A4.4 4.4 0 0 1 34.2 9.52 V33.28 A4.4 4.4 0 0 1 29.8 37.68 H12.2 A4.4 4.4 0 0 1 7.8 33.28 V9.52 A4.4 4.4 0 0 1 12.2 5.12 Z"/><path class="ko i" d="M26.72 17.88 A5.72 5.72 0 0 1 21 23.6 A5.72 5.72 0 0 1 15.28 17.88 A5.72 5.72 0 0 1 21 12.16 A5.72 5.72 0 0 1 26.72 17.88 Z"/><path class="ko i" d="M15.72 30.64 H26.28"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M12.2 5.12 H29.8 A4.4 4.4 0 0 1 34.2 9.52 V33.28 A4.4 4.4 0 0 1 29.8 37.68 H12.2 A4.4 4.4 0 0 1 7.8 33.28 V9.52 A4.4 4.4 0 0 1 12.2 5.12 Z" fill="#D9456E" stroke="#D9456E"/><path d="M26.72 17.88 A5.72 5.72 0 0 1 21 23.6 A5.72 5.72 0 0 1 15.28 17.88 A5.72 5.72 0 0 1 21 12.16 A5.72 5.72 0 0 1 26.72 17.88 Z" fill="none" stroke="#fff"/><path d="M15.72 30.64 H26.28" fill="none" stroke="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FFC83D"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "rustle", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
