// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "scales-justice-warning-simple",
  label: "Scales of justice warning simple",
  group: "Money states",
  story: "Scales settle, warning wobbles",
  color: "#FFBE2E",
  accent: "#FF5263",
  body: "metal",
  size: 1.2,
  simple: "scales-justice-warning",
  line: `<g data-part="base"><path class="s" d="M9.12 11.28 L3.84 24.92 C3.84 33.28 14.4 33.28 14.4 24.92 Z"/><path class="s n" d="M36.93 21.74 L32.88 11.28 L27.6 24.92 L27.69 26.21 L27.95 27.36 L28.21 28.04 L28.7 28.93 L29.3 29.68 L30 30.28 L30.14 29.99 L30.12 27.84 L30.3 26.77 L30.44 26.23 L31.09 24.79 L31.7 24 L33.21 22.72 L35.48 21.88 L36.44 21.85 Z"/><path d="M21 5.12 V37.24 M13.08 37.24 H28.92"/><path d="M9.12 11.28 H32.88"/><path d="M3.84 24.92 H14.4"/><path d="M36.91 21.68 L32.88 11.28 L27.6 24.92 L27.64 25.8 L27.76 26.61 L27.95 27.36 L28.21 28.04 L28.52 28.65 L28.99 29.32 L29.41 29.79 L30 30.28 M27.6 24.92 L30.79 24.92"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9.12 11.28 L3.84 24.92 C3.84 33.28 14.4 33.28 14.4 24.92 Z"/><path class="b" d="M32.88 11.28 L27.6 24.92 C27.6 33.28 38.16 33.28 38.16 24.92 Z"/><path class="i" d="M21 5.12 V37.24"/><path class="i" d="M13.08 37.24 H28.92"/><path class="i" d="M9.12 11.28 H32.88"/><path class="ko i" d="M3.84 24.92 H14.4"/><path class="ko i" d="M27.6 24.92 H38.16"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9.12 11.28 L3.84 24.92 C3.84 33.28 14.4 33.28 14.4 24.92 Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M32.88 11.28 L27.6 24.92 C27.6 33.28 38.16 33.28 38.16 24.92 Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M21 5.12 V37.24" fill="none" stroke="#FFBE2E"/><path d="M13.08 37.24 H28.92" fill="none" stroke="#FFBE2E"/><path d="M9.12 11.28 H32.88" fill="none" stroke="#FFBE2E"/><path d="M3.84 24.92 H14.4" fill="none" stroke="#fff"/><path d="M27.6 24.92 H38.16" fill="none" stroke="#fff"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FF5263"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "clink", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
