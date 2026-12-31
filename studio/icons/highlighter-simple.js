// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "highlighter-simple",
  label: "Highlighter simple",
  group: "Editing & text",
  story: "Highlighter squeaks a bright band",
  color: "#A3E635",
  accent: "#FDE047",
  simple: "highlighter",
  line: `<g data-part="pen"><path class="s" d="M14.51 18.26 L28.3 4.47 C29.72 3.05 31.13 3.05 32.55 4.47 L41.03 12.95 C42.45 14.37 42.45 15.78 41.03 17.2 L27.24 30.99 L18.62 33.67 L11.83 26.88 Z"/><path class="s" d="M11.83 26.88 L18.62 33.67 L11.9 40.39 L8.65 30.07 Z"/></g><g data-part="band"><path d="M25 42.5 H42.5"/></g>`,
  glyph: `<g data-part="pen"><path class="b" d="M14.51 18.26 L28.3 4.47 C29.72 3.05 31.13 3.05 32.55 4.47 L41.03 12.95 C42.45 14.37 42.45 15.78 41.03 17.2 L27.24 30.99 L18.62 33.67 L11.83 26.88 Z"/><path class="gap b" d="M11.83 26.88 L18.62 33.67 L11.9 40.39 L8.65 30.07 Z"/><path class="b" d="M11.83 26.88 L18.62 33.67 L11.9 40.39 L8.65 30.07 Z"/></g><g data-part="band"><path class="i" d="M25 42.5 H42.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="pen"><path d="M14.51 18.26 L28.3 4.47 C29.72 3.05 31.13 3.05 32.55 4.47 L41.03 12.95 C42.45 14.37 42.45 15.78 41.03 17.2 L27.24 30.99 L18.62 33.67 L11.83 26.88 Z" fill="#A3E635" stroke="#A3E635"/><path d="M11.83 26.88 L18.62 33.67 L11.9 40.39 L8.65 30.07 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M11.83 26.88 L18.62 33.67 L11.9 40.39 L8.65 30.07 Z" fill="#A3E635" stroke="#A3E635"/></g><g data-part="band"><path d="M25 42.5 H42.5" fill="none" stroke="#A3E635"/></g></g></svg>`,
  parts: {pen: null, band: null},
  motion: [{verb: "slide", part: "pen", by: [3, 0], hold: 380, material: "none", sfx: "squeak"}, {verb: "light", glow: "band", delay: 80, hold: 500, tone: "none"}],
};
