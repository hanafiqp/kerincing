// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "zoom-in-simple",
  label: "Zoom in simple",
  group: "Arrows & navigation",
  story: "Lens swells, plus pops bigger",
  color: "#3CCB6C",
  accent: "#2F9BFF",
  simple: "zoom-in",
  line: `<g data-part="lens"><path class="s" d="M35.5 21 A14.5 14.5 0 0 1 21 35.5 A14.5 14.5 0 0 1 6.5 21 A14.5 14.5 0 0 1 21 6.5 A14.5 14.5 0 0 1 35.5 21 Z"/><path d="M31.5 31.5 L42 42"/><g data-part="sign"><path d="M21 14.5 V27.5 M14.5 21 H27.5"/></g></g>`,
  glyph: `<g data-part="lens"><path class="b" d="M35.5 21 A14.5 14.5 0 0 1 21 35.5 A14.5 14.5 0 0 1 6.5 21 A14.5 14.5 0 0 1 21 6.5 A14.5 14.5 0 0 1 35.5 21 Z"/><path class="i" d="M31.5 31.5 L42 42"/><g data-part="sign"><path class="ko i" d="M21 14.5 V27.5"/><path class="ko i" d="M14.5 21 H27.5"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="lens"><path d="M35.5 21 A14.5 14.5 0 0 1 21 35.5 A14.5 14.5 0 0 1 6.5 21 A14.5 14.5 0 0 1 21 6.5 A14.5 14.5 0 0 1 35.5 21 Z" fill="#3CCB6C" stroke="#3CCB6C"/><path d="M31.5 31.5 L42 42" fill="none" stroke="#3CCB6C"/><g data-part="sign"><path d="M21 14.5 V27.5" fill="none" stroke="#fff"/><path d="M14.5 21 H27.5" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {lens: null, sign: "lens"},
  motion: [{verb: "pop", part: "lens", scale: 1.08, tone: "pop", sfx: "grow"}, {verb: "pop", part: "sign", scale: 1.2, tone: "none", delay: 60}],
};
