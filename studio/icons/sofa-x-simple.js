// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "sofa-x-simple",
  label: "Sofa x simple",
  group: "Room & key actions",
  story: "Cushions sink, x shakes no",
  color: "#4C7DF0",
  accent: "#FF5263",
  body: "cloth",
  size: 2.6,
  simple: "sofa-x",
  line: `<g data-part="base"><path class="s" d="M28.56 25.8 L12.2 25.8 L12.19 22.47 L12.02 21.5 L11.74 20.81 L11.34 20.18 L10.84 19.64 L10.25 19.19 L9.59 18.85 L8.64 18.59 L7.65 18.56 L6.92 18.69 L6 19.06 L5.39 19.47 L4.85 19.99 L4.3 20.81 L4.02 21.5 L3.85 22.47 L3.84 28.88 L3.87 29.36 L4.04 30.06 L4.23 30.5 L4.48 30.91 L4.79 31.28 L5.14 31.61 L5.74 32.01 L6.18 32.2 L6.64 32.33 L7.36 32.4 L24.97 32.4"/><path class="s" d="M8.24 18.76 V13.48 A4.4 4.4 0 0 1 12.64 9.08 H29.36 A4.4 4.4 0 0 1 33.76 13.48 V18.76"/><path d="M21 9.08 V25.8"/><path d="M38.16 26.17 L38.15 22.47 L37.98 21.5 L37.7 20.81 L37.15 19.99 L36.8 19.64 L36.21 19.19 L35.32 18.76 L34.35 18.56 L33.36 18.59 L32.64 18.76 L32.18 18.95 L31.75 19.19 L31.16 19.64 L30.51 20.38 L30.06 21.26 L29.83 22.23 L29.8 25.33 M9.12 32.4 L9.12 35.92"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M12.2 25.8 V22.72 A4.18 4.18 0 0 0 3.84 22.72 V28.88 A3.52 3.52 0 0 0 7.36 32.4 H34.64 A3.52 3.52 0 0 0 38.16 28.88 V22.72 A4.18 4.18 0 0 0 29.8 22.72 V25.8 Z"/><path class="b" d="M8.24 18.76 V13.48 A4.4 4.4 0 0 1 12.64 9.08 H29.36 A4.4 4.4 0 0 1 33.76 13.48 V18.76"/><path class="i" d="M21 18.92 L21 25.8"/><path class="i" d="M9.12 32.4 V35.92"/><path class="i" d="M32.88 32.4 V35.92"/><path class="ko i" d="M21 9.08 L21 18.92"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M12.2 25.8 V22.72 A4.18 4.18 0 0 0 3.84 22.72 V28.88 A3.52 3.52 0 0 0 7.36 32.4 H34.64 A3.52 3.52 0 0 0 38.16 28.88 V22.72 A4.18 4.18 0 0 0 29.8 22.72 V25.8 Z" fill="#4C7DF0" stroke="#4C7DF0"/><path d="M8.24 18.76 V13.48 A4.4 4.4 0 0 1 12.64 9.08 H29.36 A4.4 4.4 0 0 1 33.76 13.48 V18.76" fill="#4C7DF0" stroke="#4C7DF0"/><path d="M21 18.92 L21 25.8" fill="none" stroke="#4C7DF0"/><path d="M9.12 32.4 V35.92" fill="none" stroke="#4C7DF0"/><path d="M32.88 32.4 V35.92" fill="none" stroke="#4C7DF0"/><path d="M21 9.08 L21 18.92" fill="none" stroke="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 2, sfx: "boing", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
