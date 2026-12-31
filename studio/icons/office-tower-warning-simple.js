// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "office-tower-warning-simple",
  label: "Office tower warning simple",
  group: "Work & school",
  story: "Lift dings, warning wobbles",
  color: "#3BA7F0",
  accent: "#FFC83D",
  body: "stone",
  size: 8,
  simple: "office-tower-warning",
  line: `<g data-part="base"><path class="s n" d="M29.87 37.24 L8.68 37.24 L8.68 9.08 L8.8 8.17 L9.15 7.32 L9.71 6.59 L10.44 6.03 L11.29 5.68 L12.2 5.56 L30.26 5.59 L31.15 5.83 L31.56 6.03 L32.29 6.59 L32.59 6.94 L33.05 7.73 L33.29 8.62 L33.32 9.08 L33.32 22.42 L32.67 23.17 L32 23.69 L31.41 24.33 L30.93 25.08 L30.26 26.8 L30.16 27.82 L30.11 30.43 L30.18 34.27 L30.11 35.05 L30.16 36.17 L30.1 36.88 Z"/><path d="M8.68 37.24 L8.69 8.84 L8.81 8.13 L8.97 7.68 L9.19 7.25 L9.63 6.68 L9.98 6.35 L10.37 6.07 L10.8 5.85 L11.25 5.69 L11.72 5.59 L12.2 5.56 L29.8 5.56 L30.28 5.59 L30.98 5.76 L31.42 5.95 L31.83 6.2 L32.37 6.68 L32.81 7.25 L33.12 7.9 L33.25 8.36 L33.31 8.84 L33.32 22.54 M4.28 37.24 L29.98 37.24 M17.48 37.24 L17.48 30.2 L24.52 30.2 L24.52 37.24"/><circle class="pt" cx="16.6" cy="21.84" r="2.4"/><circle class="pt" cx="25.4" cy="21.84" r="2.4"/><circle class="pt" cx="16.6" cy="13.48" r="2.4"/><circle class="pt" cx="25.4" cy="13.48" r="2.4"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.68 37.24 V9.08 A3.52 3.52 0 0 1 12.2 5.56 H29.8 A3.52 3.52 0 0 1 33.32 9.08 V37.24"/><path class="i" d="M4.28 37.24 H37.72"/><path class="ko i" d="M17.48 37.24 V30.2 H24.52 V37.24"/><circle class="ko pt" cx="16.6" cy="21.84" r="2.4"/><circle class="ko pt" cx="25.4" cy="21.84" r="2.4"/><circle class="ko pt" cx="16.6" cy="13.48" r="2.4"/><circle class="ko pt" cx="25.4" cy="13.48" r="2.4"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.68 37.24 V9.08 A3.52 3.52 0 0 1 12.2 5.56 H29.8 A3.52 3.52 0 0 1 33.32 9.08 V37.24" fill="#3BA7F0" stroke="#3BA7F0"/><path d="M4.28 37.24 H37.72" fill="none" stroke="#3BA7F0"/><path d="M17.48 37.24 V30.2 H24.52 V37.24" fill="none" stroke="#fff"/><circle cx="16.6" cy="21.84" r="2.4" fill="#fff"/><circle cx="25.4" cy="21.84" r="2.4" fill="#fff"/><circle cx="16.6" cy="13.48" r="2.4" fill="#fff"/><circle cx="25.4" cy="13.48" r="2.4" fill="#fff"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FFC83D"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "chop", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
