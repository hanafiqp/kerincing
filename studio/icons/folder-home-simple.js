// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "folder-home-simple",
  label: "Folder home simple",
  group: "Folder types",
  story: "Slides out and back, then pops",
  color: "#FFB431",
  accent: "#5B7CFF",
  body: "paper",
  size: 1.2,
  simple: "folder-home",
  line: `<g data-part="front"><path class="s n" d="M22.5 38 L8.53 37.98 L7.61 37.78 L6.35 37.14 L5.66 36.51 L5.1 35.75 L4.72 34.89 L4.5 33.5 L4.5 11 L4.72 9.61 L5.1 8.75 L5.66 7.99 L6.75 7.1 L7.61 6.72 L8.53 6.52 L16.3 6.5 L17.22 6.6 L18.52 7.08 L19.6 7.94 L22.7 12 L36.5 12 L37.44 12.1 L38.75 12.6 L39.84 13.49 L40.4 14.25 L40.9 15.56 L41 16.5 L41 24 L39.02 22.93 L37.93 22.57 L36.79 22.5 L35.66 22.53 L34.54 22.74 L32.52 23.8 L31.69 24.63 L30.09 25.98 L27.95 28.04 L24.88 30.78 L24.07 31.59 L23.33 32.48 L22.75 33.49 L22.44 34.59 L22.23 35.72 L22.3 36.87 Z"/><path d="M22.5 38 L9 38 L8.27 37.94 L7.33 37.68 L6.47 37.22 L5.73 36.59 L5.28 36.03 L5.02 35.61 L4.66 34.7 L4.53 33.99 L4.5 33.5 L4.51 10.76 L4.66 9.8 L5.02 8.89 L5.57 8.09 L6.28 7.42 L6.68 7.14 L7.33 6.82 L8.03 6.61 L8.76 6.51 L16.3 6.5 L17.03 6.56 L17.51 6.67 L18.2 6.92 L18.84 7.29 L19.41 7.75 L19.9 8.3 L22.7 12 L36.5 12 L37.47 12.11 L38.39 12.42 L39.22 12.92 L39.93 13.59 L40.36 14.18 L40.58 14.61 L40.89 15.53 L41 16.5 L41 24"/></g><g data-part="mark"><path class="liq" d="M28.6 36 L36.5 28.8 L44.4 36"/><path class="liq" d="M31 35 V44.4 H42 V35"/></g>`,
  glyph: `<g data-part="front"><path class="b" d="M4.5 33.5V11A4.5 4.5 0 0 1 9 6.5h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.8A4.5 4.5 0 0 1 41 16.5V33.5a4.5 4.5 0 0 1-4.5 4.5h-27.5A4.5 4.5 0 0 1 4.5 33.5Z"/></g><path class="gap b" d="M36.5 28.8 L44.4 36 L42 44.4 H31 L28.6 36 Z"/><path class="gap i" d="M28.6 36 L36.5 28.8 L44.4 36"/><path class="gap i" d="M31 35 V44.4 H42 V35"/><g data-part="mark"><path class="i" d="M28.6 36 L36.5 28.8 L44.4 36"/><path class="i" d="M31 35 V44.4 H42 V35"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="front"><path d="M4.5 33.5V11A4.5 4.5 0 0 1 9 6.5h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.8A4.5 4.5 0 0 1 41 16.5V33.5a4.5 4.5 0 0 1-4.5 4.5h-27.5A4.5 4.5 0 0 1 4.5 33.5Z" fill="#FFB431" stroke="#FFB431"/></g><path d="M36.5 28.8 L44.4 36 L42 44.4 H31 L28.6 36 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M28.6 36 L36.5 28.8 L44.4 36" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M31 35 V44.4 H42 V35" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M28.6 36 L36.5 28.8 L44.4 36" fill="none" stroke="#5B7CFF"/><path d="M31 35 V44.4 H42 V35" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {front: null, mark: null},
  motion: [{verb: "slide", part: "front", by: [0, -2], hold: 60, material: "paper"}, {part: "mark", verb: "pop", scale: 1.3, sfx: "knock", origin: "50% 100%", delay: 150}],
};
