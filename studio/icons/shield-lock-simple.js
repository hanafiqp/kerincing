// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shield-lock-simple",
  label: "Shield lock simple",
  group: "Access",
  story: "Shield takes a hit, lock snaps",
  color: "#6C8CFF",
  body: "metal",
  size: 1.5,
  simple: "shield-lock",
  line: `<g data-part="shield"><path class="s" d="M24 4.8 L39.5 10.5 V22.5 C39.5 32.5 33 39.8 24 43.2 C15 39.8 8.5 32.5 8.5 22.5 V10.5 Z"/><g data-part="mark"><path class="s ac" d="M18.5 24 H29.5 V30 H18.5 Z"/><g data-part="shackle"><path d="M19.5 24 V19 A4.5 4.5 0 0 1 28.5 19 V24"/></g></g></g>`,
  glyph: `<g data-part="shield"><path class="b" d="M24 4.8 L39.5 10.5 V22.5 C39.5 32.5 33 39.8 24 43.2 C15 39.8 8.5 32.5 8.5 22.5 V10.5 Z"/><g data-part="mark"><g data-part="shackle"><path class="ko i" d="M19.5 24 V19 A4.5 4.5 0 0 1 28.5 19 V24"/></g><path class="ko b" d="M18.5 24 H29.5 V30 H18.5 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="shield"><path d="M24 4.8 L39.5 10.5 V22.5 C39.5 32.5 33 39.8 24 43.2 C15 39.8 8.5 32.5 8.5 22.5 V10.5 Z" fill="#6C8CFF" stroke="#6C8CFF"/><g data-part="mark"><g data-part="shackle"><path d="M19.5 24 V19 A4.5 4.5 0 0 1 28.5 19 V24" fill="none" stroke="#fff"/></g><path d="M18.5 24 H29.5 V30 H18.5 Z" fill="#fff" stroke="#fff"/></g></g></g></svg>`,
  parts: {shield: null, mark: "shield", shackle: "mark"},
  motion: [{verb: "press", part: "shield", depth: 2, sfx: "clink"}, {verb: "slide", part: "shackle", by: [0, -2.4], hold: 320, sfx: "latch", delay: 150}],
};
