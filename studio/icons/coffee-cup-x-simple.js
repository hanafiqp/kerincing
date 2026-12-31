// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "coffee-cup-x-simple",
  label: "Coffee cup x simple",
  group: "Everyday actions",
  story: "Cup clinks, x shakes no",
  color: "#F26B3A",
  accent: "#FFC83D",
  body: "ceramic",
  size: 0.4,
  simple: "coffee-cup-x",
  line: `<g data-part="base"><path class="s n" d="M25.68 35.01 L24.82 35.49 L23.91 35.87 L22.96 36.14 L21.99 36.3 L15.23 36.35 L13.76 36.14 L12.81 35.87 L11.9 35.49 L10.63 34.74 L9.5 33.78 L8.54 32.65 L7.79 31.38 L7.41 30.47 L7.04 29.03 L6.92 27.56 L6.92 16.12 L29.8 16.12 L29.8 25.07 L29.5 25.48 L28.16 26.07 L27.37 26.63 L27.02 26.97 L26.68 27.31 L26.12 28.11 L25.52 29.44 L25.21 30.34 L25.17 32.31 L25.37 33.28 L25.95 34.66 Z"/><path d="M25.89 34.88 L25.04 35.38 L24.14 35.78 L23.2 36.08 L22.23 36.27 L21 36.36 L15.23 36.35 L14.49 36.27 L13.52 36.08 L12.81 35.87 L12.13 35.59 L11.46 35.26 L10.83 34.88 L10.23 34.44 L9.5 33.78 L8.69 32.85 L8.27 32.24 L7.9 31.6 L7.59 30.93 L7.34 30.23 L7.14 29.52 L7.01 28.79 L6.92 27.56 L6.92 16.12 L29.8 16.12 L29.8 25.32"/><path d="M29.8 19.64 L32.25 19.65 L32.74 19.7 L33.47 19.87 L33.94 20.05 L34.6 20.4 L35.2 20.84 L35.72 21.38 L36.15 21.99 L36.48 22.66 L36.71 23.37 L36.83 24.11 L36.83 24.85 L36.71 25.59 L36.48 26.3 L36.15 26.97"/><path d="M13.96 5.56 v4.4"/><path d="M22.76 5.56 v4.4"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M6.92 16.12 h22.88 v11.44 a8.8 8.8 0 0 1 -8.8 8.8 h-5.28 A8.8 8.8 0 0 1 6.92 27.56 Z"/><path class="i" d="M29.8 19.64 h2.2 a4.84 4.84 0 0 1 0 9.68 h-2.38"/><path class="i" d="M13.96 5.56 v4.4"/><path class="i" d="M22.76 5.56 v4.4"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M6.92 16.12 h22.88 v11.44 a8.8 8.8 0 0 1 -8.8 8.8 h-5.28 A8.8 8.8 0 0 1 6.92 27.56 Z" fill="#F26B3A" stroke="#F26B3A"/><path d="M29.8 19.64 h2.2 a4.84 4.84 0 0 1 0 9.68 h-2.38" fill="none" stroke="#F26B3A"/><path d="M13.96 5.56 v4.4" fill="none" stroke="#F26B3A"/><path d="M22.76 5.56 v4.4" fill="none" stroke="#F26B3A"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FFC83D"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2.4], hold: 50, sfx: "clink", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
