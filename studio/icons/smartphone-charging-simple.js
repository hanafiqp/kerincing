// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "smartphone-charging-simple",
  label: "Smartphone charging simple",
  group: "Device actions",
  story: "Phone buzzes, bolt zaps",
  color: "#0EA5E9",
  accent: "#FFC83D",
  body: "glass",
  size: 0.5,
  simple: "smartphone-charging",
  line: `<g data-part="base"><path class="s n" d="M25.32 38.56 L15.72 38.56 L14.75 38.47 L13.81 38.2 L12.54 37.49 L11.51 36.46 L10.99 35.63 L10.53 34.25 L10.44 33.28 L10.46 9.03 L10.64 8.08 L10.99 7.17 L11.51 6.34 L12.16 5.62 L13.37 4.79 L14.28 4.44 L15.23 4.26 L26.28 4.24 L27.25 4.33 L28.63 4.79 L29.46 5.31 L30.49 6.34 L31.01 7.17 L31.47 8.55 L31.56 9.52 L31.56 26.35 L31.31 27.13 L26.16 33.48 L25.7 34.53 L25.34 35.64 L25.2 36.8 L25.23 37.39 L25.38 37.96 Z"/><path d="M25.3 38.56 L15.72 38.56 L15.23 38.54 L14.51 38.42 L13.81 38.2 L13.37 38.01 L12.94 37.77 L12.35 37.34 L11.82 36.84 L11.51 36.46 L11.11 35.85 L10.89 35.41 L10.64 34.72 L10.53 34.25 L10.44 33.28 L10.44 9.52 L10.49 8.79 L10.58 8.31 L10.71 7.84 L10.99 7.17 L11.36 6.54 L11.66 6.15 L12.16 5.62 L12.74 5.16 L13.37 4.79 L14.04 4.51 L14.51 4.38 L15.23 4.26 L26.77 4.26 L27.72 4.44 L28.41 4.69 L29.26 5.16 L29.84 5.62 L30.49 6.34 L31.01 7.17 L31.36 8.08 L31.54 9.03 L31.56 26.6"/><path d="M18.8 31.96 h4.4"/></g><g data-part="mark"><path class="liq" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M15.72 4.24 H26.28 A5.28 5.28 0 0 1 31.56 9.52 V33.28 A5.28 5.28 0 0 1 26.28 38.56 H15.72 A5.28 5.28 0 0 1 10.44 33.28 V9.52 A5.28 5.28 0 0 1 15.72 4.24 Z"/><path class="ko i" d="M18.8 31.96 h4.4"/></g><path class="gap i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/><g data-part="mark"><path class="i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M15.72 4.24 H26.28 A5.28 5.28 0 0 1 31.56 9.52 V33.28 A5.28 5.28 0 0 1 26.28 38.56 H15.72 A5.28 5.28 0 0 1 10.44 33.28 V9.52 A5.28 5.28 0 0 1 15.72 4.24 Z" fill="#0EA5E9" stroke="#0EA5E9"/><path d="M18.8 31.96 h4.4" fill="none" stroke="#fff"/></g><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 3, tone: "none", sfx: "vibrate", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "zap", delay: 150}],
};
