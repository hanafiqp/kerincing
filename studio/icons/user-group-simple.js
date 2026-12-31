// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "user-group-simple",
  label: "User group simple",
  group: "Users",
  story: "Three people nod in turn",
  color: "#12B5CB",
  accent: "#FFB431",
  body: "creature",
  size: 1.2,
  simple: "user-group",
  line: `<g data-part="front"><path class="s" d="M12.5 41 C12.5 33.5 17 28.5 24 28.5 S35.5 33.5 35.5 41"/></g><g data-part="face1"><path class="s" d="M31 14 A7 7 0 0 1 24 21 A7 7 0 0 1 17 14 A7 7 0 0 1 24 7 A7 7 0 0 1 31 14 Z"/></g><g data-part="face2"><path class="s" d="M12.7 20 A4.2 4.2 0 0 1 8.5 24.2 A4.2 4.2 0 0 1 4.3 20 A4.2 4.2 0 0 1 8.5 15.8 A4.2 4.2 0 0 1 12.7 20 Z"/></g><g data-part="face3"><path class="s" d="M43.7 20 A4.2 4.2 0 0 1 39.5 24.2 A4.2 4.2 0 0 1 35.3 20 A4.2 4.2 0 0 1 39.5 15.8 A4.2 4.2 0 0 1 43.7 20 Z"/></g><g data-part="left"><path d="M3.5 37.5 C3.5 33.8 5 31 8 29.8"/></g><g data-part="right"><path d="M44.5 37.5 C44.5 33.8 43 31 40 29.8"/></g>`,
  glyph: `<g data-part="front"><path class="b" d="M12.5 41 C12.5 33.5 17 28.5 24 28.5 S35.5 33.5 35.5 41 Z"/></g><g data-part="face1"><path class="b" d="M31 14 A7 7 0 0 1 24 21 A7 7 0 0 1 17 14 A7 7 0 0 1 24 7 A7 7 0 0 1 31 14 Z"/></g><g data-part="face2"><path class="b" d="M12.7 20 A4.2 4.2 0 0 1 8.5 24.2 A4.2 4.2 0 0 1 4.3 20 A4.2 4.2 0 0 1 8.5 15.8 A4.2 4.2 0 0 1 12.7 20 Z"/></g><g data-part="face3"><path class="b" d="M43.7 20 A4.2 4.2 0 0 1 39.5 24.2 A4.2 4.2 0 0 1 35.3 20 A4.2 4.2 0 0 1 39.5 15.8 A4.2 4.2 0 0 1 43.7 20 Z"/></g><g data-part="left"><path class="i" d="M3.5 37.5 C3.5 33.8 5 31 8 29.8"/></g><g data-part="right"><path class="i" d="M44.5 37.5 C44.5 33.8 43 31 40 29.8"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="front"><path d="M12.5 41 C12.5 33.5 17 28.5 24 28.5 S35.5 33.5 35.5 41 Z" fill="#12B5CB" stroke="#12B5CB"/></g><g data-part="face1"><path d="M31 14 A7 7 0 0 1 24 21 A7 7 0 0 1 17 14 A7 7 0 0 1 24 7 A7 7 0 0 1 31 14 Z" fill="#12B5CB" stroke="#12B5CB"/></g><g data-part="face2"><path d="M12.7 20 A4.2 4.2 0 0 1 8.5 24.2 A4.2 4.2 0 0 1 4.3 20 A4.2 4.2 0 0 1 8.5 15.8 A4.2 4.2 0 0 1 12.7 20 Z" fill="#12B5CB" stroke="#12B5CB"/></g><g data-part="face3"><path d="M43.7 20 A4.2 4.2 0 0 1 39.5 24.2 A4.2 4.2 0 0 1 35.3 20 A4.2 4.2 0 0 1 39.5 15.8 A4.2 4.2 0 0 1 43.7 20 Z" fill="#12B5CB" stroke="#12B5CB"/></g><g data-part="left"><path d="M3.5 37.5 C3.5 33.8 5 31 8 29.8" fill="none" stroke="#12B5CB"/></g><g data-part="right"><path d="M44.5 37.5 C44.5 33.8 43 31 40 29.8" fill="none" stroke="#12B5CB"/></g></g></svg>`,
  parts: {front: null, face1: null, face2: null, face3: null, left: null, right: null},
  motion: [{verb: "ring", part: "face2", pivot: [11.4, 28], amp: 10, cycles: 1, tone: "none", sfx: "beep"}, {verb: "ring", part: "face1", pivot: [24, 29], amp: 10, cycles: 1, tone: "none", delay: 130, sfx: "beep"}, {verb: "ring", part: "face3", pivot: [36.6, 28], amp: 10, cycles: 1, tone: "none", delay: 260, sfx: "beep"}],
};
