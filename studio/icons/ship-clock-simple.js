// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "ship-clock-simple",
  label: "Ship clock simple",
  group: "Rides",
  story: "Ship rocks, hands tick",
  color: "#4F7BFF",
  accent: "#B98CFF",
  body: "metal",
  size: 9,
  simple: "ship-clock",
  line: `<g data-part="base"><path class="s n" d="M20.51 29.32 L8.24 29.32 L4.72 20.96 L21 15.68 L33.09 19.6 L32.47 19.91 L30.55 20.36 L28.71 21.05 L26.97 21.98 L25.88 22.72 L24.38 23.99 L23.05 25.45 L21.92 27.06 L21.01 28.81 Z"/><path d="M8.24 29.32 L4.72 20.96 L21 15.68 L33.27 19.66 M10.88 18.76 L10.88 9.52 L31.12 9.52 L31.12 18.76 M21 9.52 L21 4.68"/><path d="M4.28 36.36 L5.54 36.27 L6.18 36.13 L6.74 35.95 L7.56 35.57 L9.46 34.43 L10.51 34.01 L11.59 33.78 L12.64 33.72 L13.9 33.81 L14.53 33.94 L15.09 34.12 L16.05 34.57 L18.05 35.75 L18.73 36.03 L19.52 36.23"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.24 29.32 L4.72 20.96 L21 15.68 l16.28 5.28 l-3.52 8.36 Z"/><path class="i" d="M10.88 18.76 V9.52 h20.24 V18.76"/><path class="i" d="M21 9.52 V4.68"/><path class="i" d="M4.28 36.36 c4.14 0 4.14 -2.64 8.36 -2.64 s4.14 2.64 8.36 2.64 s4.14 -2.64 8.36 -2.64 s4.14 2.64 8.36 2.64"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.24 29.32 L4.72 20.96 L21 15.68 l16.28 5.28 l-3.52 8.36 Z" fill="#4F7BFF" stroke="#4F7BFF"/><path d="M10.88 18.76 V9.52 h20.24 V18.76" fill="none" stroke="#4F7BFF"/><path d="M21 9.52 V4.68" fill="none" stroke="#4F7BFF"/><path d="M4.28 36.36 c4.14 0 4.14 -2.64 8.36 -2.64 s4.14 2.64 8.36 2.64 s4.14 -2.64 8.36 -2.64 s4.14 2.64 8.36 2.64" fill="none" stroke="#4F7BFF"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#B98CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#B98CFF"/></g></g></g></svg>`,
  parts: {base: null, mark: null, hands: "mark"},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "ship-horn", part: "base"}, {verb: "spin", part: "hands", pivot: [36.5, 36.5], style: "tick", step: 90, steps: 4, delay: 50}],
};
