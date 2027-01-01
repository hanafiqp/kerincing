// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "hammer-off-simple",
  label: "Hammer off simple",
  group: "Tool actions",
  story: "Hammer knocks, line strikes it out",
  color: "#FF8A3D",
  accent: "#FF5263",
  body: "metal",
  size: 0.7,
  simple: "hammer-off",
  line: `<g data-part="base"><path class="s" d="M15.25 6 L27.53 6.01 L29.06 6.09 L30.75 6.33 L31.67 6.53 L32.77 6.84 L33.82 7.23 L34.81 7.69 L35.75 8.21 L36.64 8.81 L37.48 9.48 L38.27 10.21 L38.86 10.85 L39.56 11.71 L40.09 12.44 L40.7 13.42 L41.67 15.36 L42.5 17.5 L40.45 16.69 L38.74 16.22 L37.8 16.06 L36.88 15.96 L35.98 15.94 L35.11 15.99 L33.64 16.25 L32.24 16.73 L31.48 17.11 L30.56 17.68 L29.68 18.37 L29 19 L28.25 19"/><path d="M9.75 19 L7 19 L7 16.25 M16 25.25 L16.01 38.74 L16.12 39.46 L16.35 40.14 L16.71 40.77 L17.17 41.33 L17.93 41.92 L18.58 42.24 L19.28 42.43 L20.49 42.53 L21.21 42.47 L22.14 42.18 L22.77 41.82 L23.33 41.35 L23.66 40.99 L24.05 40.37 L24.25 39.93 L24.44 39.23 L24.5 38.5 L24.5 33.75"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M7 6 H27 C35 6 40 10 42.5 17.5 C37 15 32.5 15.5 29 19 H7 Z"/><path class="i" d="M16 19 V38.5 A4 4 0 0 0 20 42.5 A4 4 0 0 0 24.5 38.5 V19"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M7 6 H27 C35 6 40 10 42.5 17.5 C37 15 32.5 15.5 29 19 H7 Z" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M16 19 V38.5 A4 4 0 0 0 20 42.5 A4 4 0 0 0 24.5 38.5 V19" fill="none" stroke="#FF8A3D"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 9, cycles: 1, tone: "none", sfx: "knock", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
