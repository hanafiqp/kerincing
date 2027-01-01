// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "fuel-pump-warning-simple",
  label: "Fuel pump warning simple",
  group: "Stock & transport actions",
  story: "Pump runs, warning wobbles",
  color: "#2DBE6C",
  accent: "#FFC83D",
  body: "metal",
  size: 1.8,
  simple: "fuel-pump-warning",
  line: `<g data-part="base"><path class="s" d="M7.8 37.68 V9.08 A3.96 3.96 0 0 1 11.76 5.12 H21.44 A3.96 3.96 0 0 1 25.4 9.08 V37.68"/><path d="M3.84 37.68 H29.36"/><path d="M7.8 17.88 H25.4"/><path d="M25.4 23.16 L27.84 23.17 L28.32 23.25 L28.78 23.39 L29.41 23.75 L29.94 24.24 L30.34 24.84 L30.59 25.52 M37.72 21.88 L37.72 15.68 L31.12 9.08"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M7.8 37.68 V9.08 A3.96 3.96 0 0 1 11.76 5.12 H21.44 A3.96 3.96 0 0 1 25.4 9.08 V37.68"/><path class="i" d="M3.84 37.68 H29.36"/><path class="i" d="M25.4 23.16 H27.6 A3.08 3.08 0 0 1 30.68 26.24 V29.32 A3.52 3.52 0 0 0 37.72 29.32 V15.68 L31.12 9.08"/><path class="ko i" d="M7.8 17.88 H25.4"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M7.8 37.68 V9.08 A3.96 3.96 0 0 1 11.76 5.12 H21.44 A3.96 3.96 0 0 1 25.4 9.08 V37.68" fill="#2DBE6C" stroke="#2DBE6C"/><path d="M3.84 37.68 H29.36" fill="none" stroke="#2DBE6C"/><path d="M25.4 23.16 H27.6 A3.08 3.08 0 0 1 30.68 26.24 V29.32 A3.52 3.52 0 0 0 37.72 29.32 V15.68 L31.12 9.08" fill="none" stroke="#2DBE6C"/><path d="M7.8 17.88 H25.4" fill="none" stroke="#fff"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FFC83D"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "water", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
