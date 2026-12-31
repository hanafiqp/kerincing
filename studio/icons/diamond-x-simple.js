// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "diamond-x-simple",
  label: "Diamond x simple",
  group: "Basic shopping",
  story: "Gem glints, x shakes no",
  color: "#22B8F0",
  accent: "#FF5263",
  body: "glass",
  size: 0.4,
  simple: "diamond-x",
  line: `<g data-part="gem"><path class="s n" d="M25.47 34.75 L22 39 L4 17 L12 6 L32 6 L40 17 L33.37 25.11 L32.86 25.29 L31.62 25.13 L31.01 25.19 L29.19 25.56 L28.1 26.13 L27.12 26.87 L26.69 27.3 L25.97 28.3 L25.68 28.84 L25.28 30.01 L25.17 30.62 L25.13 31.87 L25.21 32.49 L25.32 33.1 L25.82 34.31 Z"/><path d="M25.63 34.56 L22 39 L4 17 L12 6 L32 6 L40 17 L33.21 25.3 M4 17 L40 17"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="gem"><path class="b" d="M12 6 H32 L40 17 L22 39 L4 17 Z"/><path class="ko i" d="M4 17 H40"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="gem"><path d="M12 6 H32 L40 17 L22 39 L4 17 Z" fill="#22B8F0" stroke="#22B8F0"/><path d="M4 17 H40" fill="none" stroke="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {gem: null, mark: null},
  motion: [{verb: "ring", part: "gem", pivot: [24, 42], amp: 8, cycles: 1, tone: "none", sfx: "touch"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
