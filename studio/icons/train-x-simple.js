// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "train-x-simple",
  label: "Train x simple",
  group: "Rides",
  story: "Train pulls in, x shakes no",
  color: "#2DB36F",
  accent: "#FF5263",
  body: "metal",
  size: 5,
  simple: "train-x",
  line: `<g data-part="base"><path class="s n" d="M25.19 32.84 L14.84 32.84 L13.88 32.76 L12.94 32.54 L12.04 32.17 L11.22 31.66 L10.16 30.68 L9.59 29.9 L9.15 29.04 L8.85 28.12 L8.7 27.16 L8.7 10.36 L8.85 9.4 L9.15 8.48 L9.59 7.62 L10.16 6.84 L10.84 6.16 L12.04 5.35 L12.94 4.98 L14.36 4.7 L27.16 4.68 L28.12 4.76 L29.06 4.98 L30.38 5.59 L31.16 6.16 L31.84 6.84 L32.65 8.04 L33.15 9.4 L33.32 10.84 L33.32 25.2 L32.87 25.29 L32.32 25.17 L31.28 25.18 L29.67 25.37 L28.23 26.02 L27.37 26.63 L26.62 27.38 L26.01 28.24 L25.37 29.68 L25.21 30.76 L25.16 32.33 Z"/><path d="M25.19 32.84 L14.84 32.84 L13.61 32.72 L12.43 32.35 L11.76 32.01 L11.14 31.6 L10.23 30.76 L9.51 29.76 L9.17 29.09 L8.92 28.39 L8.76 27.67 L8.68 26.93 L8.68 10.59 L8.8 9.61 L9.17 8.43 L9.77 7.34 L10.57 6.4 L11.34 5.77 L12.43 5.17 L13.61 4.8 L14.84 4.68 L27.66 4.7 L28.63 4.86 L29.57 5.17 L30.24 5.51 L31.06 6.07 L31.93 6.94 L32.61 7.98 L33.08 9.13 L33.28 10.1 L33.32 10.84 L33.32 25.2"/><circle class="pt" cx="15.72" cy="26.24" r="2.4"/><circle class="pt" cx="26.28" cy="26.24" r="2.4"/><path d="M8.68 19.2 h24.64"/><path d="M13.52 32.84 L10 38.12"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M14.84 4.68 H27.16 A6.16 6.16 0 0 1 33.32 10.84 V26.68 A6.16 6.16 0 0 1 27.16 32.84 H14.84 A6.16 6.16 0 0 1 8.68 26.68 V10.84 A6.16 6.16 0 0 1 14.84 4.68 Z"/><path class="i" d="M13.52 32.84 l-3.52 5.28"/><path class="i" d="M28.48 32.84 l3.52 5.28"/><circle class="ko pt" cx="15.72" cy="26.24" r="2.4"/><circle class="ko pt" cx="26.28" cy="26.24" r="2.4"/><path class="ko i" d="M8.68 19.2 h24.64"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M14.84 4.68 H27.16 A6.16 6.16 0 0 1 33.32 10.84 V26.68 A6.16 6.16 0 0 1 27.16 32.84 H14.84 A6.16 6.16 0 0 1 8.68 26.68 V10.84 A6.16 6.16 0 0 1 14.84 4.68 Z" fill="#2DB36F" stroke="#2DB36F"/><path d="M13.52 32.84 l-3.52 5.28" fill="none" stroke="#2DB36F"/><path d="M28.48 32.84 l3.52 5.28" fill="none" stroke="#2DB36F"/><circle cx="15.72" cy="26.24" r="2.4" fill="#fff"/><circle cx="26.28" cy="26.24" r="2.4" fill="#fff"/><path d="M8.68 19.2 h24.64" fill="none" stroke="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -1.8], hold: 50, sfx: "train", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
