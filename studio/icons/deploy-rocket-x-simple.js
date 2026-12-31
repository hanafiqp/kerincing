// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "deploy-rocket-x-simple",
  label: "Deploy rocket x simple",
  group: "Everyday actions",
  story: "Rocket lifts, x shakes no",
  color: "#FF6B5B",
  accent: "#FFC83D",
  body: "metal",
  size: 3,
  simple: "deploy-rocket-x",
  line: `<g data-part="base"><path class="s n" d="M24.99 29.32 L13.52 29.32 L13.56 19.04 L13.84 16.65 L14.37 14.37 L14.83 13.06 L15.38 11.79 L16.04 10.56 L16.8 9.37 L17.68 8.24 L18.67 7.15 L19.78 6.11 L21 5.12 L22.22 6.11 L23.67 7.51 L24.62 8.61 L25.72 10.16 L26.41 11.37 L27.17 13.06 L27.63 14.37 L28.08 16.19 L28.3 17.59 L28.46 19.53 L28.48 25.41 L28.41 26.01 L28.19 26.06 L27.71 26.46 L27.49 26.52 L26.6 27.4 L26.54 27.62 L26 28.25 L25.96 28.48 L25.71 28.81 L25.56 29.2 Z"/><path d="M25.24 29.32 L13.52 29.32 L13.53 19.78 L13.67 17.83 L13.97 15.96 L14.24 14.82 L14.59 13.71 L15 12.63 L15.48 11.58 L16.04 10.56 L16.67 9.57 L17.38 8.61 L18 7.87 L19.39 6.45 L21 5.12 L22.42 6.28 L23.84 7.69 L24.92 8.99 L25.96 10.56 L26.72 11.99 L27.34 13.49 L27.82 15.04 L28.16 16.65 L28.36 18.07 L28.46 19.53 L28.48 25.65 M13.52 20.08 L5.16 27.56 L5.16 35.48 L13.52 29.32 M28.48 20.08 L36.84 27.56"/><circle class="pt" cx="21" cy="17.88" r="3"/><path d="M21 35.48 V38.56"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M21 5.12 C26.28 9.08 28.48 14.36 28.48 20.52 V29.32 H13.52 V20.52 C13.52 14.36 15.72 9.08 21 5.12 Z"/><path class="i" d="M13.52 20.08 L5.16 27.56 V35.48 L13.52 29.32"/><path class="i" d="M28.48 20.08 L36.84 27.56 V35.48 L28.48 29.32"/><path class="i" d="M21 35.48 V38.56"/><circle class="ko pt" cx="21" cy="17.88" r="3"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M21 5.12 C26.28 9.08 28.48 14.36 28.48 20.52 V29.32 H13.52 V20.52 C13.52 14.36 15.72 9.08 21 5.12 Z" fill="#FF6B5B" stroke="#FF6B5B"/><path d="M13.52 20.08 L5.16 27.56 V35.48 L13.52 29.32" fill="none" stroke="#FF6B5B"/><path d="M28.48 20.08 L36.84 27.56 V35.48 L28.48 29.32" fill="none" stroke="#FF6B5B"/><path d="M21 35.48 V38.56" fill="none" stroke="#FF6B5B"/><circle cx="21" cy="17.88" r="3" fill="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FFC83D"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [2, -2], hold: 50, sfx: "jet", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
