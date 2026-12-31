// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bed-x-simple",
  label: "Bed x simple",
  group: "Travel actions",
  story: "Springs give, x shakes no",
  color: "#D6336C",
  accent: "#FFC83D",
  body: "wood",
  size: 2,
  simple: "bed-x",
  line: `<g data-part="base"><path class="s n" d="M25.31 29.76 L18.36 29.76 L18.36 20.52 L32 20.52 L32.99 20.61 L33.96 20.86 L34.86 21.29 L35.68 21.86 L36.69 22.96 L37.18 23.82 L37.53 24.76 L37.7 25.74 L37.72 26.68 L36.81 27.65 L34.9 26.11 L33.75 25.55 L32.52 25.2 L31.89 25.13 L30.64 25.16 L30.02 25.28 L28.85 25.68 L28.3 25.96 L27.3 26.69 L26.86 27.12 L26.12 28.11 L25.56 29.2 Z"/><path class="s" d="M14.31 21.84 A2.99 2.99 0 0 1 11.32 24.83 A2.99 2.99 0 0 1 8.33 21.84 A2.99 2.99 0 0 1 11.32 18.85 A2.99 2.99 0 0 1 14.31 21.84 Z"/><path d="M4.28 9.96 L4.28 34.6 M4.28 29.76 L25.24 29.76"/><path d="M18.36 29.76 L18.36 20.52 L32 20.52 L32.99 20.61 L33.72 20.78 L34.42 21.06 L35.28 21.55 L36.04 22.2 L36.69 22.96 L37.18 23.82 L37.53 24.76 L37.7 25.74 L37.72 26.71"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M18.36 29.76 V20.52 h13.64 a5.72 5.72 0 0 1 5.72 5.72 v3.52"/><path class="b" d="M14.31 21.84 A2.99 2.99 0 0 1 11.32 24.83 A2.99 2.99 0 0 1 8.33 21.84 A2.99 2.99 0 0 1 11.32 18.85 A2.99 2.99 0 0 1 14.31 21.84 Z"/><path class="i" d="M4.28 9.96 v24.64"/><path class="i" d="M4.28 29.76 h33.44"/><path class="i" d="M37.72 26.68 L37.72 34.6"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M18.36 29.76 V20.52 h13.64 a5.72 5.72 0 0 1 5.72 5.72 v3.52" fill="#D6336C" stroke="#D6336C"/><path d="M14.31 21.84 A2.99 2.99 0 0 1 11.32 24.83 A2.99 2.99 0 0 1 8.33 21.84 A2.99 2.99 0 0 1 11.32 18.85 A2.99 2.99 0 0 1 14.31 21.84 Z" fill="#D6336C" stroke="#D6336C"/><path d="M4.28 9.96 v24.64" fill="none" stroke="#D6336C"/><path d="M4.28 29.76 h33.44" fill="none" stroke="#D6336C"/><path d="M37.72 26.68 L37.72 34.6" fill="none" stroke="#D6336C"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FFC83D"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 2, sfx: "boing", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
