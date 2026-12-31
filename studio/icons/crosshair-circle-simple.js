// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "crosshair-circle-simple",
  label: "Crosshair circle simple",
  group: "Signs on a circle",
  story: "Button swells, sight locks on",
  color: "#16B8C4",
  body: "ui",
  size: 1,
  simple: "crosshair-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="s ac" d="M29.02 24 L28.88 25.2 L28.45 26.33 L27.76 27.33 L26.85 28.13 L25.78 28.7 L24.61 28.99 L23.39 28.99 L22.22 28.7 L21.15 28.13 L20.24 27.33 L19.55 26.33 L19.12 25.2 L18.98 24 L19.12 22.8 L19.55 21.67 L20.24 20.67 L21.15 19.87 L22.22 19.3 L23.39 19.01 L24.61 19.01 L25.78 19.3 L26.85 19.87 L27.76 20.67 L28.45 21.67 L28.88 22.8 L29.02 24"/><path d="M24 15.44 L24 18.61 M32.56 24 L29.39 24 M24 32.56 L24 29.39 M15.44 24 L18.61 24"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M29.02 24 L28.88 25.2 L28.45 26.33 L27.76 27.33 L26.85 28.13 L25.78 28.7 L24.61 28.99 L23.39 28.99 L22.22 28.7 L21.15 28.13 L20.24 27.33 L19.55 26.33 L19.12 25.2 L18.98 24 L19.12 22.8 L19.55 21.67 L20.24 20.67 L21.15 19.87 L22.22 19.3 L23.39 19.01 L24.61 19.01 L25.78 19.3 L26.85 19.87 L27.76 20.67 L28.45 21.67 L28.88 22.8 L29.02 24"/><path class="ko i" d="M24 15.44 L24 18.61"/><path class="ko i" d="M32.56 24 L29.39 24"/><path class="ko i" d="M24 32.56 L24 29.39"/><path class="ko i" d="M15.44 24 L18.61 24"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#16B8C4" stroke="#16B8C4"/><g data-part="mark"><path d="M29.02 24 L28.88 25.2 L28.45 26.33 L27.76 27.33 L26.85 28.13 L25.78 28.7 L24.61 28.99 L23.39 28.99 L22.22 28.7 L21.15 28.13 L20.24 27.33 L19.55 26.33 L19.12 25.2 L18.98 24 L19.12 22.8 L19.55 21.67 L20.24 20.67 L21.15 19.87 L22.22 19.3 L23.39 19.01 L24.61 19.01 L25.78 19.3 L26.85 19.87 L27.76 20.67 L28.45 21.67 L28.88 22.8 L29.02 24" fill="none" stroke="#fff"/><path d="M24 15.44 L24 18.61" fill="none" stroke="#fff"/><path d="M32.56 24 L29.39 24" fill="none" stroke="#fff"/><path d="M24 32.56 L24 29.39" fill="none" stroke="#fff"/><path d="M15.44 24 L18.61 24" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "pop", scale: 0.86, sfx: "latch", delay: 150}],
};
