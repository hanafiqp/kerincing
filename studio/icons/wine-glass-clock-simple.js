// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "wine-glass-clock-simple",
  label: "Wine glass clock simple",
  group: "Kitchen & dining actions",
  story: "Glass clinks, hands tick",
  color: "#C2255C",
  accent: "#B98CFF",
  body: "glass",
  size: 0.3,
  simple: "wine-glass-clock",
  line: `<g data-part="base"><path class="s n" d="M21.74 26.65 L19.76 26.61 L18.31 26.33 L16.9 25.85 L15.58 25.18 L13.98 24.01 L12.95 22.95 L12.07 21.75 L11.37 20.45 L11 19.52 L10.63 18.09 L10.44 16.12 L11.76 5.12 L30.24 5.12 L31.56 16.12 L31.37 18.09 L30.83 19.99 L30.47 20.39 L29.19 20.84 L27.96 21.41 L26.79 22.09 L25.68 22.86 L24 24.37 L23.1 25.38 L22.3 26.47 Z"/><path d="M21.87 26.64 L21.12 26.68 L20.13 26.64 L18.65 26.42 L17.22 25.98 L16.53 25.69 L15.65 25.22 L14.42 24.38 L13.32 23.36 L12.37 22.21 L11.83 21.36 L11.49 20.7 L11.1 19.78 L10.73 18.59 L10.51 17.36 L10.44 16.12 L11.76 5.12 L30.24 5.12 L31.56 16.12 L31.51 17.12 L31.37 18.1 L31.14 19.07 L30.81 20.02 M13.96 37.68 L19.64 37.68 M11.14 15.24 L30.86 15.24"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="base"><path class="b" d="M11.76 5.12 H30.24 L31.56 16.12 A10.56 10.56 0 0 1 10.44 16.12 Z"/><path class="i" d="M21 26.68 V37.68"/><path class="i" d="M13.96 37.68 H28.04"/><path class="ko i" d="M11.14 15.24 H30.86"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M11.76 5.12 H30.24 L31.56 16.12 A10.56 10.56 0 0 1 10.44 16.12 Z" fill="#C2255C" stroke="#C2255C"/><path d="M21 26.68 V37.68" fill="none" stroke="#C2255C"/><path d="M13.96 37.68 H28.04" fill="none" stroke="#C2255C"/><path d="M11.14 15.24 H30.86" fill="none" stroke="#fff"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#B98CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#B98CFF"/></g></g></g></svg>`,
  parts: {base: null, mark: null, hands: "mark"},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "clink", part: "base"}, {verb: "spin", part: "hands", pivot: [36.5, 36.5], style: "tick", step: 90, steps: 4, delay: 50}],
};
