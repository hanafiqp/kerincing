// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "music-note-clock-simple",
  label: "Music note clock simple",
  group: "Sound actions",
  story: "Note swings, hands tick",
  color: "#12B8A6",
  accent: "#B98CFF",
  body: "ui",
  size: 0.3,
  simple: "music-note-clock",
  line: `<g data-part="base"><path class="s" d="M15.72 32.4 A4.84 4.84 0 0 1 10.88 37.24 A4.84 4.84 0 0 1 6.04 32.4 A4.84 4.84 0 0 1 10.88 27.56 A4.84 4.84 0 0 1 15.72 32.4 Z"/><path d="M15.72 32.4 L15.72 10.84 L35.08 6.44 L35.08 19.57"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="base"><path class="b" d="M15.72 32.4 A4.84 4.84 0 0 1 10.88 37.24 A4.84 4.84 0 0 1 6.04 32.4 A4.84 4.84 0 0 1 10.88 27.56 A4.84 4.84 0 0 1 15.72 32.4 Z"/><path class="b" d="M35.08 28 A4.84 4.84 0 0 1 30.24 32.84 A4.84 4.84 0 0 1 25.4 28 A4.84 4.84 0 0 1 30.24 23.16 A4.84 4.84 0 0 1 35.08 28 Z"/><path class="i" d="M15.72 32.4 V10.84 l19.36 -4.4 v21.56"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M15.72 32.4 A4.84 4.84 0 0 1 10.88 37.24 A4.84 4.84 0 0 1 6.04 32.4 A4.84 4.84 0 0 1 10.88 27.56 A4.84 4.84 0 0 1 15.72 32.4 Z" fill="#12B8A6" stroke="#12B8A6"/><path d="M35.08 28 A4.84 4.84 0 0 1 30.24 32.84 A4.84 4.84 0 0 1 25.4 28 A4.84 4.84 0 0 1 30.24 23.16 A4.84 4.84 0 0 1 35.08 28 Z" fill="#12B8A6" stroke="#12B8A6"/><path d="M15.72 32.4 V10.84 l19.36 -4.4 v21.56" fill="none" stroke="#12B8A6"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#B98CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#B98CFF"/></g></g></g></svg>`,
  parts: {base: null, mark: null, hands: "mark"},
  motion: [{verb: "ring", pivot: [24, 6], amp: 8, cycles: 1, tone: "none", sfx: "music", part: "base"}, {verb: "spin", part: "hands", pivot: [36.5, 36.5], style: "tick", step: 90, steps: 4, delay: 50}],
};
