// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "elevator-x-simple",
  label: "Elevator button x simple",
  group: "Room & key actions",
  story: "Lift arrives, x shakes no",
  color: "#F2A81D",
  accent: "#FF5263",
  body: "metal",
  size: 3,
  simple: "elevator-x",
  line: `<g data-part="base"><path class="s n" d="M25.97 38.12 L9.07 38.09 L8.11 37.87 L7.22 37.45 L6.45 36.83 L5.83 36.06 L5.6 35.63 L5.27 34.7 L5.16 33.72 L5.16 9.08 L5.27 8.1 L5.41 7.63 L5.83 6.74 L6.45 5.97 L7.22 5.35 L8.11 4.93 L8.58 4.79 L9.56 4.68 L32.44 4.68 L33.42 4.79 L34.35 5.12 L34.78 5.35 L35.55 5.97 L36.17 6.74 L36.4 7.17 L36.73 8.1 L36.84 9.08 L36.84 27.31 L36.19 27.17 L35.45 26.53 L34.62 25.96 L33.73 25.55 L31.84 25.15 L30.88 25.15 L29.95 25.32 L29.07 25.65 L28.21 26.04 L27.43 26.57 L26.76 27.23 L25.72 28.8 L25.37 29.67 L25.18 30.61 L25.15 31.57 L25.2 32.52 L25.42 33.45 L25.81 34.36 L26.36 35.22 L26.98 35.98 L27.65 36.66 L27.17 37.31 Z"/><path d="M26.22 38.12 L9.07 38.09 L8.11 37.87 L7.22 37.45 L6.45 36.83 L5.83 36.06 L5.6 35.63 L5.33 34.94 L5.22 34.46 L5.16 33.72 L5.16 9.08 L5.27 8.1 L5.49 7.4 L5.83 6.74 L6.45 5.97 L7.01 5.49 L7.88 5.01 L8.58 4.79 L9.56 4.68 L32.69 4.69 L33.42 4.79 L33.89 4.93 L34.35 5.12 L34.99 5.49 L35.72 6.15 L36.29 6.95 L36.67 7.86 L36.83 8.83 L36.84 27.5"/><path d="M14.84 28.44 V14.36 M10.88 18.32 L14.84 14.36 L18.8 18.32"/><path d="M27.16 14.36 L27.16 26.71 M23.2 24.48 L26.3 27.58"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9.56 4.68 H32.44 A4.4 4.4 0 0 1 36.84 9.08 V33.72 A4.4 4.4 0 0 1 32.44 38.12 H9.56 A4.4 4.4 0 0 1 5.16 33.72 V9.08 A4.4 4.4 0 0 1 9.56 4.68 Z"/><path class="ko i" d="M14.84 28.44 V14.36"/><path class="ko i" d="M10.88 18.32 L14.84 14.36 L18.8 18.32"/><path class="ko i" d="M27.16 14.36 V28.44"/><path class="ko i" d="M23.2 24.48 L27.16 28.44 L31.12 24.48"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9.56 4.68 H32.44 A4.4 4.4 0 0 1 36.84 9.08 V33.72 A4.4 4.4 0 0 1 32.44 38.12 H9.56 A4.4 4.4 0 0 1 5.16 33.72 V9.08 A4.4 4.4 0 0 1 9.56 4.68 Z" fill="#F2A81D" stroke="#F2A81D"/><path d="M14.84 28.44 V14.36" fill="none" stroke="#fff"/><path d="M10.88 18.32 L14.84 14.36 L18.8 18.32" fill="none" stroke="#fff"/><path d="M27.16 14.36 V28.44" fill="none" stroke="#fff"/><path d="M23.2 24.48 L27.16 28.44 L31.12 24.48" fill="none" stroke="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "ping", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
