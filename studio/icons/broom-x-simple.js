// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "broom-x-simple",
  label: "Broom x simple",
  group: "Laundry & cleaning actions",
  story: "Broom sweeps, x shakes no",
  color: "#F59F00",
  accent: "#FF5263",
  body: "wood",
  size: 0.4,
  simple: "broom-x",
  line: `<g data-part="base"><path class="s" d="M13.57 17.98 C16.37 15.18 19.79 14.87 21.98 17.04 L25.71 20.78 C27.88 22.96 27.57 26.38 24.78 29.18 L18.24 39.45 L3.3 24.52 Z"/><path d="M35.66 7.09 L23.84 18.91 M13.57 17.98 L24.78 29.18 M19.18 23.57 L10.77 31.98"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M13.57 17.98 C16.37 15.18 19.79 14.87 21.98 17.04 L25.71 20.78 C27.88 22.96 27.57 26.38 24.78 29.18 L18.24 39.45 L3.3 24.52 Z"/><path class="i" d="M35.66 7.09 L23.84 18.91"/><path class="ko i" d="M13.57 17.98 L24.78 29.18"/><path class="ko i" d="M19.18 23.57 L10.77 31.98"/></g><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M13.57 17.98 C16.37 15.18 19.79 14.87 21.98 17.04 L25.71 20.78 C27.88 22.96 27.57 26.38 24.78 29.18 L18.24 39.45 L3.3 24.52 Z" fill="#F59F00" stroke="#F59F00"/><path d="M35.66 7.09 L23.84 18.91" fill="none" stroke="#F59F00"/><path d="M13.57 17.98 L24.78 29.18" fill="none" stroke="#fff"/><path d="M19.18 23.57 L10.77 31.98" fill="none" stroke="#fff"/></g><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 8, cycles: 1, tone: "none", sfx: "swoosh", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
