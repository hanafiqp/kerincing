// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "music-circle-simple",
  label: "Music circle simple",
  group: "Basic circles",
  story: "Button swells, note dances",
  color: "#FF5C93",
  body: "ui",
  size: 1,
  simple: "music-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="s ac" d="M14.76 30.16 A3.64 3.64 0 1 0 22.04 30.16 A3.64 3.64 0 1 0 14.76 30.16 Z"/><path class="s ac" d="M25.96 28.2 A3.64 3.64 0 1 0 33.24 28.2 A3.64 3.64 0 1 0 25.96 28.2 Z"/><path d="M21.48 30.16 V18.4 L32.68 16.44 V28.2"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M21.48 30.16 V18.4 L32.68 16.44 V28.2"/><path class="ko i" d="M14.76 30.16 A3.64 3.64 0 1 0 22.04 30.16 A3.64 3.64 0 1 0 14.76 30.16 Z"/><path class="ko i" d="M25.96 28.2 A3.64 3.64 0 1 0 33.24 28.2 A3.64 3.64 0 1 0 25.96 28.2 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#FF5C93" stroke="#FF5C93"/><g data-part="mark"><path d="M21.48 30.16 V18.4 L32.68 16.44 V28.2" fill="none" stroke="#fff"/><path d="M14.76 30.16 A3.64 3.64 0 1 0 22.04 30.16 A3.64 3.64 0 1 0 14.76 30.16 Z" fill="none" stroke="#fff"/><path d="M25.96 28.2 A3.64 3.64 0 1 0 33.24 28.2 A3.64 3.64 0 1 0 25.96 28.2 Z" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {verb: "ring", part: "mark", pivot: [24, 32.4], amp: 14, cycles: 3, tone: "none", sfx: "music", delay: 150}],
};
