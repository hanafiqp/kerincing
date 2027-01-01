// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "graduation-cap-search-simple",
  label: "Graduation cap search simple",
  group: "Work & school",
  story: "Cap is thrown, lens looks round",
  color: "#5B6BB5",
  accent: "#46C8FF",
  body: "cloth",
  size: 0.6,
  simple: "graduation-cap-search",
  line: `<g data-part="base0"><path class="s" d="M21 9.08 L3.4 17 L21 24.92 L21.23 24.82 L38.6 17 L21 9.08 Z"/><path d="M10.44 20.52 L10.44 29.32 L11.53 30.35 L12.88 31.37 L14.3 32.2 L15.8 32.85 L17.37 33.32 L19.02 33.61 L20.75 33.72 L22.49 33.66 M38.6 17 L38.6 23.21"/></g><g data-part="mark"><path class="s ac" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="liq" d="M38.8 38.8 L43.5 43.5"/></g>`,
  glyph: `<g data-part="base0"><path class="b" d="M21 9.08 L3.4 17 l17.6 7.92 l17.6 -7.92 Z"/><path class="i" d="M10.44 20.52 v8.8 c2.9 2.99 6.42 4.4 10.56 4.4 s7.66 -1.41 10.56 -4.4 V20.52"/><path class="i" d="M38.6 17 v9.68"/></g><path class="gap b" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="gap i" d="M38.8 38.8 L43.5 43.5"/><g data-part="mark"><path class="i" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="i" d="M38.8 38.8 L43.5 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base0"><path d="M21 9.08 L3.4 17 l17.6 7.92 l17.6 -7.92 Z" fill="#5B6BB5" stroke="#5B6BB5"/><path d="M10.44 20.52 v8.8 c2.9 2.99 6.42 4.4 10.56 4.4 s7.66 -1.41 10.56 -4.4 V20.52" fill="none" stroke="#5B6BB5"/><path d="M38.6 17 v9.68" fill="none" stroke="#5B6BB5"/></g><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="none" stroke="#46C8FF"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#46C8FF"/></g></g></svg>`,
  parts: {base0: null, mark: null},
  motion: [{verb: "slide", by: [0, -4], hold: 50, sfx: "swoosh", part: "base0"}, {verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150}],
};
