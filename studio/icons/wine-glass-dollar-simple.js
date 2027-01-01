// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "wine-glass-dollar-simple",
  label: "Wine glass dollar simple",
  group: "Kitchen & dining actions",
  story: "Glass clinks, dollar chimes",
  color: "#C2255C",
  accent: "#2FC274",
  body: "glass",
  size: 0.3,
  simple: "wine-glass-dollar",
  line: `<g data-part="base"><path class="s" d="M11.76 5.12 L30.24 5.12 L31.56 16.12 L31.49 17.36 L31.32 18.35 L31.07 19.31 L30.72 20.25 L30.29 21.15 L29.77 22 L29.18 22.8 L28.51 23.54 L27.78 24.22 L26.98 24.82 L26.14 25.35 L25.01 25.89 L24.07 26.22 L23.11 26.47 L22.12 26.62 L21.12 26.68 L20.13 26.64 L19.14 26.51 L18.17 26.29 L17.22 25.98 L16.31 25.58 L15.43 25.09 L14.61 24.53 L13.67 23.72 L12.98 22.99 L12.52 22.41 L11.96 21.58 L11.49 20.7 L11.19 20.02 L10.73 18.59 L10.55 17.61 L10.47 16.87 L10.44 16.12 L11.76 5.12 Z"/><path d="M21 26.68 L21 37.68 M13.96 37.68 L26.06 37.68 M11.14 15.24 L30.86 15.24"/></g><g data-part="mark"><path class="liq" d="M41 32.2 C40 30.8 38.4 30.2 36.5 30.2 C33.9 30.2 32 31.4 32 33.4 C32 37.8 41.2 35.6 41.2 39.9 C41.2 42 39.2 43.2 36.5 43.2 C34.4 43.2 32.7 42.5 31.7 41 M36.5 27.8 V30 M36.5 43.4 V45.6"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M11.76 5.12 H30.24 L31.56 16.12 A10.56 10.56 0 0 1 10.44 16.12 Z"/><path class="i" d="M21 26.68 V37.68"/><path class="i" d="M13.96 37.68 H28.04"/><path class="ko i" d="M11.14 15.24 H30.86"/></g><path class="gap i" d="M41 32.2 C40 30.8 38.4 30.2 36.5 30.2 C33.9 30.2 32 31.4 32 33.4 C32 37.8 41.2 35.6 41.2 39.9 C41.2 42 39.2 43.2 36.5 43.2 C34.4 43.2 32.7 42.5 31.7 41"/><path class="gap i" d="M36.5 27.8 V30"/><path class="gap i" d="M36.5 43.4 V45.6"/><g data-part="mark"><path class="i" d="M41 32.2 C40 30.8 38.4 30.2 36.5 30.2 C33.9 30.2 32 31.4 32 33.4 C32 37.8 41.2 35.6 41.2 39.9 C41.2 42 39.2 43.2 36.5 43.2 C34.4 43.2 32.7 42.5 31.7 41"/><path class="i" d="M36.5 27.8 V30"/><path class="i" d="M36.5 43.4 V45.6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M11.76 5.12 H30.24 L31.56 16.12 A10.56 10.56 0 0 1 10.44 16.12 Z" fill="#C2255C" stroke="#C2255C"/><path d="M21 26.68 V37.68" fill="none" stroke="#C2255C"/><path d="M13.96 37.68 H28.04" fill="none" stroke="#C2255C"/><path d="M11.14 15.24 H30.86" fill="none" stroke="#fff"/></g><path d="M41 32.2 C40 30.8 38.4 30.2 36.5 30.2 C33.9 30.2 32 31.4 32 33.4 C32 37.8 41.2 35.6 41.2 39.9 C41.2 42 39.2 43.2 36.5 43.2 C34.4 43.2 32.7 42.5 31.7 41" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M36.5 27.8 V30" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M36.5 43.4 V45.6" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M41 32.2 C40 30.8 38.4 30.2 36.5 30.2 C33.9 30.2 32 31.4 32 33.4 C32 37.8 41.2 35.6 41.2 39.9 C41.2 42 39.2 43.2 36.5 43.2 C34.4 43.2 32.7 42.5 31.7 41" fill="none" stroke="#2FC274"/><path d="M36.5 27.8 V30" fill="none" stroke="#2FC274"/><path d="M36.5 43.4 V45.6" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "clink", part: "base"}, {part: "mark", verb: "pop", scale: 1.3, sfx: "coin", delay: 150}],
};
