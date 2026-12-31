// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "home-off-simple",
  label: "Home off simple",
  group: "Home actions",
  story: "Door knocks, line strikes it out",
  color: "#FF8A3D",
  accent: "#FF5263",
  body: "wood",
  size: 2.4,
  simple: "home-off",
  line: `<g data-part="base"><path class="s" d="M11 20.25 L11.01 37.24 L11.16 38.2 L11.42 38.89 L11.78 39.53 L12.23 40.09 L12.97 40.72 L13.61 41.08 L14.53 41.39 L15.26 41.49 L32.25 41.5"/><path d="M6 22.5 L9.94 19.11 M19.88 10.55 L24 7 L42 22.5 M37 27.75 L37 18.5"/><path d="M19.5 41.5 L19.5 31 L19.55 30.51 L19.69 30.04 L20.07 29.41 M28.5 37.75 L28.5 41.5"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M11 18.5V37a4.5 4.5 0 0 0 4.5 4.5h17A4.5 4.5 0 0 0 37 37V18.5"/><path class="i" d="M6 22.5 24 7l18 15.5"/><path class="ko i" d="M19.5 41.5V31a2.5 2.5 0 0 1 2.5-2.5h4a2.5 2.5 0 0 1 2.5 2.5v10.5"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M11 18.5V37a4.5 4.5 0 0 0 4.5 4.5h17A4.5 4.5 0 0 0 37 37V18.5" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M6 22.5 24 7l18 15.5" fill="none" stroke="#FF8A3D"/><path d="M19.5 41.5V31a2.5 2.5 0 0 1 2.5-2.5h4a2.5 2.5 0 0 1 2.5 2.5v10.5" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 3, cycles: 1, tone: "none", sfx: "chop", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
