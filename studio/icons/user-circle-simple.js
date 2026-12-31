// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "user-circle-simple",
  label: "User circle simple",
  group: "Users",
  story: "Face looks round in its frame",
  color: "#12B5CB",
  body: "ui",
  size: 1,
  simple: "user-circle",
  line: `<g data-part="frame"><path class="s" d="M42 24 A18 18 0 0 1 24 42 A18 18 0 0 1 6 24 A18 18 0 0 1 24 6 A18 18 0 0 1 42 24 Z"/><g data-part="face"><path class="s lt" d="M30 19 A6 6 0 0 1 24 25 A6 6 0 0 1 18 19 A6 6 0 0 1 24 13 A6 6 0 0 1 30 19 Z"/></g><path d="M12.5 37.8c2-4.8 6.2-7.3 11.5-7.3s9.5 2.5 11.5 7.3"/></g>`,
  glyph: `<g data-part="frame"><path class="b" d="M42 24 A18 18 0 0 1 24 42 A18 18 0 0 1 6 24 A18 18 0 0 1 24 6 A18 18 0 0 1 42 24 Z"/><g data-part="face"><path class="ko i" d="M30 19 A6 6 0 0 1 24 25 A6 6 0 0 1 18 19 A6 6 0 0 1 24 13 A6 6 0 0 1 30 19 Z"/></g><path class="ko i" d="M12.5 37.8c2-4.8 6.2-7.3 11.5-7.3s9.5 2.5 11.5 7.3"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="frame"><path d="M42 24 A18 18 0 0 1 24 42 A18 18 0 0 1 6 24 A18 18 0 0 1 24 6 A18 18 0 0 1 42 24 Z" fill="#12B5CB" stroke="#12B5CB"/><g data-part="face"><path d="M30 19 A6 6 0 0 1 24 25 A6 6 0 0 1 18 19 A6 6 0 0 1 24 13 A6 6 0 0 1 30 19 Z" fill="none" stroke="#fff"/></g><path d="M12.5 37.8c2-4.8 6.2-7.3 11.5-7.3s9.5 2.5 11.5 7.3" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {frame: null, face: "frame"},
  motion: [{verb: "pop", part: "frame", scale: 1.05, tone: "none", sfx: "none"}, {verb: "ring", part: "face", pivot: [24, 30], amp: 13, cycles: 2, tone: "none", sfx: "query"}],
};
