// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "guidebook-simple",
  label: "Guidebook simple",
  group: "Trips",
  story: "Opens at the right page",
  color: "#16B8C4",
  accent: "#DCE4F5",
  body: "paper",
  size: 0.6,
  simple: "guidebook",
  line: `<g data-part="cover"><path class="s" d="M40 35.5 V4.5 H13 A5 5 0 0 0 8 9.5 V39.5"/><path class="s lt" d="M24.5 27.5 C20.3 23.2 18.3 20.4 18.3 17.4 A6.2 6.2 0 0 1 30.7 17.4 C30.7 20.4 28.7 23.2 24.5 27.5 Z"/></g><g data-part="pages"><path d="M40 35.5 H12 A4 4 0 0 0 12 43.5 H40"/></g>`,
  glyph: `<g data-part="cover"><path class="b" d="M40 35.5 V4.5 H13 A5 5 0 0 0 8 9.5 V39.5"/><path class="ko i" d="M24.5 27.5 C20.3 23.2 18.3 20.4 18.3 17.4 A6.2 6.2 0 0 1 30.7 17.4 C30.7 20.4 28.7 23.2 24.5 27.5 Z"/></g><g data-part="pages"><path class="i" d="M8 39.5 L8.03 39.98 L8.26 40.92 L8.46 41.36 L9.01 42.15 L9.35 42.49 L10.14 43.04 L11.04 43.38 L11.52 43.47 L40 43.5"/><path class="ko i" d="M39.5 35.5 L11.52 35.53 L11.04 35.62 L10.14 35.96 L9.35 36.51 L9.01 36.85 L8.71 37.23 L8.26 38.08 L8.03 39.02 L8 39.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cover"><path d="M40 35.5 V4.5 H13 A5 5 0 0 0 8 9.5 V39.5" fill="#16B8C4" stroke="#16B8C4"/><path d="M24.5 27.5 C20.3 23.2 18.3 20.4 18.3 17.4 A6.2 6.2 0 0 1 30.7 17.4 C30.7 20.4 28.7 23.2 24.5 27.5 Z" fill="none" stroke="#fff"/></g><g data-part="pages"><path d="M8 39.5 L8.03 39.98 L8.26 40.92 L8.46 41.36 L9.01 42.15 L9.35 42.49 L10.14 43.04 L11.04 43.38 L11.52 43.47 L40 43.5" fill="none" stroke="#16B8C4"/><path d="M39.5 35.5 L11.52 35.53 L11.04 35.62 L10.14 35.96 L9.35 36.51 L9.01 36.85 L8.71 37.23 L8.26 38.08 L8.03 39.02 L8 39.5" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {cover: null, pages: null},
  motion: [{verb: "slide", part: "cover", by: [0, -3], hold: 50, sfx: "rustle"}],
};
