// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "zoom-out-simple",
  label: "Zoom out simple",
  group: "Arrows & navigation",
  story: "Lens shrinks, minus squeezes in",
  color: "#F2545B",
  accent: "#FFB020",
  simple: "zoom-out",
  line: `<g data-part="lens"><path class="s" d="M35.5 21 A14.5 14.5 0 0 1 21 35.5 A14.5 14.5 0 0 1 6.5 21 A14.5 14.5 0 0 1 21 6.5 A14.5 14.5 0 0 1 35.5 21 Z"/><path d="M31.5 31.5 L42 42"/><g data-part="sign"><path d="M14.5 21 H27.5"/></g></g>`,
  glyph: `<g data-part="lens"><path class="b" d="M35.5 21 A14.5 14.5 0 0 1 21 35.5 A14.5 14.5 0 0 1 6.5 21 A14.5 14.5 0 0 1 21 6.5 A14.5 14.5 0 0 1 35.5 21 Z"/><path class="i" d="M31.5 31.5 L42 42"/><g data-part="sign"><path class="ko i" d="M14.5 21 H27.5"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="lens"><path d="M35.5 21 A14.5 14.5 0 0 1 21 35.5 A14.5 14.5 0 0 1 6.5 21 A14.5 14.5 0 0 1 21 6.5 A14.5 14.5 0 0 1 35.5 21 Z" fill="#F2545B" stroke="#F2545B"/><path d="M31.5 31.5 L42 42" fill="none" stroke="#F2545B"/><g data-part="sign"><path d="M14.5 21 H27.5" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {lens: null, sign: "lens"},
  motion: [{verb: "pop", part: "lens", scale: 0.84, tone: "none", sfx: "shrink"}, {verb: "pop", part: "sign", scale: 0.7, tone: "none", delay: 60}],
};
