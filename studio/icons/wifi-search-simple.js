// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "wifi-search-simple",
  label: "Wi-Fi search simple",
  group: "Hardware",
  story: "Waves pulse, lens looks round",
  color: "#1E9BF0",
  body: "ui",
  size: 0.8,
  simple: "wifi-search",
  line: `<g data-part="base"><path class="liq" d="M4.28 17 c9.68 -9.24 23.76 -9.24 33.44 0"/><path class="liq" d="M10.88 24.48 L11.82 23.71 L13 22.89 L14.01 22.3 L15.25 21.7 L16.31 21.3 L17.6 20.92 L18.91 20.67 L20.23 20.54 L21.55 20.53 L22.87 20.64 L24.18 20.87 L25.26 21.16 L26.54 21.61 L27.58 22.09 L28.8 22.76 L29.79 23.42"/><circle class="pt" cx="21" cy="32.4" r="3"/></g><g data-part="mark"><path class="liq" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="liq" d="M38.8 38.8 L43.5 43.5"/></g>`,
  glyph: `<g data-part="base"><path class="i o" d="M4.28 17 c9.68 -9.24 23.76 -9.24 33.44 0"/><path class="i o" d="M10.88 24.48 c5.98 -5.28 14.26 -5.28 20.24 0"/><circle class="pt" cx="21" cy="32.4" r="3"/></g><path class="gap b" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="gap i" d="M38.8 38.8 L43.5 43.5"/><g data-part="mark"><path class="i o" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="i o" d="M38.8 38.8 L43.5 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M4.28 17 c9.68 -9.24 23.76 -9.24 33.44 0" fill="none" stroke="#1E9BF0" stroke-width="4.8"/><path d="M10.88 24.48 c5.98 -5.28 14.26 -5.28 20.24 0" fill="none" stroke="#1E9BF0" stroke-width="4.8"/><circle cx="21" cy="32.4" r="3" fill="#1E9BF0"/></g><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="none" stroke="#1E9BF0" stroke-width="4.8"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#1E9BF0" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "pop", scale: 1.08, origin: "50% 90%", sfx: "beep", part: "base"}, {verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150}],
};
