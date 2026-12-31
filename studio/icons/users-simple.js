// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "users-simple",
  label: "Users simple",
  group: "Users",
  story: "Two people nod, one after the other",
  color: "#12B5CB",
  accent: "#FF8F6B",
  body: "creature",
  size: 0.9,
  simple: "users",
  line: `<path class="s" d="M4.5 40.5a13.5 13.5 0 0 1 27 0"/><g data-part="face1"><path class="s" d="M25.7 16 A7.7 7.7 0 0 1 18 23.7 A7.7 7.7 0 0 1 10.3 16 A7.7 7.7 0 0 1 18 8.3 A7.7 7.7 0 0 1 25.7 16 Z"/></g><path d="M37 28a13.5 13.5 0 0 1 6.5 12.5"/><g data-part="face2"><path d="M31.5 8.7a7.7 7.7 0 0 1 0 14.6"/></g>`,
  glyph: `<path class="b" d="M4.5 40.5a13.5 13.5 0 0 1 27 0 Z"/><g data-part="face1"><path class="b" d="M25.7 16 A7.7 7.7 0 0 1 18 23.7 A7.7 7.7 0 0 1 10.3 16 A7.7 7.7 0 0 1 18 8.3 A7.7 7.7 0 0 1 25.7 16 Z"/></g><path class="i" d="M37 28a13.5 13.5 0 0 1 6.5 12.5"/><g data-part="face2"><path class="i" d="M31.5 8.7a7.7 7.7 0 0 1 0 14.6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 40.5a13.5 13.5 0 0 1 27 0 Z" fill="#12B5CB" stroke="#12B5CB"/><g data-part="face1"><path d="M25.7 16 A7.7 7.7 0 0 1 18 23.7 A7.7 7.7 0 0 1 10.3 16 A7.7 7.7 0 0 1 18 8.3 A7.7 7.7 0 0 1 25.7 16 Z" fill="#12B5CB" stroke="#12B5CB"/></g><path d="M37 28a13.5 13.5 0 0 1 6.5 12.5" fill="none" stroke="#12B5CB"/><g data-part="face2"><path d="M31.5 8.7a7.7 7.7 0 0 1 0 14.6" fill="none" stroke="#12B5CB"/></g></g></svg>`,
  parts: {face1: null, face2: null},
  motion: [{verb: "ring", part: "face1", pivot: [18, 27], amp: 9, cycles: 1, tone: "none", sfx: "beep"}, {verb: "ring", part: "face2", pivot: [31, 27], amp: 8, cycles: 1, tone: "none", delay: 170, sfx: "none"}],
};
