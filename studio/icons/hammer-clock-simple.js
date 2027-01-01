// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "hammer-clock-simple",
  label: "Hammer clock simple",
  group: "Tool actions",
  story: "Hammer knocks, hands tick",
  color: "#FF8A3D",
  accent: "#B98CFF",
  body: "metal",
  size: 0.7,
  simple: "hammer-clock",
  line: `<g data-part="base"><path class="s" d="M6.04 5.56 L24.43 5.58 L25.45 5.64 L26.67 5.8 L27.6 5.99 L28.7 6.3 L30.15 6.87 L31.48 7.59 L32.7 8.48 L33.34 9.05 L33.95 9.68 L34.92 10.89 L35.79 12.26 L36.54 13.77 L37.28 15.68 L35.73 15.05 L34.24 14.62 L32.81 14.37 L32.12 14.31 L31.23 14.32 L30.57 14.37 L29.73 14.52 L28.91 14.75 L28.12 15.07 L27.54 15.36 L26.8 15.82 L26.09 16.37 L25.4 17 L6.04 17 L6.04 5.56 Z"/><path d="M13.96 17 L13.96 34.16 L13.99 34.64 L14.09 35.11 L14.35 35.78 L14.6 36.19 L14.91 36.56 L15.45 37.04 L15.86 37.29 L16.3 37.48 L17 37.65 L18.23 37.69 L18.96 37.55 L19.65 37.25 M21.44 27.69 L21.44 17"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="base"><path class="b" d="M6.04 5.56 H23.64 C30.68 5.56 35.08 9.08 37.28 15.68 C32.44 13.48 28.48 13.92 25.4 17 H6.04 Z"/><path class="i" d="M13.96 17 V34.16 A3.52 3.52 0 0 0 17.48 37.68 A3.52 3.52 0 0 0 21.44 34.16 V17"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M6.04 5.56 H23.64 C30.68 5.56 35.08 9.08 37.28 15.68 C32.44 13.48 28.48 13.92 25.4 17 H6.04 Z" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M13.96 17 V34.16 A3.52 3.52 0 0 0 17.48 37.68 A3.52 3.52 0 0 0 21.44 34.16 V17" fill="none" stroke="#FF8A3D"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#B98CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#B98CFF"/></g></g></g></svg>`,
  parts: {base: null, mark: null, hands: "mark"},
  motion: [{verb: "ring", pivot: [24, 42], amp: 9, cycles: 1, tone: "none", sfx: "knock", part: "base"}, {verb: "spin", part: "hands", pivot: [36.5, 36.5], style: "tick", step: 90, steps: 4, delay: 50}],
};
