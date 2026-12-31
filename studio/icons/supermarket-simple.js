// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "supermarket-simple",
  label: "Supermarket simple",
  group: "Buildings",
  story: "Doors slide apart",
  color: "#2FC274",
  accent: "#FFBE2E",
  body: "stone",
  size: 5,
  simple: "supermarket",
  line: `<g data-part="body"><path class="s" d="M8.5 18 V43 H39.5 V18"/><path class="s lt" d="M16 26.5 H32 L30 35 H18 Z"/></g><g data-part="top"><path class="s" d="M9 5 H39 L43.5 18 H4.5 Z"/></g>`,
  glyph: `<g data-part="body"><path class="b" d="M8.5 18 V43 H39.5 V18"/><path class="ko i" d="M16 26.5 H32 L30 35 H18 Z"/></g><g data-part="top"><path class="gap b" d="M9 5 H39 L43.5 18 H4.5 Z"/><path class="b" d="M9 5 H39 L43.5 18 H4.5 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="body"><path d="M8.5 18 V43 H39.5 V18" fill="#2FC274" stroke="#2FC274"/><path d="M16 26.5 H32 L30 35 H18 Z" fill="none" stroke="#fff"/></g><g data-part="top"><path d="M9 5 H39 L43.5 18 H4.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M9 5 H39 L43.5 18 H4.5 Z" fill="#2FC274" stroke="#2FC274"/></g></g></svg>`,
  parts: {body: null, top: null},
  motion: [{verb: "press", part: "top", depth: 2, sfx: "beep"}],
};
