// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bus-x-simple",
  label: "Bus x simple",
  group: "Travel actions",
  story: "Bus stops, x shakes no",
  color: "#8B5CF6",
  accent: "#FF5263",
  body: "metal",
  size: 3.4,
  simple: "bus-x",
  line: `<g data-part="base"><path class="s n" d="M24.91 32.84 L12.2 32.84 L11.24 32.76 L10.3 32.54 L9.4 32.17 L8.2 31.36 L7.52 30.68 L6.95 29.9 L6.34 28.58 L6.12 27.64 L6.04 26.68 L6.06 12.12 L6.21 11.16 L6.71 9.8 L7.52 8.6 L8.2 7.92 L8.98 7.35 L10.3 6.74 L11.72 6.46 L30.28 6.46 L31.24 6.61 L32.6 7.11 L33.8 7.92 L34.48 8.6 L35.05 9.38 L35.49 10.24 L35.79 11.16 L35.94 12.12 L35.96 26.68 L35.46 26.53 L34.9 26.11 L33.7 25.56 L33.06 25.33 L32.42 25.24 L31.09 25.16 L29.19 25.57 L28.61 25.85 L27.49 26.52 L27.02 26.96 L26.57 27.43 L25.9 28.55 L25.61 29.12 L25.21 30.34 L25.12 31.65 L25.17 32.31 Z"/><path d="M25.09 32.84 L12.2 32.84 L11.21 32.76 L10.02 32.44 L8.91 31.89 L8.3 31.45 L7.76 30.95 L6.99 29.97 L6.63 29.32 L6.36 28.63 L6.12 27.67 L6.04 26.93 L6.06 12.1 L6.16 11.37 L6.36 10.65 L6.63 9.96 L6.99 9.31 L7.43 8.7 L7.93 8.16 L8.5 7.68 L9.12 7.27 L9.79 6.93 L10.49 6.68 L11.21 6.52 L11.95 6.44 L29.8 6.44 L30.79 6.52 L31.75 6.76 L32.66 7.15 L33.5 7.68 L34.41 8.52 L35.13 9.52 L35.64 10.65 L35.92 11.86 L35.96 12.6 L35.96 26.68"/><circle class="pt" cx="13.08" cy="26.94" r="2.4"/><path d="M6.04 20.96 h29.92"/><path d="M12.2 33.72 L12.2 37.24"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M12.2 6.44 H29.8 A6.16 6.16 0 0 1 35.96 12.6 V26.68 A6.16 6.16 0 0 1 29.8 32.84 H12.2 A6.16 6.16 0 0 1 6.04 26.68 V12.6 A6.16 6.16 0 0 1 12.2 6.44 Z"/><path class="i" d="M12.2 33.72 v3.52"/><path class="i" d="M29.8 33.72 v3.52"/><circle class="ko pt" cx="13.08" cy="26.94" r="2.4"/><circle class="ko pt" cx="28.92" cy="26.94" r="2.4"/><path class="ko i" d="M6.04 20.96 h29.92"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M12.2 6.44 H29.8 A6.16 6.16 0 0 1 35.96 12.6 V26.68 A6.16 6.16 0 0 1 29.8 32.84 H12.2 A6.16 6.16 0 0 1 6.04 26.68 V12.6 A6.16 6.16 0 0 1 12.2 6.44 Z" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M12.2 33.72 v3.52" fill="none" stroke="#8B5CF6"/><path d="M29.8 33.72 v3.52" fill="none" stroke="#8B5CF6"/><circle cx="13.08" cy="26.94" r="2.4" fill="#fff"/><circle cx="28.92" cy="26.94" r="2.4" fill="#fff"/><path d="M6.04 20.96 h29.92" fill="none" stroke="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -1.6], hold: 50, sfx: "horn", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
