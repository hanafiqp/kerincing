// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "vinyl-record-simple",
  label: "Vinyl record simple",
  group: "Music",
  story: "The record spins and plays a tune",
  color: "#8C5CF0",
  accent: "#FF8A3D",
  simple: "vinyl-record",
  line: `<g data-part="disc"><path class="s" d="M43.5 24 A19.5 19.5 0 0 1 24 43.5 A19.5 19.5 0 0 1 4.5 24 A19.5 19.5 0 0 1 24 4.5 A19.5 19.5 0 0 1 43.5 24 Z"/><path class="s lt" d="M29 24 A5 5 0 0 1 24 29 A5 5 0 0 1 19 24 A5 5 0 0 1 24 19 A5 5 0 0 1 29 24 Z"/><path d="M24 12.5 A11.5 11.5 0 0 1 35.5 24"/></g>`,
  glyph: `<g data-part="disc"><path class="b" d="M43.5 24 A19.5 19.5 0 0 1 24 43.5 A19.5 19.5 0 0 1 4.5 24 A19.5 19.5 0 0 1 24 4.5 A19.5 19.5 0 0 1 43.5 24 Z"/><path class="ko i" d="M29 24 A5 5 0 0 1 24 29 A5 5 0 0 1 19 24 A5 5 0 0 1 24 19 A5 5 0 0 1 29 24 Z"/><path class="ko i" d="M24 12.5 A11.5 11.5 0 0 1 35.5 24"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="disc"><path d="M43.5 24 A19.5 19.5 0 0 1 24 43.5 A19.5 19.5 0 0 1 4.5 24 A19.5 19.5 0 0 1 24 4.5 A19.5 19.5 0 0 1 43.5 24 Z" fill="#8C5CF0" stroke="#8C5CF0"/><path d="M29 24 A5 5 0 0 1 24 29 A5 5 0 0 1 19 24 A5 5 0 0 1 24 19 A5 5 0 0 1 29 24 Z" fill="none" stroke="#fff"/><path d="M24 12.5 A11.5 11.5 0 0 1 35.5 24" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {disc: null},
  motion: [{verb: "spin", part: "disc", pivot: [24, 24], turns: 1, duration: 900, sfx: "music"}],
};
