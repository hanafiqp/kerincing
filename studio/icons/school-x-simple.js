// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "school-x-simple",
  label: "School x simple",
  group: "Work & school",
  story: "Bell rings, x shakes no",
  color: "#FFB627",
  accent: "#FF5263",
  body: "stone",
  size: 5,
  simple: "school-x",
  line: `<g data-part="base"><path class="s n" d="M37.72 26.48 L37.72 24.04 L4.28 24.04 L4.28 37.24 L26.74 37.24 L27.55 36.57 L26.89 35.88 L26.28 35.1 L25.74 34.23 L25.36 33.3 L25.12 31.4 L25.45 29.54 L25.81 28.66 L26.88 27.11 L27.63 26.53 L29.22 25.54 L31.09 25.16 L32.05 25.17 L33.92 25.6 L34.8 26.03 L35.62 26.61 L36.35 27.36 L36.99 27.55 Z"/><path class="s n" d="M27.21 37.24 L11.32 37.24 L11.32 20.08 L21 12.6 L30.68 20.08 L30.68 24.98 L30.17 25.31 L29.54 25.45 L28.42 26 L27.33 26.66 L26.88 27.11 L26.11 28.11 L25.54 29.23 L25.25 30.48 L25.15 31.11 L25.18 31.76 L25.47 33.63 L25.73 34.24 L26.44 35.38 L27.36 36.37 L27.65 36.8 Z"/><path d="M21 12.6 V4.24 L27.16 6.44 L21 8.64"/><path d="M11.32 37.24 L11.32 20.08 L21 12.6 L30.68 20.08 L30.68 25.05 M11.32 24.04 L4.28 24.04 L4.28 37.24 L26.99 37.24 M37.72 26.53 L37.72 24.04 L30.68 24.04 M21 37.24 L21 30.2"/><circle class="pt" cx="21" cy="21.84" r="2.4"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M11.32 24.04 H4.28 V37.24 H37.72 V24.04 H30.68"/><path class="gap b" d="M11.32 37.24 V20.08 L21 12.6 L30.68 20.08 V37.24"/><path class="b" d="M11.32 37.24 V20.08 L21 12.6 L30.68 20.08 V37.24"/><path class="i" d="M21 12.6 V4.24 L27.16 6.44 L21 8.64"/><path class="ko i" d="M21 37.24 V30.2"/><circle class="ko pt" cx="21" cy="21.84" r="2.4"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M11.32 24.04 H4.28 V37.24 H37.72 V24.04 H30.68" fill="#FFB627" stroke="#FFB627"/><path d="M11.32 37.24 V20.08 L21 12.6 L30.68 20.08 V37.24" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M11.32 37.24 V20.08 L21 12.6 L30.68 20.08 V37.24" fill="#FFB627" stroke="#FFB627"/><path d="M21 12.6 V4.24 L27.16 6.44 L21 8.64" fill="none" stroke="#FFB627"/><path d="M21 37.24 V30.2" fill="none" stroke="#fff"/><circle cx="21" cy="21.84" r="2.4" fill="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "tram-bell", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
