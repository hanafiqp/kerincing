// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "toilet-x-simple",
  label: "Toilet x simple",
  group: "Room & key actions",
  story: "Cistern fills, x shakes no",
  color: "#7A86E0",
  accent: "#FF5263",
  body: "ceramic",
  size: 1.8,
  simple: "toilet-x",
  line: `<g data-part="base"><path class="s" d="M26.36 38.12 L12.2 38.12 L13.52 31.96 L12.33 30.98 L11.43 30.02 L10.53 28.76 L9.9 27.57 L9.32 26.03 L8.97 24.6 L8.75 23.05 L8.68 21.4 L18.36 21.4"/><path d="M8.68 21.4 V7.76 A2.64 2.64 0 0 1 11.32 5.12 H15.72 A2.64 2.64 0 0 1 18.36 7.76 V21.4"/><path d="M35.96 21.4 L35.91 22.7 L35.75 23.93 L35.49 25.08 L35.13 26.16"/><path d="M18.36 21.4 H35.96"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M35.96 21.4 C35.96 28 32 31.96 25.84 32.4 L27.6 38.12 H12.2 L13.52 31.96 C10.44 29.76 8.68 26.24 8.68 21.4 H18.36"/><path class="i" d="M8.68 21.4 V7.76 A2.64 2.64 0 0 1 11.32 5.12 H15.72 A2.64 2.64 0 0 1 18.36 7.76 V21.4"/><path class="i" d="M18.36 21.4 H35.96"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M35.96 21.4 C35.96 28 32 31.96 25.84 32.4 L27.6 38.12 H12.2 L13.52 31.96 C10.44 29.76 8.68 26.24 8.68 21.4 H18.36" fill="#7A86E0" stroke="#7A86E0"/><path d="M8.68 21.4 V7.76 A2.64 2.64 0 0 1 11.32 5.12 H15.72 A2.64 2.64 0 0 1 18.36 7.76 V21.4" fill="none" stroke="#7A86E0"/><path d="M18.36 21.4 H35.96" fill="none" stroke="#7A86E0"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2], hold: 50, sfx: "drip", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
