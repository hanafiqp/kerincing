// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "towel-stack-x-simple",
  label: "Towel stack x simple",
  group: "Laundry & cleaning actions",
  story: "Towels settle, x shakes no",
  color: "#F06595",
  accent: "#FFC83D",
  body: "cloth",
  size: 0.6,
  simple: "towel-stack-x",
  line: `<g data-part="base"><path class="s n" d="M27.21 36.36 L11.32 36.36 L10.32 36.29 L8.87 35.95 L7.51 35.32 L6.3 34.43 L5.3 33.32 L4.53 32.03 L4.18 31.1 L3.94 30.12 L3.84 28.63 L3.94 27.64 L4.18 26.66 L4.76 25.29 L5.61 24.05 L6.3 23.33 L7.09 22.71 L8.4 21.99 L9.83 21.55 L11.32 21.4 L30.68 21.4 L31.68 21.47 L32.66 21.67 L33.6 21.99 L34.49 22.44 L35.32 23.01 L36.06 23.68 L36.7 24.44 L37.24 25.29 L37.66 26.19 L36.95 27.55 L36.34 27.36 L34.9 26.11 L34.07 25.67 L32.31 25.17 L31.4 25.12 L29.63 25.4 L28.79 25.72 L27.3 26.69 L26.67 27.32 L25.7 28.82 L25.38 29.66 L25.11 31.43 L25.16 32.34 L25.66 34.1 L26.11 34.92 L26.71 35.69 Z"/><path class="s" d="M11.32 21.4 A7.48 7.48 0 0 1 11.32 6.44 H30.68 A7.48 7.48 0 0 1 30.68 21.4 Z"/><path d="M30.68 21.4 L31.68 21.47 L32.9 21.74 L34.05 22.2 L35.12 22.86 L35.88 23.5 L36.7 24.44 L37.36 25.51 L37.75 26.43 M27.21 36.36 L11.32 36.36 L10.57 36.32 L9.34 36.09 L8.17 35.67 L7.09 35.05 L6.12 34.26 L5.3 33.32 L4.76 32.47 L4.25 31.33 L3.99 30.37 L3.86 29.38 L3.86 28.38 L4.04 27.15 L4.34 26.19 L4.88 25.07 L5.45 24.24 L6.12 23.5 L7.09 22.71 L7.95 22.2 L9.1 21.74 L10.32 21.47 L11.32 21.4 M15.72 28.88 L25.47 28.88"/><path d="M15.72 13.92 H37.72"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M30.68 21.4 A7.48 7.48 0 0 1 30.68 36.36 H11.32 A7.48 7.48 0 0 1 11.32 21.4"/><path class="b" d="M11.32 21.4 A7.48 7.48 0 0 1 11.32 6.44 H30.68 A7.48 7.48 0 0 1 30.68 21.4 Z"/><path class="ko i" d="M15.72 28.88 H37.72"/><path class="ko i" d="M15.72 13.92 H37.72"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M30.68 21.4 A7.48 7.48 0 0 1 30.68 36.36 H11.32 A7.48 7.48 0 0 1 11.32 21.4" fill="#F06595" stroke="#F06595"/><path d="M11.32 21.4 A7.48 7.48 0 0 1 11.32 6.44 H30.68 A7.48 7.48 0 0 1 30.68 21.4 Z" fill="#F06595" stroke="#F06595"/><path d="M15.72 28.88 H37.72" fill="none" stroke="#fff"/><path d="M15.72 13.92 H37.72" fill="none" stroke="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FFC83D"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, 2], hold: 50, sfx: "flap", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
