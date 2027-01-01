// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "scales-justice-x-simple",
  label: "Scales of justice x simple",
  group: "Money states",
  story: "Scales settle, x shakes no",
  color: "#FFBE2E",
  accent: "#FF5263",
  body: "metal",
  size: 1.2,
  simple: "scales-justice-x",
  line: `<g data-part="base"><path class="s" d="M9.12 11.28 L3.84 24.92 C3.84 33.28 14.4 33.28 14.4 24.92 Z"/><path class="s n" d="M38.07 26.21 L38.16 24.92 L32.88 11.28 L27.6 24.92 L27.69 26.21 L30.31 25.23 L32.19 25.22 L33.1 25.32 L34.86 26.12 L36.01 26.98 L36.67 27.65 L36.97 27.55 L37.65 26.89 Z"/><path d="M21 5.12 L21 37.24 M13.08 37.24 L27.19 37.24"/><path d="M9.12 11.28 H32.88"/><path d="M3.84 24.92 H14.4"/><path d="M38.04 26.41 L38.14 25.59 L38.16 24.92 L32.88 11.28 L27.6 24.92 L27.69 26.21 M27.6 24.92 L38.16 24.92"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9.12 11.28 L3.84 24.92 C3.84 33.28 14.4 33.28 14.4 24.92 Z"/><path class="b" d="M32.88 11.28 L27.6 24.92 C27.6 33.28 38.16 33.28 38.16 24.92 Z"/><path class="i" d="M21 5.12 V37.24"/><path class="i" d="M13.08 37.24 H28.92"/><path class="i" d="M9.12 11.28 H32.88"/><path class="ko i" d="M3.84 24.92 H14.4"/><path class="ko i" d="M27.6 24.92 H38.16"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9.12 11.28 L3.84 24.92 C3.84 33.28 14.4 33.28 14.4 24.92 Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M32.88 11.28 L27.6 24.92 C27.6 33.28 38.16 33.28 38.16 24.92 Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M21 5.12 V37.24" fill="none" stroke="#FFBE2E"/><path d="M13.08 37.24 H28.92" fill="none" stroke="#FFBE2E"/><path d="M9.12 11.28 H32.88" fill="none" stroke="#FFBE2E"/><path d="M3.84 24.92 H14.4" fill="none" stroke="#fff"/><path d="M27.6 24.92 H38.16" fill="none" stroke="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "clink", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
