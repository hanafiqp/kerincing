// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "office-tower-plus-simple",
  label: "Office tower plus simple",
  group: "Travel actions",
  story: "Lift dings, plus spins in",
  color: "#3BA7F0",
  accent: "#FFC83D",
  body: "stone",
  size: 8,
  simple: "office-tower-plus",
  line: `<g data-part="base"><path class="s n" d="M22.97 37.24 L8.68 37.24 L8.68 9.08 L8.8 8.17 L9.15 7.32 L9.41 6.94 L10.06 6.29 L10.85 5.83 L11.74 5.59 L12.2 5.56 L30.26 5.59 L31.15 5.83 L31.56 6.03 L32.29 6.59 L32.85 7.32 L33.2 8.17 L33.32 9.08 L33.32 23.9 L32.72 24.38 L31.65 25.42 L31.18 25.97 L30.81 26.62 L30.29 28.04 L30.15 28.78 L30.14 29.58 L29.98 30.15 L29.19 30.12 L28.45 30.23 L26.96 30.63 L26.3 30.97 L25.11 31.86 L24.58 32.4 L23.82 33.65 L23.28 35.03 L23.2 36.49 Z"/><path d="M8.68 37.24 L8.69 8.84 L8.81 8.13 L8.97 7.68 L9.19 7.25 L9.47 6.86 L9.8 6.51 L10.17 6.2 L10.58 5.95 L11.25 5.69 L11.72 5.59 L12.2 5.56 L29.8 5.56 L30.28 5.59 L30.98 5.76 L31.63 6.07 L32.02 6.35 L32.53 6.86 L32.93 7.46 L33.19 8.13 L33.31 8.84 L33.32 23.78 M4.28 37.24 L23 37.24 M17.48 37.24 L17.48 30.2 L24.52 30.2 L24.52 32.38"/><circle class="pt" cx="16.6" cy="21.84" r="2.4"/><circle class="pt" cx="25.4" cy="21.84" r="2.4"/><circle class="pt" cx="16.6" cy="13.48" r="2.4"/><circle class="pt" cx="25.4" cy="13.48" r="2.4"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.68 37.24 V9.08 A3.52 3.52 0 0 1 12.2 5.56 H29.8 A3.52 3.52 0 0 1 33.32 9.08 V37.24"/><path class="i" d="M4.28 37.24 H37.72"/><path class="ko i" d="M17.48 37.24 V30.2 H24.52 V37.24"/><circle class="ko pt" cx="16.6" cy="21.84" r="2.4"/><circle class="ko pt" cx="25.4" cy="21.84" r="2.4"/><circle class="ko pt" cx="16.6" cy="13.48" r="2.4"/><circle class="ko pt" cx="25.4" cy="13.48" r="2.4"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.68 37.24 V9.08 A3.52 3.52 0 0 1 12.2 5.56 H29.8 A3.52 3.52 0 0 1 33.32 9.08 V37.24" fill="#3BA7F0" stroke="#3BA7F0"/><path d="M4.28 37.24 H37.72" fill="none" stroke="#3BA7F0"/><path d="M17.48 37.24 V30.2 H24.52 V37.24" fill="none" stroke="#fff"/><circle cx="16.6" cy="21.84" r="2.4" fill="#fff"/><circle cx="25.4" cy="21.84" r="2.4" fill="#fff"/><circle cx="16.6" cy="13.48" r="2.4" fill="#fff"/><circle cx="25.4" cy="13.48" r="2.4" fill="#fff"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#FFC83D"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "chop", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
