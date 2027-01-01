// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shower-x-simple",
  label: "Shower x simple",
  group: "Room & key actions",
  story: "Water runs, x shakes no",
  color: "#3C8CE7",
  accent: "#FF5263",
  body: "metal",
  size: 0.7,
  simple: "shower-x",
  line: `<g data-part="base"><path class="s" d="M13.52 23.16 A11 11 0 0 1 35.52 23.16 Z"/><path d="M6.48 38.12 V12.16 A7.48 7.48 0 0 1 13.96 4.68 H17.04 A7.48 7.48 0 0 1 24.52 12.16"/><path d="M17.04 30.2 L17.04 37.24 M24.52 30.2 L24.52 37.24"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M13.52 23.16 A11 11 0 0 1 35.52 23.16 Z"/><path class="i" d="M6.48 38.12 V12.16 A7.48 7.48 0 0 1 13.96 4.68 H17.04 A7.48 7.48 0 0 1 24.52 12.16"/><path class="i" d="M17.04 30.2 V37.24"/><path class="i" d="M24.52 30.2 V37.24"/><path class="i" d="M32 30.2 V37.24"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M13.52 23.16 A11 11 0 0 1 35.52 23.16 Z" fill="#3C8CE7" stroke="#3C8CE7"/><path d="M6.48 38.12 V12.16 A7.48 7.48 0 0 1 13.96 4.68 H17.04 A7.48 7.48 0 0 1 24.52 12.16" fill="none" stroke="#3C8CE7"/><path d="M17.04 30.2 V37.24" fill="none" stroke="#3C8CE7"/><path d="M24.52 30.2 V37.24" fill="none" stroke="#3C8CE7"/><path d="M32 30.2 V37.24" fill="none" stroke="#3C8CE7"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
