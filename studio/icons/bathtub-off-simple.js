// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bathtub-off-simple",
  label: "Bathtub off simple",
  group: "Room & key actions",
  story: "Water laps, line strikes it out",
  color: "#FF9F43",
  accent: "#FF5263",
  body: "ceramic",
  size: 2.4,
  simple: "bathtub-off",
  line: `<g data-part="base"><path class="s" d="M7.5 25 L7.53 30.25 L7.71 31.48 L8.04 32.67 L8.43 33.59 L8.77 34.25 L9.62 35.48 L10.64 36.56 L11.22 37.04 L12.04 37.6 L12.91 38.07 L14.06 38.54 L15.02 38.79 L16.25 38.97 L29.75 39"/><path d="M4.5 25 L15.75 25 M34.25 25 L43.5 25 M40.34 31.23 L40.5 29.75 L40.5 25 M14 39 L12.5 43"/><path d="M10.5 25 L10.5 19.75 M14.66 5.47 L15.39 5.32 L16.13 5.25 L16.87 5.28 L17.36 5.36 L17.84 5.47 L18.54 5.72 L19.2 6.06 L19.81 6.48 L20.18 6.81 L20.69 7.35 L21.12 7.95 L21.37 8.38 L21.66 9.06 L21.81 9.53 L21.95 10.26 L22 11"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M7.5 25 V29.5 A9.5 9.5 0 0 0 17 39 H31 A9.5 9.5 0 0 0 40.5 29.5 V25"/><path class="i" d="M14 39 L12.5 43"/><path class="i" d="M34 39 L35.5 43"/><path class="i" d="M10.5 25 V11 A5.75 5.75 0 0 1 22 11"/><path class="ko i" d="M4.5 25 H43.5"/><circle class="pt" cx="22" cy="17.6" r="2.4"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M7.5 25 V29.5 A9.5 9.5 0 0 0 17 39 H31 A9.5 9.5 0 0 0 40.5 29.5 V25" fill="#FF9F43" stroke="#FF9F43"/><path d="M14 39 L12.5 43" fill="none" stroke="#FF9F43"/><path d="M34 39 L35.5 43" fill="none" stroke="#FF9F43"/><path d="M10.5 25 V11 A5.75 5.75 0 0 1 22 11" fill="none" stroke="#FF9F43"/><path d="M4.5 25 H43.5" fill="none" stroke="#fff"/><circle cx="22" cy="17.6" r="2.4" fill="#FF9F43"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 4, cycles: 1, tone: "none", sfx: "bubble", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
