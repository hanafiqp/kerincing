// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bus-off-simple",
  label: "Bus off simple",
  group: "Travel actions",
  story: "Bus stops, line strikes it out",
  color: "#8B5CF6",
  accent: "#FF5263",
  body: "metal",
  size: 3.4,
  simple: "bus-off",
  line: `<g data-part="base"><path class="s" d="M16.25 7 L34 7 L34.75 7.04 L35.97 7.28 L37.13 7.74 L38.19 8.4 L38.95 9.05 L39.75 10.01 L40.37 11.09 L40.78 12.27 L40.98 13.5 L41 30 L40.96 30.75 L40.78 31.73"/><path class="s" d="M27.75 37 L14 37 L13.25 36.96 L12.03 36.72 L11.09 36.37 L10.01 35.75 L9.05 34.95 L8.25 33.99 L7.63 32.91 L7.28 31.97 L7.04 30.75 L7 30 L7 16.25"/><circle class="pt" cx="15" cy="30.3" r="2.4"/><path d="M7 23.5 L14.25 23.5 M32.75 23.5 L41 23.5"/><path d="M14 38 L14 42"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M14 7 H34 A7 7 0 0 1 41 14 V30 A7 7 0 0 1 34 37 H14 A7 7 0 0 1 7 30 V14 A7 7 0 0 1 14 7 Z"/><path class="i" d="M14 38v4"/><path class="i" d="M34 38v4"/><circle class="ko pt" cx="15" cy="30.3" r="2.4"/><circle class="ko pt" cx="33" cy="30.3" r="2.4"/><path class="ko i" d="M7 23.5h34"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M14 7 H34 A7 7 0 0 1 41 14 V30 A7 7 0 0 1 34 37 H14 A7 7 0 0 1 7 30 V14 A7 7 0 0 1 14 7 Z" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M14 38v4" fill="none" stroke="#8B5CF6"/><path d="M34 38v4" fill="none" stroke="#8B5CF6"/><circle cx="15" cy="30.3" r="2.4" fill="#fff"/><circle cx="33" cy="30.3" r="2.4" fill="#fff"/><path d="M7 23.5h34" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -1.6], hold: 50, sfx: "horn", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
