// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "megaphone-off-simple",
  label: "Megaphone off simple",
  group: "Basic tools",
  story: "Horn squawks, line strikes it out",
  color: "#FF5A5F",
  accent: "#FFC83D",
  body: "plastic",
  size: 0.9,
  simple: "megaphone-off",
  line: `<g data-part="base"><path d="M22.74 13.46 L34 7.5 L34 24.75 M22.08 31.19 L17 28.5 L10 28.5 L9.01 28.42 L8.05 28.17 L7.14 27.78 L6.51 27.38 L5.76 26.74 L5.27 26.19 L4.85 25.57 L4.51 24.91 L4.25 24.21 L4.08 23.49 L4.01 22.75 L4.02 22 L4.13 21.27 L4.33 20.55 L4.61 19.86 L4.98 19.22 L5.42 18.62 L5.94 18.09 L6.51 17.62 L7.14 17.22 L7.82 16.91"/><path d="M11 28.5 L13.8 41.5 H22.5 L20 30"/><path d="M41 17 C43.8 20.5 43.8 24.5 41 28"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10 16.5 H17 L34 7.5 V37.5 L17 28.5 H10 A6 6 0 0 1 10 16.5 Z"/><path class="i" d="M11 28.5 L13.8 41.5 H22.5 L20 30"/><path class="i" d="M41 17 C43.8 20.5 43.8 24.5 41 28"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10 16.5 H17 L34 7.5 V37.5 L17 28.5 H10 A6 6 0 0 1 10 16.5 Z" fill="#FF5A5F" stroke="#FF5A5F"/><path d="M11 28.5 L13.8 41.5 H22.5 L20 30" fill="none" stroke="#FF5A5F"/><path d="M41 17 C43.8 20.5 43.8 24.5 41 28" fill="none" stroke="#FF5A5F"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [14, 32], amp: 6, cycles: 1, tone: "none", sfx: "touch", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
