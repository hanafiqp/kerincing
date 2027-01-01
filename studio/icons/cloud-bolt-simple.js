// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cloud-bolt-simple",
  label: "Cloud bolt simple",
  group: "Cloud actions",
  story: "Cloud drifts, bolt zaps",
  color: "#4DA6F2",
  body: "cloth",
  size: 1.6,
  simple: "cloud-bolt",
  line: `<g data-part="cloud"><path class="s n" d="M25 35 L12.5 35 L11.52 34.9 L10.55 34.69 L9.62 34.38 L8.72 33.96 L7.88 33.44 L7.1 32.83 L6.4 32.13 L5.78 31.36 L5.26 30.53 L4.83 29.64 L4.5 28.71 L4.28 27.74 L4.18 26.76 L4.18 25.77 L4.3 24.79 L4.52 23.83 L4.86 22.9 L5.3 22.01 L5.83 21.18 L6.46 20.42 L7.17 19.73 L7.95 19.13 L8.8 18.62 L9.69 18.21 L10.63 17.9 L11.6 17.7 L11.99 16.26 L12.8 14.46 L13.92 12.82 L15.32 11.42 L16.52 10.54 L17.83 9.84 L19.23 9.31 L20.68 8.98 L22.16 8.85 L23.64 8.92 L25.11 9.19 L26.52 9.65 L28.28 10.56 L29.48 11.44 L30.21 12.12 L31.18 13.24 L31.74 14.06 L32.23 14.93 L32.8 16.3 L33.77 16.47 L34.72 16.74 L35.64 17.1 L36.92 17.82 L37.71 18.42 L38.77 19.45 L39.65 20.63 L40.13 21.49 L38.04 21.68 L37.03 21.91 L35.14 22.77 L34.32 23.48 L32.98 25.13 L32.36 25.76 L31.86 26.52 L30.83 27.65 L30.42 28.29 L29.5 29.31 L26.94 32.5 L26.1 33.7 L25.73 34.36 Z"/><path d="M25.25 35 L12.5 35 L11.51 34.9 L10.77 34.75 L9.82 34.46 L8.91 34.06 L8.05 33.55 L7.25 32.95 L6.53 32.27 L5.89 31.5 L5.34 30.67 L4.89 29.78 L4.54 28.84 L4.31 27.87 L4.18 26.88 L4.17 25.89 L4.28 24.89 L4.5 23.92 L4.83 22.98 L5.26 22.08 L5.79 21.24 L6.42 20.46 L7.13 19.76 L7.92 19.15 L8.77 18.63 L9.68 18.21 L10.62 17.9 L11.6 17.7 L11.77 16.98 L12.07 16.03 L12.35 15.34 L12.8 14.46 L13.33 13.61 L13.77 13.02 L14.42 12.27 L14.95 11.74 L16.11 10.82 L17.39 10.05 L18.75 9.47 L20.19 9.07 L21.66 8.87 L22.66 8.85 L23.4 8.9 L24.87 9.13 L26.29 9.56 L27.42 10.07 L28.49 10.7 L29.48 11.44 L30.21 12.12 L31.03 13.05 L31.74 14.06 L32.33 15.15 L32.8 16.3 L34.02 16.53 L35.2 16.91 L36.11 17.33 L37.16 17.99 L38.12 18.78 L38.97 19.69 L39.56 20.49 L40.17 21.57"/></g><g data-part="mark"><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  glyph: `<g data-part="cloud"><path class="b" d="M12.5 35 A8.7 8.7 0 0 1 11.6 17.7 A11 11 0 0 1 32.8 16.3 A9.4 9.4 0 0 1 32.5 35 Z"/></g><path class="gap i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/><g data-part="mark"><path class="i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cloud"><path d="M12.5 35 A8.7 8.7 0 0 1 11.6 17.7 A11 11 0 0 1 32.8 16.3 A9.4 9.4 0 0 1 32.5 35 Z" fill="#4DA6F2" stroke="#4DA6F2"/></g><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#4DA6F2"/></g></g></svg>`,
  parts: {cloud: null, mark: null},
  motion: [{verb: "slide", part: "cloud", by: [2.4, 0], hold: 40, material: "whoosh"}, {verb: "pop", part: "mark", scale: 1.25, sfx: "zap", delay: 150}],
};
