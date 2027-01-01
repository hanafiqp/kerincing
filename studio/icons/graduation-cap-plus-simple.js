// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "graduation-cap-plus-simple",
  label: "Graduation cap plus simple",
  group: "Work & school",
  story: "Cap is thrown, plus spins in",
  color: "#5B6BB5",
  accent: "#FFC83D",
  body: "cloth",
  size: 0.6,
  simple: "graduation-cap-plus",
  line: `<g data-part="base0"><path class="s" d="M21 9.08 L3.4 17 L21 24.92 L21.23 24.82 L38.6 17 L21 9.08 Z"/><path d="M10.44 20.52 L10.44 29.32 L10.8 29.68 L12.1 30.81 L13.48 31.75 L14.93 32.5 L16.46 33.07 L18.07 33.46 L20 33.69 L22 33.69 L23.69 33.5 M31.56 25.41 L31.56 20.52 M38.6 17 L38.6 23.45"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base0"><path class="b" d="M21 9.08 L3.4 17 l17.6 7.92 l17.6 -7.92 Z"/><path class="i" d="M10.44 20.52 v8.8 c2.9 2.99 6.42 4.4 10.56 4.4 s7.66 -1.41 10.56 -4.4 V20.52"/><path class="i" d="M38.6 17 v9.68"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base0"><path d="M21 9.08 L3.4 17 l17.6 7.92 l17.6 -7.92 Z" fill="#5B6BB5" stroke="#5B6BB5"/><path d="M10.44 20.52 v8.8 c2.9 2.99 6.42 4.4 10.56 4.4 s7.66 -1.41 10.56 -4.4 V20.52" fill="none" stroke="#5B6BB5"/><path d="M38.6 17 v9.68" fill="none" stroke="#5B6BB5"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#FFC83D"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base0: null, mark: null},
  motion: [{verb: "slide", by: [0, -4], hold: 50, sfx: "swoosh", part: "base0"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
