// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "graduation-cap-x-simple",
  label: "Graduation cap x simple",
  group: "Money states",
  story: "Cap is thrown, x shakes no",
  color: "#5B6BB5",
  accent: "#FF5263",
  body: "cloth",
  size: 0.2,
  simple: "graduation-cap-x",
  line: `<g data-part="base0"><path class="s" d="M21 9.08 L3.4 17 L21 24.92 L21.23 24.82 L38.6 17 L21 9.08 Z"/><path d="M10.44 20.52 L10.44 29.32 L11.53 30.35 L12.88 31.37 L13.68 31.87 L14.51 32.31 L16.02 32.93 L16.91 33.2 L17.84 33.42 L18.78 33.58 L19.75 33.68 L21.75 33.7 L23.69 33.5 L25.31 33.14 M31.56 24.92 L31.56 20.52 M38.6 17 L38.6 25.94"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base0"><path class="b" d="M21 9.08 L3.4 17 l17.6 7.92 l17.6 -7.92 Z"/><path class="i" d="M10.44 20.52 v8.8 c2.9 2.99 6.42 4.4 10.56 4.4 s7.66 -1.41 10.56 -4.4 V20.52"/><path class="i" d="M38.6 17 v9.68"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base0"><path d="M21 9.08 L3.4 17 l17.6 7.92 l17.6 -7.92 Z" fill="#5B6BB5" stroke="#5B6BB5"/><path d="M10.44 20.52 v8.8 c2.9 2.99 6.42 4.4 10.56 4.4 s7.66 -1.41 10.56 -4.4 V20.52" fill="none" stroke="#5B6BB5"/><path d="M38.6 17 v9.68" fill="none" stroke="#5B6BB5"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base0: null, mark: null},
  motion: [{verb: "slide", by: [0, -2.6], hold: 50, sfx: "cheer", part: "base0"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
