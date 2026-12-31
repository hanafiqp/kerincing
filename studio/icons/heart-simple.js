// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "heart-simple",
  label: "Heart simple",
  group: "Interface",
  story: "Heart pumps: ba-dum, ba-dum",
  color: "#FF4D6D",
  simple: "heart",
  line: `<g data-part="beat"><path class="s" d="M24 41 8.5 26a10 10 0 0 1 14.1-14.2L24 13.2l1.4-1.4A10 10 0 0 1 39.5 26Z"/></g>`,
  glyph: `<g data-part="beat"><path class="b" d="M24 41 8.5 26a10 10 0 0 1 14.1-14.2L24 13.2l1.4-1.4A10 10 0 0 1 39.5 26Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="beat"><path d="M24 41 8.5 26a10 10 0 0 1 14.1-14.2L24 13.2l1.4-1.4A10 10 0 0 1 39.5 26Z" fill="#FF4D6D" stroke="#FF4D6D"/></g></g></svg>`,
  parts: {beat: null},
  motion: [{verb: "pop", sfx: "heartbeat", part: "beat", scale: 1.16, beats: 2, gap: 120, tone: "beat"}],
};
