// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "lira-sign-simple",
  label: "Lira sign simple",
  group: "Currencies",
  story: "Hops and clinks",
  color: "#E0485B",
  body: "ui",
  size: 0.35,
  simple: "lira-sign",
  line: `<g data-part="sign"><path class="liq" d="M18 5 L18 41.6 L21.51 41.6 Q22 41.6 22.48 41.47 L22.95 41.34 L24.3 40.99 Q25.64 40.64 26.91 40.07 Q28.18 39.5 29.34 38.74 Q30.5 37.97 31.51 37.03 Q32.53 36.09 33.39 34.99 Q34.24 33.89 34.9 32.67 Q35.56 31.45 36.01 30.13 Q36.47 28.82 36.7 27.45 L36.94 26.08 M8.4 22.4 L31 12 M8.4 31 L31 20.6"/></g>`,
  glyph: `<g data-part="sign"><path class="i o" d="M18 5 L18 41.6 L21.51 41.6 Q22 41.6 22.48 41.47 L22.95 41.34 L24.3 40.99 Q25.64 40.64 26.91 40.07 Q28.18 39.5 29.34 38.74 Q30.5 37.97 31.51 37.03 Q32.53 36.09 33.39 34.99 Q34.24 33.89 34.9 32.67 Q35.56 31.45 36.01 30.13 Q36.47 28.82 36.7 27.45 L36.94 26.08"/><path class="i o" d="M8.4 22.4 L31 12"/><path class="i o" d="M8.4 31 L31 20.6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M18 5 L18 41.6 L21.51 41.6 Q22 41.6 22.48 41.47 L22.95 41.34 L24.3 40.99 Q25.64 40.64 26.91 40.07 Q28.18 39.5 29.34 38.74 Q30.5 37.97 31.51 37.03 Q32.53 36.09 33.39 34.99 Q34.24 33.89 34.9 32.67 Q35.56 31.45 36.01 30.13 Q36.47 28.82 36.7 27.45 L36.94 26.08" fill="none" stroke="#E0485B" stroke-width="4.8"/><path d="M8.4 22.4 L31 12" fill="none" stroke="#E0485B" stroke-width="4.8"/><path d="M8.4 31 L31 20.6" fill="none" stroke="#E0485B" stroke-width="4.8"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{part: "sign", verb: "slide", by: [0, -4], hold: 40, sfx: "clink"}],
};
