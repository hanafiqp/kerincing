// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "hash-circle-simple",
  label: "Hash circle simple",
  group: "Basic circles",
  story: "Button swells, hash wiggles",
  color: "#FF8F4A",
  body: "ui",
  size: 1,
  simple: "hash-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path d="M21.69 15.6 L19.59 32.4 M28.41 15.6 L26.31 32.4 M15.6 20.64 L32.4 20.64 M15.18 27.36 L31.98 27.36"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M21.69 15.6 L19.59 32.4"/><path class="ko i" d="M28.41 15.6 L26.31 32.4"/><path class="ko i" d="M15.6 20.64 L32.4 20.64"/><path class="ko i" d="M15.18 27.36 L31.98 27.36"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#FF8F4A" stroke="#FF8F4A"/><g data-part="mark"><path d="M21.69 15.6 L19.59 32.4" fill="none" stroke="#fff"/><path d="M28.41 15.6 L26.31 32.4" fill="none" stroke="#fff"/><path d="M15.6 20.64 L32.4 20.64" fill="none" stroke="#fff"/><path d="M15.18 27.36 L31.98 27.36" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "ring", pivot: [24, 24], amp: 9, cycles: 3, tone: "none", style: "rattle", sfx: "hash", delay: 150}],
};
