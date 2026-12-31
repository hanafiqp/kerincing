// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "deploy-rocket-clock-simple",
  label: "Deploy rocket clock simple",
  group: "Everyday actions",
  story: "Rocket lifts, hands tick",
  color: "#FF6B5B",
  accent: "#B98CFF",
  body: "metal",
  size: 3,
  simple: "deploy-rocket-clock",
  line: `<g data-part="base"><path class="s n" d="M20.5 29.32 L13.52 29.32 L13.52 20.52 L13.64 18.07 L14.02 15.73 L14.66 13.49 L15.38 11.79 L16.54 9.76 L17.68 8.24 L19.03 6.8 L20.58 5.44 L21 5.12 L22.97 6.8 L24.62 8.61 L25.46 9.76 L26.19 10.96 L27.17 13.06 L27.87 15.27 L28.3 17.59 L28.48 20.02 L28.48 21.01 L28.12 21.34 L26.51 22.27 L25.38 23.1 L24.34 24.03 L23.38 25.05 L22.01 26.92 L20.93 28.99 Z"/><path d="M20.5 29.32 L13.52 29.32 L13.54 19.53 L13.7 17.59 L14.02 15.73 L14.37 14.37 L14.74 13.27 L15.18 12.21 L15.7 11.17 L16.28 10.16 L16.94 9.18 L17.68 8.24 L18.5 7.33 L19.78 6.11 L21 5.12 L22.03 5.94 L23.15 6.97 L24.16 8.05 L25.06 9.18 L25.84 10.36 L26.62 11.79 L27.17 13.06 L27.69 14.6 L28.03 15.96 L28.3 17.59 L28.45 19.28 L28.48 21.01 M13.52 20.08 L5.16 27.56 L5.16 35.48 L13.52 29.32"/><circle class="pt" cx="21" cy="17.88" r="3"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="base"><path class="b" d="M21 5.12 C26.28 9.08 28.48 14.36 28.48 20.52 V29.32 H13.52 V20.52 C13.52 14.36 15.72 9.08 21 5.12 Z"/><path class="i" d="M13.52 20.08 L5.16 27.56 V35.48 L13.52 29.32"/><path class="i" d="M28.48 20.08 L36.84 27.56 V35.48 L28.48 29.32"/><path class="i" d="M21 35.48 V38.56"/><circle class="ko pt" cx="21" cy="17.88" r="3"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M21 5.12 C26.28 9.08 28.48 14.36 28.48 20.52 V29.32 H13.52 V20.52 C13.52 14.36 15.72 9.08 21 5.12 Z" fill="#FF6B5B" stroke="#FF6B5B"/><path d="M13.52 20.08 L5.16 27.56 V35.48 L13.52 29.32" fill="none" stroke="#FF6B5B"/><path d="M28.48 20.08 L36.84 27.56 V35.48 L28.48 29.32" fill="none" stroke="#FF6B5B"/><path d="M21 35.48 V38.56" fill="none" stroke="#FF6B5B"/><circle cx="21" cy="17.88" r="3" fill="#fff"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#B98CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#B98CFF"/></g></g></g></svg>`,
  parts: {base: null, mark: null, hands: "mark"},
  motion: [{verb: "slide", by: [2, -2], hold: 50, sfx: "jet", part: "base"}, {verb: "spin", part: "hands", pivot: [36.5, 36.5], style: "tick", step: 90, steps: 4, delay: 50}],
};
