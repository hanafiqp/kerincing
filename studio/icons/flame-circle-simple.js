// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "flame-circle-simple",
  label: "Flame circle simple",
  group: "Things on a circle",
  story: "Button swells, flame flickers",
  color: "#FF8F4A",
  body: "ui",
  size: 1,
  simple: "flame-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="s ac" d="M24.74 14.89 C25.49 18.79 30.7 21.02 30.7 26.23 A6.7 6.7 0 0 1 17.3 26.23 C17.3 23.26 18.98 21.4 20.28 19.72 C21.02 21.58 21.77 22.33 22.7 22.51 C22.33 19.91 22.88 16.93 24.74 14.89 Z"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M24.74 14.89 C25.49 18.79 30.7 21.02 30.7 26.23 A6.7 6.7 0 0 1 17.3 26.23 C17.3 23.26 18.98 21.4 20.28 19.72 C21.02 21.58 21.77 22.33 22.7 22.51 C22.33 19.91 22.88 16.93 24.74 14.89 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#FF8F4A" stroke="#FF8F4A"/><g data-part="mark"><path d="M24.74 14.89 C25.49 18.79 30.7 21.02 30.7 26.23 A6.7 6.7 0 0 1 17.3 26.23 C17.3 23.26 18.98 21.4 20.28 19.72 C21.02 21.58 21.77 22.33 22.7 22.51 C22.33 19.91 22.88 16.93 24.74 14.89 Z" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "pop", scale: 1.2, sfx: "fire", beats: 2, gap: 150, delay: 150}],
};
