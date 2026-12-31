// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "eye-closed-simple",
  label: "Hide (eye closed) simple",
  group: "Security",
  story: "Closed eye peeks open, shuts again",
  color: "#0EA5E9",
  simple: "eye-closed",
  line: `<g data-part="lid"><path class="liq" d="M5 15c4.5 7 11 10.5 19 10.5s14.5-3.5 19-10.5 M24 25.5V33 M11.8 22 8 28 M36.2 22 40 28"/></g>`,
  glyph: `<g data-part="lid"><path class="i o" d="M5 15c4.5 7 11 10.5 19 10.5s14.5-3.5 19-10.5"/><path class="i o" d="M24 25.5V33"/><path class="i o" d="M11.8 22 8 28"/><path class="i o" d="M36.2 22 40 28"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="lid"><path d="M5 15c4.5 7 11 10.5 19 10.5s14.5-3.5 19-10.5" fill="none" stroke="#0EA5E9" stroke-width="4.8"/><path d="M24 25.5V33" fill="none" stroke="#0EA5E9" stroke-width="4.8"/><path d="M11.8 22 8 28" fill="none" stroke="#0EA5E9" stroke-width="4.8"/><path d="M36.2 22 40 28" fill="none" stroke="#0EA5E9" stroke-width="4.8"/></g></g></svg>`,
  parts: {lid: null},
  motion: [{verb: "open", part: "lid", hinge: [24, 22], mode: "fold", fold: -0.8, hold: 320, material: "leather"}],
};
