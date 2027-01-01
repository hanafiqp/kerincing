// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "safe-box-off-simple",
  label: "Safe box off simple",
  group: "Money states",
  story: "Dial clicks, line strikes it out",
  color: "#E0453F",
  accent: "#FFC83D",
  body: "metal",
  size: 3,
  simple: "safe-box-off",
  line: `<g data-part="base"><path class="s" d="M14.75 5.5 L38.25 5.51 L39.21 5.65 L40.14 5.98 L40.78 6.34 L41.54 6.96 L42.16 7.72 L42.62 8.59 L42.9 9.52 L42.99 10.25 L42.99 33.75"/><path class="s" d="M29.25 38.5 L9.75 38.49 L9.02 38.4 L8.09 38.12 L7.22 37.66 L6.46 37.04 L5.84 36.28 L5.48 35.64 L5.15 34.71 L5.01 33.75 L5 14.25"/><path d="M13 38.5 L13 43"/><path d="M26.6 17.5 L27.21 17.91 L27.59 18.24 L28.09 18.79 L28.5 19.4"/><path d="M27.7 18.3 L31.4 14.6 M18.36 27.64 L16.6 29.4"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10 5.5 H38 A5 5 0 0 1 43 10.5 V33.5 A5 5 0 0 1 38 38.5 H10 A5 5 0 0 1 5 33.5 V10.5 A5 5 0 0 1 10 5.5 Z"/><path class="i" d="M13 38.5 V43"/><path class="i" d="M35 38.5 V43"/><path class="ko i" d="M29.2 22 A5.2 5.2 0 0 1 24 27.2 A5.2 5.2 0 0 1 18.8 22 A5.2 5.2 0 0 1 24 16.8 A5.2 5.2 0 0 1 29.2 22 Z"/><path class="ko i" d="M20.3 18.3 L16.6 14.6"/><path class="ko i" d="M27.7 18.3 L31.4 14.6"/><path class="ko i" d="M20.3 25.7 L16.6 29.4"/><path class="ko i" d="M27.7 25.7 L31.4 29.4"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10 5.5 H38 A5 5 0 0 1 43 10.5 V33.5 A5 5 0 0 1 38 38.5 H10 A5 5 0 0 1 5 33.5 V10.5 A5 5 0 0 1 10 5.5 Z" fill="#E0453F" stroke="#E0453F"/><path d="M13 38.5 V43" fill="none" stroke="#E0453F"/><path d="M35 38.5 V43" fill="none" stroke="#E0453F"/><path d="M29.2 22 A5.2 5.2 0 0 1 24 27.2 A5.2 5.2 0 0 1 18.8 22 A5.2 5.2 0 0 1 24 16.8 A5.2 5.2 0 0 1 29.2 22 Z" fill="none" stroke="#fff"/><path d="M20.3 18.3 L16.6 14.6" fill="none" stroke="#fff"/><path d="M27.7 18.3 L31.4 14.6" fill="none" stroke="#fff"/><path d="M20.3 25.7 L16.6 29.4" fill="none" stroke="#fff"/><path d="M27.7 25.7 L31.4 29.4" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "latch", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
