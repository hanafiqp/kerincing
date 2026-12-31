// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "wifi-circle-simple",
  label: "Wifi circle simple",
  group: "Basic circles",
  story: "Button swells, waves pulse",
  color: "#3F9BFF",
  body: "ui",
  size: 1,
  simple: "wifi-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path d="M14.01 21.73 L15.36 20.42 L16.88 19.32 L18.53 18.44 L20.3 17.8 L22.13 17.41 L24 17.28 L25.87 17.41 L27.7 17.8 L29.47 18.44 L31.12 19.32 L32.64 20.42 L33.99 21.73 M18.53 26.13 L19.41 25.25 L20.43 24.54 L21.56 24.01 L22.76 23.69 L24 23.58 L25.24 23.69 L26.44 24.01 L27.57 24.54 L28.59 25.25 L29.47 26.13"/><circle class="pt" cx="24" cy="30.3" r="2.4"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M14.01 21.73 L15.36 20.42 L16.88 19.32 L18.53 18.44 L20.3 17.8 L22.13 17.41 L24 17.28 L25.87 17.41 L27.7 17.8 L29.47 18.44 L31.12 19.32 L32.64 20.42 L33.99 21.73"/><path class="ko i" d="M18.53 26.13 L19.41 25.25 L20.43 24.54 L21.56 24.01 L22.76 23.69 L24 23.58 L25.24 23.69 L26.44 24.01 L27.57 24.54 L28.59 25.25 L29.47 26.13"/><circle class="ko pt" cx="24" cy="30.3" r="2.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#3F9BFF" stroke="#3F9BFF"/><g data-part="mark"><path d="M14.01 21.73 L15.36 20.42 L16.88 19.32 L18.53 18.44 L20.3 17.8 L22.13 17.41 L24 17.28 L25.87 17.41 L27.7 17.8 L29.47 18.44 L31.12 19.32 L32.64 20.42 L33.99 21.73" fill="none" stroke="#fff"/><path d="M18.53 26.13 L19.41 25.25 L20.43 24.54 L21.56 24.01 L22.76 23.69 L24 23.58 L25.24 23.69 L26.44 24.01 L27.57 24.54 L28.59 25.25 L29.47 26.13" fill="none" stroke="#fff"/><circle cx="24" cy="30.3" r="2.4" fill="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "pop", scale: 1.2, origin: "50% 90%", beats: 2, gap: 170, sfx: "signal", delay: 150}],
};
