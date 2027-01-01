// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "folder-off-simple",
  label: "Folder off simple",
  group: "Folders",
  story: "Slides out and back, then pops",
  color: "#FFB431",
  accent: "#FF5263",
  body: "paper",
  size: 1.2,
  simple: "folder-off",
  line: `<path class="s" d="M18.29 9.03 L19.01 9.17 L19.7 9.42 L20.34 9.79 L20.91 10.25 L21.4 10.8 L24.2 14.5 L37.99 14.53 L38.7 14.66 L39.61 15.02 L40.22 15.42 L40.77 15.91 L41.22 16.47 L41.58 17.11 L41.89 18.03 L41.99 18.76 L42 32.75"/><path class="s" d="M31.25 40.5 L10.26 40.49 L9.53 40.39 L8.61 40.08 L7.97 39.72 L7.23 39.09 L6.78 38.53 L6.42 37.89 L6.11 36.97 L6.01 36.24 L6 15.25"/><g data-part="front"><path d="M6 24 L14.75 24 M33.25 24 L42 24"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<path class="b" d="M6 36V13.5A4.5 4.5 0 0 1 10.5 9h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.3A4.5 4.5 0 0 1 42 19v17a4.5 4.5 0 0 1-4.5 4.5h-27A4.5 4.5 0 0 1 6 36Z"/><g data-part="front"><path class="ko i" d="M6 24h36"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 36V13.5A4.5 4.5 0 0 1 10.5 9h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.3A4.5 4.5 0 0 1 42 19v17a4.5 4.5 0 0 1-4.5 4.5h-27A4.5 4.5 0 0 1 6 36Z" fill="#FFB431" stroke="#FFB431"/><g data-part="front"><path d="M6 24h36" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {front: null, mark: null},
  motion: [{verb: "slide", part: "front", by: [0, -2], hold: 60, material: "paper"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
