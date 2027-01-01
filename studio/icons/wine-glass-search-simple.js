// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "wine-glass-search-simple",
  label: "Wine glass search simple",
  group: "Kitchen & dining actions",
  story: "Glass clinks, lens looks round",
  color: "#C2255C",
  accent: "#46C8FF",
  body: "glass",
  size: 0.3,
  simple: "wine-glass-search",
  line: `<g data-part="base"><path class="s" d="M11.76 5.12 L30.24 5.12 L31.56 16.12 L31.49 17.36 L31.32 18.35 L31.07 19.31 L30.72 20.25 L30.29 21.15 L29.77 22 L29.18 22.8 L28.51 23.54 L27.78 24.22 L26.98 24.82 L26.14 25.35 L25.01 25.89 L24.07 26.22 L23.11 26.47 L22.12 26.62 L21.12 26.68 L20.13 26.64 L19.14 26.51 L18.17 26.29 L17.22 25.98 L16.31 25.58 L15.43 25.09 L14.61 24.53 L13.67 23.72 L12.98 22.99 L12.52 22.41 L11.96 21.58 L11.49 20.7 L11.19 20.02 L10.73 18.59 L10.55 17.61 L10.47 16.87 L10.44 16.12 L11.76 5.12 Z"/><path d="M21 26.68 L21 37.68 M13.96 37.68 L22.85 37.68 M11.14 15.24 L30.86 15.24"/></g><g data-part="mark"><path class="s ac" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="liq" d="M38.8 38.8 L43.5 43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M11.76 5.12 H30.24 L31.56 16.12 A10.56 10.56 0 0 1 10.44 16.12 Z"/><path class="i" d="M21 26.68 V37.68"/><path class="i" d="M13.96 37.68 H28.04"/><path class="ko i" d="M11.14 15.24 H30.86"/></g><path class="gap b" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="gap i" d="M38.8 38.8 L43.5 43.5"/><g data-part="mark"><path class="i" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="i" d="M38.8 38.8 L43.5 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M11.76 5.12 H30.24 L31.56 16.12 A10.56 10.56 0 0 1 10.44 16.12 Z" fill="#C2255C" stroke="#C2255C"/><path d="M21 26.68 V37.68" fill="none" stroke="#C2255C"/><path d="M13.96 37.68 H28.04" fill="none" stroke="#C2255C"/><path d="M11.14 15.24 H30.86" fill="none" stroke="#fff"/></g><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="none" stroke="#46C8FF"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#46C8FF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "clink", part: "base"}, {verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150}],
};
