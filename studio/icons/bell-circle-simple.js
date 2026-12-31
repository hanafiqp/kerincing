// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bell-circle-simple",
  label: "Bell circle simple",
  group: "Basic circles",
  story: "Button swells, bell rings",
  color: "#FFAE1F",
  body: "ui",
  size: 1,
  simple: "bell-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="s ac" d="M18.1 26.79 V21.96 A5.9 5.9 0 0 1 29.9 21.96 V26.79 L31.81 29.04 A1.07 1.07 0 0 1 31.01 30.8 H16.99 A1.07 1.07 0 0 1 16.19 29.04 Z"/><path class="s ac" d="M21.54 32.67 H26.46 A2.46 2.46 0 0 1 21.54 32.67 Z"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M18.1 26.79 V21.96 A5.9 5.9 0 0 1 29.9 21.96 V26.79 L31.81 29.04 A1.07 1.07 0 0 1 31.01 30.8 H16.99 A1.07 1.07 0 0 1 16.19 29.04 Z"/><path class="ko i" d="M21.54 32.67 H26.46 A2.46 2.46 0 0 1 21.54 32.67 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#FFAE1F" stroke="#FFAE1F"/><g data-part="mark"><path d="M18.1 26.79 V21.96 A5.9 5.9 0 0 1 29.9 21.96 V26.79 L31.81 29.04 A1.07 1.07 0 0 1 31.01 30.8 H16.99 A1.07 1.07 0 0 1 16.19 29.04 Z" fill="none" stroke="#fff"/><path d="M21.54 32.67 H26.46 A2.46 2.46 0 0 1 21.54 32.67 Z" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "ring", pivot: [24, 24], amp: 18, cycles: 3, tone: "none", sfx: "bike-bell", delay: 150}],
};
