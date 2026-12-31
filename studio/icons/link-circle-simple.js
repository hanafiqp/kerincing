// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "link-circle-simple",
  label: "Link circle simple",
  group: "Basic circles",
  story: "Button swells, links pull tight",
  color: "#2FC274",
  body: "ui",
  size: 1,
  simple: "link-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path d="M22.52 19.84 L24.59 17.76 L25.28 17.17 L26.53 16.58 L27.91 16.46 L29.25 16.82 L30.39 17.61 L31.18 18.75 L31.54 20.09 L31.42 21.47 L30.83 22.72 L30.24 23.41 L28.16 25.48 M25.48 28.16 L23.41 30.24 L22.72 30.83 L21.47 31.42 L20.09 31.54 L18.75 31.18 L17.61 30.39 L16.82 29.25 L16.46 27.91 L16.58 26.53 L17.17 25.28 L17.76 24.59 L19.84 22.52 M21.62 26.38 L26.38 21.62"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M22.52 19.84 L24.59 17.76 L25.28 17.17 L26.53 16.58 L27.91 16.46 L29.25 16.82 L30.39 17.61 L31.18 18.75 L31.54 20.09 L31.42 21.47 L30.83 22.72 L30.24 23.41 L28.16 25.48"/><path class="ko i" d="M25.48 28.16 L23.41 30.24 L22.72 30.83 L21.47 31.42 L20.09 31.54 L18.75 31.18 L17.61 30.39 L16.82 29.25 L16.46 27.91 L16.58 26.53 L17.17 25.28 L17.76 24.59 L19.84 22.52"/><path class="ko i" d="M21.62 26.38 L26.38 21.62"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#2FC274" stroke="#2FC274"/><g data-part="mark"><path d="M22.52 19.84 L24.59 17.76 L25.28 17.17 L26.53 16.58 L27.91 16.46 L29.25 16.82 L30.39 17.61 L31.18 18.75 L31.54 20.09 L31.42 21.47 L30.83 22.72 L30.24 23.41 L28.16 25.48" fill="none" stroke="#fff"/><path d="M25.48 28.16 L23.41 30.24 L22.72 30.83 L21.47 31.42 L20.09 31.54 L18.75 31.18 L17.61 30.39 L16.82 29.25 L16.46 27.91 L16.58 26.53 L17.17 25.28 L17.76 24.59 L19.84 22.52" fill="none" stroke="#fff"/><path d="M21.62 26.38 L26.38 21.62" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "pop", scale: 1.2, beats: 2, gap: 130, sfx: "clink", delay: 150}],
};
