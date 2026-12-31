// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "settings-gear-simple",
  label: "Settings simple",
  group: "Interface",
  story: "Gear whirs a full turn, clicks still",
  color: "#8B6CFF",
  simple: "settings-gear",
  line: `<g data-part="gear"><path class="s" d="M20.45 9.22 L21.34 4.18 L26.66 4.18 L27.55 9.22 L31.94 11.04 L36.13 8.1 L39.9 11.87 L36.96 16.06 L38.78 20.45 L43.82 21.34 L43.82 26.66 L38.78 27.55 L36.96 31.94 L39.9 36.13 L36.13 39.9 L31.94 36.96 L27.55 38.78 L26.66 43.82 L21.34 43.82 L20.45 38.78 L16.06 36.96 L11.87 39.9 L8.1 36.13 L11.04 31.94 L9.22 27.55 L4.18 26.66 L4.18 21.34 L9.22 20.45 L11.04 16.06 L8.1 11.87 L11.87 8.1 L16.06 11.04 Z"/><path class="s lt" d="M30 24 A6 6 0 0 1 24 30 A6 6 0 0 1 18 24 A6 6 0 0 1 24 18 A6 6 0 0 1 30 24 Z"/></g>`,
  glyph: `<g data-part="gear"><path class="b" d="M20.45 9.22 L21.34 4.18 L26.66 4.18 L27.55 9.22 L31.94 11.04 L36.13 8.1 L39.9 11.87 L36.96 16.06 L38.78 20.45 L43.82 21.34 L43.82 26.66 L38.78 27.55 L36.96 31.94 L39.9 36.13 L36.13 39.9 L31.94 36.96 L27.55 38.78 L26.66 43.82 L21.34 43.82 L20.45 38.78 L16.06 36.96 L11.87 39.9 L8.1 36.13 L11.04 31.94 L9.22 27.55 L4.18 26.66 L4.18 21.34 L9.22 20.45 L11.04 16.06 L8.1 11.87 L11.87 8.1 L16.06 11.04 Z"/><path class="ko n" d="M30 24 A6 6 0 0 1 24 30 A6 6 0 0 1 18 24 A6 6 0 0 1 24 18 A6 6 0 0 1 30 24 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="gear"><path d="M20.45 9.22 L21.34 4.18 L26.66 4.18 L27.55 9.22 L31.94 11.04 L36.13 8.1 L39.9 11.87 L36.96 16.06 L38.78 20.45 L43.82 21.34 L43.82 26.66 L38.78 27.55 L36.96 31.94 L39.9 36.13 L36.13 39.9 L31.94 36.96 L27.55 38.78 L26.66 43.82 L21.34 43.82 L20.45 38.78 L16.06 36.96 L11.87 39.9 L8.1 36.13 L11.04 31.94 L9.22 27.55 L4.18 26.66 L4.18 21.34 L9.22 20.45 L11.04 16.06 L8.1 11.87 L11.87 8.1 L16.06 11.04 Z" fill="#8B6CFF" stroke="#8B6CFF"/><path d="M30 24 A6 6 0 0 1 24 30 A6 6 0 0 1 18 24 A6 6 0 0 1 24 18 A6 6 0 0 1 30 24 Z" fill="#fff"/></g></g></svg>`,
  parts: {gear: null},
  motion: [{verb: "spin", part: "gear", pivot: [24, 24], turns: 1, duration: 1100, sound: "whirr", sfx: "cog"}],
};
