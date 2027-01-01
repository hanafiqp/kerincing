// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "headphones-x-simple",
  label: "Headphones x simple",
  group: "Device actions",
  story: "Headphones nod, x shakes no",
  color: "#C026D3",
  accent: "#FF5263",
  body: "plastic",
  size: 0.5,
  simple: "headphones-x",
  line: `<g data-part="base"><path class="s" d="M7.8 24.04 H8.68 A3.52 3.52 0 0 1 12.2 27.56 V33.72 A3.52 3.52 0 0 1 8.68 37.24 H7.8 A3.52 3.52 0 0 1 4.28 33.72 V27.56 A3.52 3.52 0 0 1 7.8 24.04 Z"/><path d="M4.28 28.44 L4.29 21.78 L4.37 20.54 L4.59 19.06 L5.02 17.37 L5.61 15.74 L6.38 14.17 L7.3 12.7 L8.37 11.32 L9.76 9.9 L11.31 8.65 L12.78 7.72 L14.34 6.94 L16.21 6.26 L18.15 5.8 L20.13 5.58 L22.12 5.6 L24.09 5.85 L25.79 6.26 L27.66 6.94 L29.43 7.84 L30.89 8.8 L32.42 10.07 L33.79 11.51 L34.84 12.9 L35.86 14.61 L36.58 16.2 L37.19 18.09 L37.54 19.8 L37.69 21.28 L37.72 26.72"/><path d="M30.92 24.99 L31.29 24.68 L31.7 24.43 L32.14 24.24 L32.6 24.11 L33.32 24.04 L34.44 24.05 L34.92 24.11 L35.38 24.24 L35.82 24.43 L36.23 24.68 L36.6 24.99 L36.93 25.34 L37.21 25.73 L37.43 26.16 L37.59 26.61"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M33.32 24.04 H34.2 A3.52 3.52 0 0 1 37.72 27.56 V33.72 A3.52 3.52 0 0 1 34.2 37.24 H33.32 A3.52 3.52 0 0 1 29.8 33.72 V27.56 A3.52 3.52 0 0 1 33.32 24.04 Z"/><path class="b" d="M7.8 24.04 H8.68 A3.52 3.52 0 0 1 12.2 27.56 V33.72 A3.52 3.52 0 0 1 8.68 37.24 H7.8 A3.52 3.52 0 0 1 4.28 33.72 V27.56 A3.52 3.52 0 0 1 7.8 24.04 Z"/><path class="i" d="M4.28 28.44 V22.28 A16.72 16.72 0 0 1 37.72 22.28 V28.44"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M33.32 24.04 H34.2 A3.52 3.52 0 0 1 37.72 27.56 V33.72 A3.52 3.52 0 0 1 34.2 37.24 H33.32 A3.52 3.52 0 0 1 29.8 33.72 V27.56 A3.52 3.52 0 0 1 33.32 24.04 Z" fill="#C026D3" stroke="#C026D3"/><path d="M7.8 24.04 H8.68 A3.52 3.52 0 0 1 12.2 27.56 V33.72 A3.52 3.52 0 0 1 8.68 37.24 H7.8 A3.52 3.52 0 0 1 4.28 33.72 V27.56 A3.52 3.52 0 0 1 7.8 24.04 Z" fill="#C026D3" stroke="#C026D3"/><path d="M4.28 28.44 V22.28 A16.72 16.72 0 0 1 37.72 22.28 V28.44" fill="none" stroke="#C026D3"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "music", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
