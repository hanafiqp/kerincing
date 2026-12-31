// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "elevator-simple",
  label: "Elevator button simple",
  group: "Room",
  story: "Pressed in, lights up, dings",
  color: "#F2A81D",
  simple: "elevator",
  line: `<path class="s" d="M11 5 H37 A5 5 0 0 1 42 10 V38 A5 5 0 0 1 37 43 H11 A5 5 0 0 1 6 38 V10 A5 5 0 0 1 11 5 Z"/><g data-part="up"><path d="M17 32 V16 M12.5 20.5 L17 16 L21.5 20.5"/></g><path d="M31 16 V32 M26.5 27.5 L31 32 L35.5 27.5"/>`,
  glyph: `<path class="b" d="M11 5 H37 A5 5 0 0 1 42 10 V38 A5 5 0 0 1 37 43 H11 A5 5 0 0 1 6 38 V10 A5 5 0 0 1 11 5 Z"/><g data-part="up"><path class="ko i" d="M17 32 V16"/><path class="ko i" d="M12.5 20.5 L17 16 L21.5 20.5"/></g><path class="ko i" d="M31 16 V32"/><path class="ko i" d="M26.5 27.5 L31 32 L35.5 27.5"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 H37 A5 5 0 0 1 42 10 V38 A5 5 0 0 1 37 43 H11 A5 5 0 0 1 6 38 V10 A5 5 0 0 1 11 5 Z" fill="#F2A81D" stroke="#F2A81D"/><g data-part="up"><path d="M17 32 V16" fill="none" stroke="#fff"/><path d="M12.5 20.5 L17 16 L21.5 20.5" fill="none" stroke="#fff"/></g><path d="M31 16 V32" fill="none" stroke="#fff"/><path d="M26.5 27.5 L31 32 L35.5 27.5" fill="none" stroke="#fff"/></g></svg>`,
  parts: {up: null},
  motion: [{verb: "press", part: "up", depth: 1.5, ding: 1318}],
};
