// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "clipboard-paste-simple",
  label: "Paste simple",
  group: "Editing & text",
  story: "Slides out and back",
  color: "#F59E3B",
  accent: "#B9C4D2",
  simple: "clipboard-paste",
  line: `<path class="s" d="M17 9h-3a5 5 0 0 0-5 5v23a5 5 0 0 0 5 5h20a5 5 0 0 0 5-5V14a5 5 0 0 0-5-5h-3"/><g data-part="clip"><path class="s" d="M20 5 H28 A3 3 0 0 1 31 8 V10.5 A3 3 0 0 1 28 13.5 H20 A3 3 0 0 1 17 10.5 V8 A3 3 0 0 1 20 5 Z"/></g><g data-part="sheet"><path d="M17 24h14 M17 32h8"/></g>`,
  glyph: `<path class="b" d="M17 9h-3a5 5 0 0 0-5 5v23a5 5 0 0 0 5 5h20a5 5 0 0 0 5-5V14a5 5 0 0 0-5-5h-3"/><g data-part="clip"><path class="gap b" d="M20 5 H28 A3 3 0 0 1 31 8 V10.5 A3 3 0 0 1 28 13.5 H20 A3 3 0 0 1 17 10.5 V8 A3 3 0 0 1 20 5 Z"/><path class="b" d="M20 5 H28 A3 3 0 0 1 31 8 V10.5 A3 3 0 0 1 28 13.5 H20 A3 3 0 0 1 17 10.5 V8 A3 3 0 0 1 20 5 Z"/></g><g data-part="sheet"><path class="ko i" d="M17 24h14"/><path class="ko i" d="M17 32h8"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 9h-3a5 5 0 0 0-5 5v23a5 5 0 0 0 5 5h20a5 5 0 0 0 5-5V14a5 5 0 0 0-5-5h-3" fill="#F59E3B" stroke="#F59E3B"/><g data-part="clip"><path d="M20 5 H28 A3 3 0 0 1 31 8 V10.5 A3 3 0 0 1 28 13.5 H20 A3 3 0 0 1 17 10.5 V8 A3 3 0 0 1 20 5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M20 5 H28 A3 3 0 0 1 31 8 V10.5 A3 3 0 0 1 28 13.5 H20 A3 3 0 0 1 17 10.5 V8 A3 3 0 0 1 20 5 Z" fill="#F59E3B" stroke="#F59E3B"/></g><g data-part="sheet"><path d="M17 24h14" fill="none" stroke="#fff"/><path d="M17 32h8" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {clip: null, sheet: null},
  motion: [{verb: "slide", part: "clip", by: [0, -1.6], hold: 260, material: "switch"}, {verb: "slide", part: "sheet", by: [0, 4], hold: 160, material: "none", delay: 120, sfx: "rustle"}],
};
