// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "factory-warning-simple",
  label: "Factory warning simple",
  group: "Building actions",
  story: "Steam goes up, warning wobbles",
  color: "#F07A3A",
  accent: "#FF5263",
  body: "stone",
  size: 8,
  simple: "factory-warning",
  line: `<g data-part="base"><path class="s n" d="M29.78 36.8 L7.36 36.8 L6.41 36.65 L5.55 36.21 L5.18 35.9 L4.62 35.12 L4.43 34.67 L4.28 33.72 L4.28 16.56 L15.28 23.16 L15.28 16.56 L26.28 23.16 L26.28 6.44 L36.84 6.44 L36.84 21.32 L35.88 21.86 L34.95 22.03 L33.19 22.73 L31.71 24 L31.11 24.78 L30.63 25.67 L30.3 26.66 L30.17 27.81 L30.13 36.42 Z"/><path d="M30.02 36.8 L7.36 36.8 L6.88 36.76 L6.41 36.65 L5.96 36.46 L5.55 36.21 L5.02 35.72 L4.62 35.12 L4.37 34.44 L4.29 33.96 L4.28 16.56 L15.28 23.16 L15.28 16.56 L26.28 23.16 L26.28 6.44 L36.84 6.44 L36.84 21.57"/><circle class="pt" cx="12.64" cy="29.76" r="2.4"/><circle class="pt" cx="20.56" cy="29.76" r="2.4"/><circle class="pt" cx="28.48" cy="29.76" r="2.4"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M4.28 33.72 V16.56 L15.28 23.16 V16.56 L26.28 23.16 V6.44 H36.84 V33.72 A3.08 3.08 0 0 1 33.76 36.8 H7.36 A3.08 3.08 0 0 1 4.28 33.72 Z"/><circle class="ko pt" cx="12.64" cy="29.76" r="2.4"/><circle class="ko pt" cx="20.56" cy="29.76" r="2.4"/><circle class="ko pt" cx="28.48" cy="29.76" r="2.4"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M4.28 33.72 V16.56 L15.28 23.16 V16.56 L26.28 23.16 V6.44 H36.84 V33.72 A3.08 3.08 0 0 1 33.76 36.8 H7.36 A3.08 3.08 0 0 1 4.28 33.72 Z" fill="#F07A3A" stroke="#F07A3A"/><circle cx="12.64" cy="29.76" r="2.4" fill="#fff"/><circle cx="20.56" cy="29.76" r="2.4" fill="#fff"/><circle cx="28.48" cy="29.76" r="2.4" fill="#fff"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FF5263"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "steam", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
