// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "music-note-off-simple",
  label: "Music note off simple",
  group: "Sound actions",
  story: "Note swings, line strikes it out",
  color: "#12B8A6",
  accent: "#FF5263",
  body: "ui",
  size: 0.3,
  simple: "music-note-off",
  line: `<g data-part="base"><path class="s" d="M18 36.5 A5.5 5.5 0 0 1 12.5 42 A5.5 5.5 0 0 1 7 36.5 A5.5 5.5 0 0 1 12.5 31 A5.5 5.5 0 0 1 18 36.5 Z"/><path d="M18 36.5 L18 27.25 M20.66 11.4 L40 7 L40 30.75"/><path d="M35.24 26.05 L36.2 26.27 L37.11 26.66 L37.93 27.2 L38.48 27.7 L39.09 28.47 L39.46 29.11 L39.73 29.8 L39.95 30.76"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M40 31.5 A5.5 5.5 0 0 1 34.5 37 A5.5 5.5 0 0 1 29 31.5 A5.5 5.5 0 0 1 34.5 26 A5.5 5.5 0 0 1 40 31.5 Z"/><path class="b" d="M18 36.5 A5.5 5.5 0 0 1 12.5 42 A5.5 5.5 0 0 1 7 36.5 A5.5 5.5 0 0 1 12.5 31 A5.5 5.5 0 0 1 18 36.5 Z"/><path class="i" d="M18 36.5V12l22-5v24.5"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M40 31.5 A5.5 5.5 0 0 1 34.5 37 A5.5 5.5 0 0 1 29 31.5 A5.5 5.5 0 0 1 34.5 26 A5.5 5.5 0 0 1 40 31.5 Z" fill="#12B8A6" stroke="#12B8A6"/><path d="M18 36.5 A5.5 5.5 0 0 1 12.5 42 A5.5 5.5 0 0 1 7 36.5 A5.5 5.5 0 0 1 12.5 31 A5.5 5.5 0 0 1 18 36.5 Z" fill="#12B8A6" stroke="#12B8A6"/><path d="M18 36.5V12l22-5v24.5" fill="none" stroke="#12B8A6"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 6], amp: 8, cycles: 1, tone: "none", sfx: "music", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
