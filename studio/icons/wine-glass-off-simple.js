// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "wine-glass-off-simple",
  label: "Wine glass off simple",
  group: "Everyday actions",
  story: "Glass rings, line strikes it out",
  color: "#C2255C",
  accent: "#FFC83D",
  body: "glass",
  size: 0.3,
  simple: "wine-glass-off",
  line: `<g data-part="base"><path class="s" d="M14.75 5.5 L34.5 5.5 L36 18 L35.99 18.5 L35.91 19.49 L35.79 20.23 L35.63 20.96 L35.34 21.92 L34.98 22.85 L34.65 23.53 L33.88 24.81"/><path d="M20.2 29.38 L18.81 28.82 L17.71 28.22 L16.49 27.36 L15.38 26.35 L14.41 25.21 L13.71 24.18 L13.13 23.08 L12.58 21.68 M24 33.25 L24 42.5 M16 42.5 L32 42.5 M26.24 17 L35.2 17"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M13.5 5.5 H34.5 L36 18 A12 12 0 0 1 12 18 Z"/><path class="i" d="M24 30 V42.5"/><path class="i" d="M16 42.5 H32"/><path class="ko i" d="M12.8 17 H35.2"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M13.5 5.5 H34.5 L36 18 A12 12 0 0 1 12 18 Z" fill="#C2255C" stroke="#C2255C"/><path d="M24 30 V42.5" fill="none" stroke="#C2255C"/><path d="M16 42.5 H32" fill="none" stroke="#C2255C"/><path d="M12.8 17 H35.2" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 7, cycles: 1, tone: "none", sfx: "clink", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
