// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "phone-circle-simple",
  label: "Phone circle simple",
  group: "Basic circles",
  story: "Button swells, phone rings",
  color: "#2FC274",
  body: "ui",
  size: 1,
  simple: "phone-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="s ac" d="M18.23 15.24 H20.11 A1.81 1.81 0 0 1 21.84 16.55 L22.63 19.48 A1.81 1.81 0 0 1 22.11 21.29 L20.66 22.55 A11.74 11.74 0 0 0 25.45 27.34 L26.71 25.89 A1.81 1.81 0 0 1 28.52 25.37 L31.45 26.16 A1.81 1.81 0 0 1 32.76 27.89 V29.77 A2.98 2.98 0 0 1 29.61 32.76 C21.75 32.21 15.79 26.25 15.24 18.39 A2.98 2.98 0 0 1 18.23 15.24 Z"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M18.23 15.24 H20.11 A1.81 1.81 0 0 1 21.84 16.55 L22.63 19.48 A1.81 1.81 0 0 1 22.11 21.29 L20.66 22.55 A11.74 11.74 0 0 0 25.45 27.34 L26.71 25.89 A1.81 1.81 0 0 1 28.52 25.37 L31.45 26.16 A1.81 1.81 0 0 1 32.76 27.89 V29.77 A2.98 2.98 0 0 1 29.61 32.76 C21.75 32.21 15.79 26.25 15.24 18.39 A2.98 2.98 0 0 1 18.23 15.24 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#2FC274" stroke="#2FC274"/><g data-part="mark"><path d="M18.23 15.24 H20.11 A1.81 1.81 0 0 1 21.84 16.55 L22.63 19.48 A1.81 1.81 0 0 1 22.11 21.29 L20.66 22.55 A11.74 11.74 0 0 0 25.45 27.34 L26.71 25.89 A1.81 1.81 0 0 1 28.52 25.37 L31.45 26.16 A1.81 1.81 0 0 1 32.76 27.89 V29.77 A2.98 2.98 0 0 1 29.61 32.76 C21.75 32.21 15.79 26.25 15.24 18.39 A2.98 2.98 0 0 1 18.23 15.24 Z" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "ring", pivot: [24, 24], amp: 14, cycles: 3, tone: "none", style: "rattle", sfx: "phone-ring", delay: 150}],
};
