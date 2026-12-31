// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "peso-sign-simple",
  label: "Peso sign simple",
  group: "Currencies",
  story: "Jingles in the tin",
  color: "#FFA51F",
  body: "ui",
  size: 0.35,
  simple: "peso-sign",
  line: `<g data-part="sign"><path class="liq" d="M14 43 L14 6.4 L23.36 6.4 Q24 6.4 24.64 6.42 Q25.29 6.44 25.91 6.6 L26.91 6.86 Q28.53 7.27 29.93 8.19 Q31.33 9.11 32.35 10.44 Q33.38 11.76 33.92 13.34 Q34.46 14.93 34.46 16.6 Q34.46 18.27 33.92 19.86 Q33.38 21.44 32.35 22.76 Q31.33 24.09 29.93 25.01 Q28.53 25.93 26.91 26.34 Q25.29 26.76 23.62 26.77 L14.6 26.8 M5.4 13 L43 13 M5.4 21 L43 21"/></g>`,
  glyph: `<g data-part="sign"><path class="i o" d="M14 43 L14 6.4 L23.36 6.4 Q24 6.4 24.64 6.42 Q25.29 6.44 25.91 6.6 L26.91 6.86 Q28.53 7.27 29.93 8.19 Q31.33 9.11 32.35 10.44 Q33.38 11.76 33.92 13.34 Q34.46 14.93 34.46 16.6 Q34.46 18.27 33.92 19.86 Q33.38 21.44 32.35 22.76 Q31.33 24.09 29.93 25.01 Q28.53 25.93 26.91 26.34 Q25.29 26.76 23.62 26.77 L14.6 26.8"/><path class="i o" d="M5.4 13 L43 13"/><path class="i o" d="M5.4 21 L43 21"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M14 43 L14 6.4 L23.36 6.4 Q24 6.4 24.64 6.42 Q25.29 6.44 25.91 6.6 L26.91 6.86 Q28.53 7.27 29.93 8.19 Q31.33 9.11 32.35 10.44 Q33.38 11.76 33.92 13.34 Q34.46 14.93 34.46 16.6 Q34.46 18.27 33.92 19.86 Q33.38 21.44 32.35 22.76 Q31.33 24.09 29.93 25.01 Q28.53 25.93 26.91 26.34 Q25.29 26.76 23.62 26.77 L14.6 26.8" fill="none" stroke="#FFA51F" stroke-width="4.8"/><path d="M5.4 13 L43 13" fill="none" stroke="#FFA51F" stroke-width="4.8"/><path d="M5.4 21 L43 21" fill="none" stroke="#FFA51F" stroke-width="4.8"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{part: "sign", verb: "ring", pivot: [24, 24], amp: 12, cycles: 2, tone: "none", sfx: "jingle"}],
};
