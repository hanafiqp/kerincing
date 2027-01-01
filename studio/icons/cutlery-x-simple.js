// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cutlery-x-simple",
  label: "Cutlery x simple",
  group: "Everyday actions",
  story: "Fork taps, x shakes no",
  color: "#4C9BF5",
  body: "metal",
  size: 0.3,
  simple: "cutlery-x",
  line: `<g data-part="base"><path class="liq" d="M7.8 5.56 v8.36 a5.72 5.72 0 0 0 11.44 0 V5.56 M13.52 5.56 v31.68"/><path class="liq" d="M32 25.02 L32 5.56 L31.21 5.98 L30.47 6.45 L29.78 6.97 L28.97 7.69 L28.38 8.32 L27.84 8.99 L27.34 9.71 L26.78 10.66 L26.39 11.48 L26.05 12.34 L25.75 13.24 L25.44 14.42 L25.21 15.67 L25.08 16.71 L24.98 18.07 L24.96 19.2 L24.96 24.92 L32 24.92"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="i o" d="M7.8 5.56 v8.36 a5.72 5.72 0 0 0 11.44 0 V5.56"/><path class="i o" d="M13.52 5.56 v31.68"/><path class="i o" d="M32 37.24 V5.56 c-4.66 2.29 -7.04 7.04 -7.04 13.64 V24.92 h7.04"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i o" d="M31.5 31.5 L42 42"/><path class="i o" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M7.8 5.56 v8.36 a5.72 5.72 0 0 0 11.44 0 V5.56" fill="none" stroke="#4C9BF5" stroke-width="4.8"/><path d="M13.52 5.56 v31.68" fill="none" stroke="#4C9BF5" stroke-width="4.8"/><path d="M32 37.24 V5.56 c-4.66 2.29 -7.04 7.04 -7.04 13.64 V24.92 h7.04" fill="none" stroke="#4C9BF5" stroke-width="4.8"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#4C9BF5" stroke-width="4.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#4C9BF5" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "clink", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
