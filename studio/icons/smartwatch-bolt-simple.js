// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "smartwatch-bolt-simple",
  label: "Smartwatch bolt simple",
  group: "Device actions",
  story: "Watch taps the wrist, bolt zaps",
  color: "#FF8A3D",
  accent: "#5B7CFF",
  body: "glass",
  size: 0.3,
  simple: "smartwatch-bolt",
  line: `<g data-part="base"><path class="s n" d="M25 35 L14.5 35 L13.54 34.92 L12.18 34.48 L11.35 34.01 L10.29 33.04 L9.74 32.25 L9.33 31.38 L9.02 29.98 L9.02 17.02 L9.33 15.62 L9.99 14.35 L10.61 13.61 L11.75 12.74 L12.62 12.33 L14.02 12.02 L26.98 12.02 L28.38 12.33 L29.25 12.74 L30.39 13.61 L31.26 14.75 L31.67 15.62 L31.98 17.02 L32 26 L31.74 26.57 L30.87 27.74 L26.77 32.65 L25.97 33.78 L25.77 34.19 L25.68 34.64 Z"/><path d="M25.25 35 L14.5 35 L13.76 34.95 L12.8 34.73 L12.34 34.56 L11.68 34.22 L11.07 33.8 L10.7 33.48 L10.05 32.73 L9.66 32.11 L9.27 31.2 L9.05 30.24 L9 29.5 L9.02 17.01 L9.14 16.28 L9.35 15.57 L9.66 14.89 L10.05 14.27 L10.36 13.88 L10.88 13.36 L11.27 13.05 L11.89 12.66 L12.8 12.27 L13.52 12.09 L14.01 12.02 L26.75 12.01 L27.48 12.09 L27.96 12.2 L28.66 12.44 L29.11 12.66 L29.73 13.05 L30.12 13.36 L30.8 14.07 L31.22 14.68 L31.46 15.11 L31.73 15.8 L31.86 16.28 L31.95 16.76 L32 17.5 L32 26"/><path d="M14 12 L15.5 5 L25.5 5 L27 12 M14 35 L15.5 42 L25.5 42 L25.91 40.07"/></g><g data-part="mark"><path class="liq" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M14.5 12 H26.5 A5.5 5.5 0 0 1 32 17.5 V29.5 A5.5 5.5 0 0 1 26.5 35 H14.5 A5.5 5.5 0 0 1 9 29.5 V17.5 A5.5 5.5 0 0 1 14.5 12 Z"/><path class="i" d="M14 12 L15.5 5 H25.5 L27 12"/><path class="i" d="M14 35 L15.5 42 H25.5 L27 35"/></g><path class="gap i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/><g data-part="mark"><path class="i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M14.5 12 H26.5 A5.5 5.5 0 0 1 32 17.5 V29.5 A5.5 5.5 0 0 1 26.5 35 H14.5 A5.5 5.5 0 0 1 9 29.5 V17.5 A5.5 5.5 0 0 1 14.5 12 Z" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M14 12 L15.5 5 H25.5 L27 12" fill="none" stroke="#FF8A3D"/><path d="M14 35 L15.5 42 H25.5 L27 35" fill="none" stroke="#FF8A3D"/></g><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.8, sfx: "beep", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "zap", delay: 150}],
};
