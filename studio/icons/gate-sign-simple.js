// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "gate-sign-simple",
  label: "Gate sign simple",
  group: "Airport",
  story: "Sign sways, arrow nudges to the gate",
  color: "#FFD23F",
  simple: "gate-sign",
  line: `<g data-part="sign"><path class="s" d="M10 11 H38 A5 5 0 0 1 43 16 V35 A5 5 0 0 1 38 40 H10 A5 5 0 0 1 5 35 V16 A5 5 0 0 1 10 11 Z"/><path d="M13 4 V11 M35 4 V11"/><g data-part="arrow"><path d="M15 25.5 H33 M26 18.5 L33 25.5 L26 32.5"/></g></g>`,
  glyph: `<g data-part="sign"><path class="b" d="M10 11 H38 A5 5 0 0 1 43 16 V35 A5 5 0 0 1 38 40 H10 A5 5 0 0 1 5 35 V16 A5 5 0 0 1 10 11 Z"/><path class="i" d="M13 4 V11"/><path class="i" d="M35 4 V11"/><g data-part="arrow"><path class="ko i" d="M15 25.5 H33"/><path class="ko i" d="M26 18.5 L33 25.5 L26 32.5"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M10 11 H38 A5 5 0 0 1 43 16 V35 A5 5 0 0 1 38 40 H10 A5 5 0 0 1 5 35 V16 A5 5 0 0 1 10 11 Z" fill="#FFD23F" stroke="#FFD23F"/><path d="M13 4 V11" fill="none" stroke="#FFD23F"/><path d="M35 4 V11" fill="none" stroke="#FFD23F"/><g data-part="arrow"><path d="M15 25.5 H33" fill="none" stroke="#fff"/><path d="M26 18.5 L33 25.5 L26 32.5" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {sign: null, arrow: "sign"},
  motion: [{verb: "ring", part: "sign", pivot: [24, 4], style: "swing", amp: 5, cycles: 2, tone: "none"}, {verb: "slide", sfx: "success", part: "arrow", by: [2.5, 0], hold: 360, material: "none", delay: 80}],
};
