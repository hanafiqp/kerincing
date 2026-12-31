// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tv-simple",
  label: "TV simple",
  group: "Room",
  story: "Swings",
  color: "#F2B632",
  simple: "tv",
  line: `<path class="s" d="M9.5 13.5 H38.5 A5 5 0 0 1 43.5 18.5 V37 A5 5 0 0 1 38.5 42 H9.5 A5 5 0 0 1 4.5 37 V18.5 A5 5 0 0 1 9.5 13.5 Z"/><g data-part="antenna"><path d="M16 5.5 L24 13.5 L32 5.5"/></g>`,
  glyph: `<path class="b" d="M9.5 13.5 H38.5 A5 5 0 0 1 43.5 18.5 V37 A5 5 0 0 1 38.5 42 H9.5 A5 5 0 0 1 4.5 37 V18.5 A5 5 0 0 1 9.5 13.5 Z"/><g data-part="antenna"><path class="i" d="M16 5.5 L24 13.5 L32 5.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 13.5 H38.5 A5 5 0 0 1 43.5 18.5 V37 A5 5 0 0 1 38.5 42 H9.5 A5 5 0 0 1 4.5 37 V18.5 A5 5 0 0 1 9.5 13.5 Z" fill="#F2B632" stroke="#F2B632"/><g data-part="antenna"><path d="M16 5.5 L24 13.5 L32 5.5" fill="none" stroke="#F2B632"/></g></g></svg>`,
  parts: {antenna: null},
  motion: [{verb: "ring", part: "antenna", pivot: [24, 13.5], amp: 9, cycles: 2, tone: "none", sfx: "boot"}],
};
