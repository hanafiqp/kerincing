// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tent-x-simple",
  label: "Tent x simple",
  group: "Stock & transport actions",
  story: "Canvas flaps, x shakes no",
  color: "#3AA857",
  accent: "#FF5263",
  body: "cloth",
  size: 1.8,
  simple: "tent-x",
  line: `<g data-part="base"><path class="s n" d="M31.02 24.82 L21 7.76 L4.72 35.48 L26.43 35.48 L25.88 34.52 L25.42 33.46 L25.27 32.91 L25.16 31.81 L25.23 30.72 L25.42 29.6 L26.12 28.11 L26.77 27.22 L27.16 26.82 L28.05 26.17 L29.04 25.67 L29.54 25.45 L30.61 25.18 Z"/><path d="M31.1 24.95 L21 7.76 L4.72 35.48 L26.34 35.48"/><path d="M21 22.28 l-7.04 13.2"/><path d="M21 22.28 L25.22 30.2"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M21 7.76 L4.72 35.48 h32.56 Z"/><path class="ko i" d="M21 22.28 l-7.04 13.2"/><path class="ko i" d="M21 22.28 l7.04 13.2"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M21 7.76 L4.72 35.48 h32.56 Z" fill="#3AA857" stroke="#3AA857"/><path d="M21 22.28 l-7.04 13.2" fill="none" stroke="#fff"/><path d="M21 22.28 l7.04 13.2" fill="none" stroke="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "wind", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
