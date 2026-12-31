// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "music-note-simple",
  label: "Music note simple",
  group: "Celebration",
  story: "Notes bob to the beat and chime",
  color: "#12B8A6",
  simple: "music-note",
  line: `<g data-part="notes"><path class="s" d="M40 31.5 A5.5 5.5 0 0 1 34.5 37 A5.5 5.5 0 0 1 29 31.5 A5.5 5.5 0 0 1 34.5 26 A5.5 5.5 0 0 1 40 31.5 Z"/><path class="s" d="M18 36.5 A5.5 5.5 0 0 1 12.5 42 A5.5 5.5 0 0 1 7 36.5 A5.5 5.5 0 0 1 12.5 31 A5.5 5.5 0 0 1 18 36.5 Z"/><path d="M18 36.5V12l22-5v24.5"/></g>`,
  glyph: `<g data-part="notes"><path class="b" d="M40 31.5 A5.5 5.5 0 0 1 34.5 37 A5.5 5.5 0 0 1 29 31.5 A5.5 5.5 0 0 1 34.5 26 A5.5 5.5 0 0 1 40 31.5 Z"/><path class="b" d="M18 36.5 A5.5 5.5 0 0 1 12.5 42 A5.5 5.5 0 0 1 7 36.5 A5.5 5.5 0 0 1 12.5 31 A5.5 5.5 0 0 1 18 36.5 Z"/><path class="i" d="M18 36.5V12l22-5v24.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="notes"><path d="M40 31.5 A5.5 5.5 0 0 1 34.5 37 A5.5 5.5 0 0 1 29 31.5 A5.5 5.5 0 0 1 34.5 26 A5.5 5.5 0 0 1 40 31.5 Z" fill="#12B8A6" stroke="#12B8A6"/><path d="M18 36.5 A5.5 5.5 0 0 1 12.5 42 A5.5 5.5 0 0 1 7 36.5 A5.5 5.5 0 0 1 12.5 31 A5.5 5.5 0 0 1 18 36.5 Z" fill="#12B8A6" stroke="#12B8A6"/><path d="M18 36.5V12l22-5v24.5" fill="none" stroke="#12B8A6"/></g></g></svg>`,
  parts: {notes: null},
  motion: [{verb: "ring", part: "notes", pivot: [24, 24], amp: 9, cycles: 2, pitch: 784}],
};
