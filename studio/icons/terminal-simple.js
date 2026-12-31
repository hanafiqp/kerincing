// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "terminal-simple",
  label: "Terminal simple",
  group: "Code & git",
  story: "Prompt nudges, the cursor blinks",
  color: "#12B886",
  body: "ui",
  size: 1.4,
  simple: "terminal",
  line: `<path class="s" d="M9.5 7 H38.5 A5 5 0 0 1 43.5 12 V36 A5 5 0 0 1 38.5 41 H9.5 A5 5 0 0 1 4.5 36 V12 A5 5 0 0 1 9.5 7 Z"/><g data-part="prompt"><path d="M13 17.5 L19.5 24 L13 30.5"/></g><g data-part="cursor"><path d="M26 31 H34.5"/></g>`,
  glyph: `<path class="b" d="M9.5 7 H38.5 A5 5 0 0 1 43.5 12 V36 A5 5 0 0 1 38.5 41 H9.5 A5 5 0 0 1 4.5 36 V12 A5 5 0 0 1 9.5 7 Z"/><g data-part="prompt"><path class="ko i" d="M13 17.5 L19.5 24 L13 30.5"/></g><g data-part="cursor"><path class="ko i" d="M26 31 H34.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 7 H38.5 A5 5 0 0 1 43.5 12 V36 A5 5 0 0 1 38.5 41 H9.5 A5 5 0 0 1 4.5 36 V12 A5 5 0 0 1 9.5 7 Z" fill="#12B886" stroke="#12B886"/><g data-part="prompt"><path d="M13 17.5 L19.5 24 L13 30.5" fill="none" stroke="#fff"/></g><g data-part="cursor"><path d="M26 31 H34.5" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {prompt: null, cursor: null},
  motion: [{verb: "slide", part: "prompt", by: [2.5, 0], hold: 60, material: "none", sfx: "typing"}, {verb: "light", glow: "cursor", blink: 3, hold: 200, tone: "none", delay: 200}],
};
