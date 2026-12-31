// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "ai-sparkles-simple",
  label: "AI sparkles simple",
  group: "AI & hardware",
  story: "Big sparkle twinkles, small ones follow",
  color: "#8B5CF6",
  accent: "#FFC93C",
  body: "ui",
  size: 0.8,
  simple: "ai-sparkles",
  line: `<g data-part="big"><path class="s" d="M20 11c1.6 9 4.6 12 13.5 13.5C24.6 26 21.6 29 20 38c-1.6-9-4.6-12-13.5-13.5C15.4 23 18.4 20 20 11Z"/></g><g data-part="top"><path d="M37 6v8 M33 10h8"/></g><g data-part="low"><path d="M38.5 34v6 M35.5 37h6"/></g>`,
  glyph: `<g data-part="big"><path class="b" d="M20 11c1.6 9 4.6 12 13.5 13.5C24.6 26 21.6 29 20 38c-1.6-9-4.6-12-13.5-13.5C15.4 23 18.4 20 20 11Z"/></g><g data-part="top"><path class="i" d="M37 6v8"/><path class="i" d="M33 10h8"/></g><g data-part="low"><path class="i" d="M38.5 34v6"/><path class="i" d="M35.5 37h6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="big"><path d="M20 11c1.6 9 4.6 12 13.5 13.5C24.6 26 21.6 29 20 38c-1.6-9-4.6-12-13.5-13.5C15.4 23 18.4 20 20 11Z" fill="#8B5CF6" stroke="#8B5CF6"/></g><g data-part="top"><path d="M37 6v8" fill="none" stroke="#8B5CF6"/><path d="M33 10h8" fill="none" stroke="#8B5CF6"/></g><g data-part="low"><path d="M38.5 34v6" fill="none" stroke="#8B5CF6"/><path d="M35.5 37h6" fill="none" stroke="#8B5CF6"/></g></g></svg>`,
  parts: {big: null, top: null, low: null},
  motion: [{verb: "pop", sfx: "sparkle", part: "big", scale: 1.15, tone: "none"}, {verb: "pop", part: "top", scale: 1.45, delay: 200, tone: "none"}, {verb: "pop", sfx: "sparkle", part: "low", scale: 1.5, delay: 380, tone: "none"}],
};
