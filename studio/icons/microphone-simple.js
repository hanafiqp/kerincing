// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "microphone-simple",
  label: "Microphone simple",
  group: "Celebration",
  story: "Tap! The mic goes live",
  color: "#6E7BFF",
  simple: "microphone",
  line: `<g data-part="mic"><path class="s" d="M24 5 H24 A7 7 0 0 1 31 12 V22 A7 7 0 0 1 24 29 H24 A7 7 0 0 1 17 22 V12 A7 7 0 0 1 24 5 Z"/><path d="M9 22 A15 15 0 0 0 39 22 M24 37 V43"/></g>`,
  glyph: `<g data-part="mic"><path class="b" d="M24 5 H24 A7 7 0 0 1 31 12 V22 A7 7 0 0 1 24 29 H24 A7 7 0 0 1 17 22 V12 A7 7 0 0 1 24 5 Z"/><path class="i" d="M9 22 A15 15 0 0 0 39 22"/><path class="i" d="M24 37 V43"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="mic"><path d="M24 5 H24 A7 7 0 0 1 31 12 V22 A7 7 0 0 1 24 29 H24 A7 7 0 0 1 17 22 V12 A7 7 0 0 1 24 5 Z" fill="#6E7BFF" stroke="#6E7BFF"/><path d="M9 22 A15 15 0 0 0 39 22" fill="none" stroke="#6E7BFF"/><path d="M24 37 V43" fill="none" stroke="#6E7BFF"/></g></g></svg>`,
  parts: {mic: null},
  motion: [{verb: "press", part: "mic", depth: 1.6}],
};
