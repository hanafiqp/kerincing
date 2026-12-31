// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "ship-x-simple",
  label: "Ship x simple",
  group: "Rides",
  story: "Ship rocks, x shakes no",
  color: "#4F7BFF",
  accent: "#FF5263",
  body: "metal",
  size: 9,
  simple: "ship-x",
  line: `<g data-part="base"><path class="s n" d="M25.42 29.32 L8.24 29.32 L4.72 20.96 L21 15.68 L37.28 20.96 L35.24 25.8 L34.91 26.11 L33.12 25.31 L31.73 25.19 L30.28 25.25 L28.53 25.92 L27.33 26.67 L26.66 27.33 L26.12 28.11 L25.72 28.97 Z"/><path d="M8.24 29.32 L4.72 20.96 L21 15.68 L37.28 20.96 L35.09 26.16 M10.88 18.76 L10.88 9.52 L31.12 9.52 L31.12 18.76 M21 9.52 L21 4.68"/><path d="M4.28 36.36 L5.54 36.27 L6.56 36.01 L7.4 35.65 L9.16 34.6 L9.96 34.2 L10.91 33.9 L11.83 33.76 L12.64 33.72 L13.43 33.75 L14.12 33.85 L14.72 33.99 L15.75 34.4 L17.59 35.51 L18.38 35.9 L19.31 36.19 L20.46 36.34 L21.28 36.36 L22.03 36.3 L22.69 36.19 L23.27 36.03 L24.26 35.6 L25.81 34.65"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.24 29.32 L4.72 20.96 L21 15.68 l16.28 5.28 l-3.52 8.36 Z"/><path class="i" d="M10.88 18.76 V9.52 h20.24 V18.76"/><path class="i" d="M21 9.52 V4.68"/><path class="i" d="M4.28 36.36 c4.14 0 4.14 -2.64 8.36 -2.64 s4.14 2.64 8.36 2.64 s4.14 -2.64 8.36 -2.64 s4.14 2.64 8.36 2.64"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.24 29.32 L4.72 20.96 L21 15.68 l16.28 5.28 l-3.52 8.36 Z" fill="#4F7BFF" stroke="#4F7BFF"/><path d="M10.88 18.76 V9.52 h20.24 V18.76" fill="none" stroke="#4F7BFF"/><path d="M21 9.52 V4.68" fill="none" stroke="#4F7BFF"/><path d="M4.28 36.36 c4.14 0 4.14 -2.64 8.36 -2.64 s4.14 2.64 8.36 2.64 s4.14 -2.64 8.36 -2.64 s4.14 2.64 8.36 2.64" fill="none" stroke="#4F7BFF"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "ship-horn", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
