// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "elevator-off-simple",
  label: "Elevator button off simple",
  group: "Room & key actions",
  story: "Lift arrives, line strikes it out",
  color: "#F2A81D",
  accent: "#FF5263",
  body: "metal",
  size: 3,
  simple: "elevator-off",
  line: `<g data-part="base"><path class="s" d="M14.25 5 L37.25 5.01 L38.21 5.15 L39.14 5.48 L39.78 5.84 L40.54 6.46 L41.16 7.22 L41.62 8.09 L41.9 9.02 L41.99 9.75 L42 32.75"/><path class="s" d="M33.75 43 L10.75 42.99 L10.02 42.9 L9.09 42.62 L8.22 42.16 L7.46 41.54 L6.84 40.78 L6.48 40.14 L6.15 39.21 L6.01 38.25 L6 15.25"/><path d="M17 32 L17 26.25"/><path d="M31 16 L31 21.75"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M11 5 H37 A5 5 0 0 1 42 10 V38 A5 5 0 0 1 37 43 H11 A5 5 0 0 1 6 38 V10 A5 5 0 0 1 11 5 Z"/><path class="ko i" d="M17 32 V16"/><path class="ko i" d="M12.5 20.5 L17 16 L21.5 20.5"/><path class="ko i" d="M31 16 V32"/><path class="ko i" d="M26.5 27.5 L31 32 L35.5 27.5"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M11 5 H37 A5 5 0 0 1 42 10 V38 A5 5 0 0 1 37 43 H11 A5 5 0 0 1 6 38 V10 A5 5 0 0 1 11 5 Z" fill="#F2A81D" stroke="#F2A81D"/><path d="M17 32 V16" fill="none" stroke="#fff"/><path d="M12.5 20.5 L17 16 L21.5 20.5" fill="none" stroke="#fff"/><path d="M31 16 V32" fill="none" stroke="#fff"/><path d="M26.5 27.5 L31 32 L35.5 27.5" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "ping", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
