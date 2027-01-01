// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "factory-x-simple",
  label: "Factory x simple",
  group: "Building actions",
  story: "Steam goes up, x shakes no",
  color: "#F07A3A",
  accent: "#FFC83D",
  body: "stone",
  size: 8,
  simple: "factory-x",
  line: `<g data-part="base"><path class="s n" d="M27.28 36.8 L6.88 36.76 L5.96 36.46 L5.18 35.9 L4.62 35.12 L4.32 34.2 L4.28 16.56 L15.28 23.16 L15.28 16.56 L26.28 23.16 L26.28 6.44 L36.84 6.44 L36.84 27.27 L36.24 27.26 L34.79 26.03 L33.12 25.31 L32.25 25.19 L31.36 25.14 L29.62 25.41 L28.8 25.72 L27.33 26.67 L26.71 27.29 L25.75 28.75 L25.44 29.57 L25.16 31.31 L25.33 33.07 L25.6 33.92 L26.53 35.5 L27.17 36.19 Z"/><path d="M27.53 36.8 L7.36 36.8 L6.88 36.76 L6.41 36.65 L5.96 36.46 L5.36 36.06 L5.02 35.72 L4.62 35.12 L4.37 34.44 L4.29 33.96 L4.28 16.56 L15.28 23.16 L15.28 16.56 L26.28 23.16 L26.28 6.44 L36.84 6.44 L36.84 27.52"/><circle class="pt" cx="12.64" cy="29.76" r="2.4"/><circle class="pt" cx="20.56" cy="29.76" r="2.4"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M4.28 33.72 V16.56 L15.28 23.16 V16.56 L26.28 23.16 V6.44 H36.84 V33.72 A3.08 3.08 0 0 1 33.76 36.8 H7.36 A3.08 3.08 0 0 1 4.28 33.72 Z"/><circle class="ko pt" cx="12.64" cy="29.76" r="2.4"/><circle class="ko pt" cx="20.56" cy="29.76" r="2.4"/><circle class="ko pt" cx="28.48" cy="29.76" r="2.4"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M4.28 33.72 V16.56 L15.28 23.16 V16.56 L26.28 23.16 V6.44 H36.84 V33.72 A3.08 3.08 0 0 1 33.76 36.8 H7.36 A3.08 3.08 0 0 1 4.28 33.72 Z" fill="#F07A3A" stroke="#F07A3A"/><circle cx="12.64" cy="29.76" r="2.4" fill="#fff"/><circle cx="20.56" cy="29.76" r="2.4" fill="#fff"/><circle cx="28.48" cy="29.76" r="2.4" fill="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FFC83D"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "steam", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
