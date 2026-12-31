// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "key-circle-simple",
  label: "Key circle simple",
  group: "Basic circles",
  story: "Button swells, key turns",
  color: "#FF8F4A",
  body: "ui",
  size: 1,
  simple: "key-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="s ac" d="M24 28.2 L23.79 29.5 L23.2 30.67 L22.27 31.6 L21.1 32.19 L19.8 32.4 L18.5 32.19 L17.33 31.6 L16.4 30.67 L15.81 29.5 L15.6 28.2 L15.81 26.9 L16.4 25.73 L17.33 24.8 L18.5 24.21 L19.8 24 L21.1 24.21 L22.27 24.8 L23.2 25.73 L23.79 26.9 L24 28.2"/><path d="M22.95 25.05 L31.98 16.02 M28.62 19.38 L32.19 22.95"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M24 28.2 L23.79 29.5 L23.2 30.67 L22.27 31.6 L21.1 32.19 L19.8 32.4 L18.5 32.19 L17.33 31.6 L16.4 30.67 L15.81 29.5 L15.6 28.2 L15.81 26.9 L16.4 25.73 L17.33 24.8 L18.5 24.21 L19.8 24 L21.1 24.21 L22.27 24.8 L23.2 25.73 L23.79 26.9 L24 28.2"/><path class="ko i" d="M22.95 25.05 L31.98 16.02"/><path class="ko i" d="M28.62 19.38 L32.19 22.95"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#FF8F4A" stroke="#FF8F4A"/><g data-part="mark"><path d="M24 28.2 L23.79 29.5 L23.2 30.67 L22.27 31.6 L21.1 32.19 L19.8 32.4 L18.5 32.19 L17.33 31.6 L16.4 30.67 L15.81 29.5 L15.6 28.2 L15.81 26.9 L16.4 25.73 L17.33 24.8 L18.5 24.21 L19.8 24 L21.1 24.21 L22.27 24.8 L23.2 25.73 L23.79 26.9 L24 28.2" fill="none" stroke="#fff"/><path d="M22.95 25.05 L31.98 16.02" fill="none" stroke="#fff"/><path d="M28.62 19.38 L32.19 22.95" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "ring", pivot: [24, 24], amp: 24, cycles: 1, tone: "none", sfx: "turn", delay: 150}],
};
