// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "speaker-simple",
  label: "Speaker simple",
  group: "Devices",
  story: "Woofer thumps, music rolls out",
  color: "#F5B000",
  simple: "speaker",
  line: `<g data-part="box"><path class="s" d="M14 4.5 H34 A5 5 0 0 1 39 9.5 V38.5 A5 5 0 0 1 34 43.5 H14 A5 5 0 0 1 9 38.5 V9.5 A5 5 0 0 1 14 4.5 Z"/><g data-part="cone"><path class="s lt" d="M31.5 29 A7.5 7.5 0 0 1 24 36.5 A7.5 7.5 0 0 1 16.5 29 A7.5 7.5 0 0 1 24 21.5 A7.5 7.5 0 0 1 31.5 29 Z"/></g><circle class="pt" cx="24" cy="13.5" r="2.8"/></g>`,
  glyph: `<g data-part="box"><path class="b" d="M14 4.5 H34 A5 5 0 0 1 39 9.5 V38.5 A5 5 0 0 1 34 43.5 H14 A5 5 0 0 1 9 38.5 V9.5 A5 5 0 0 1 14 4.5 Z"/><g data-part="cone"><path class="ko i" d="M31.5 29 A7.5 7.5 0 0 1 24 36.5 A7.5 7.5 0 0 1 16.5 29 A7.5 7.5 0 0 1 24 21.5 A7.5 7.5 0 0 1 31.5 29 Z"/></g><circle class="ko pt" cx="24" cy="13.5" r="2.8"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="box"><path d="M14 4.5 H34 A5 5 0 0 1 39 9.5 V38.5 A5 5 0 0 1 34 43.5 H14 A5 5 0 0 1 9 38.5 V9.5 A5 5 0 0 1 14 4.5 Z" fill="#F5B000" stroke="#F5B000"/><g data-part="cone"><path d="M31.5 29 A7.5 7.5 0 0 1 24 36.5 A7.5 7.5 0 0 1 16.5 29 A7.5 7.5 0 0 1 24 21.5 A7.5 7.5 0 0 1 31.5 29 Z" fill="none" stroke="#fff"/></g><circle cx="24" cy="13.5" r="2.8" fill="#fff"/></g></g></svg>`,
  parts: {box: null, cone: "box"},
  motion: [{verb: "ring", sfx: "music", part: "box", pivot: [24, 44], style: "rattle", amp: 2.5}, {verb: "pop", part: "cone", scale: 1.14, beats: 4, gap: 60, tone: "none"}],
};
