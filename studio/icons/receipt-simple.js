// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "receipt-simple",
  label: "Receipt simple",
  group: "Front desk",
  story: "Bottom strip tears off",
  color: "#14B8A6",
  simple: "receipt",
  line: `<g data-part="receipt"><g data-part="top"><path class="s" d="M10 28V6l4.7 3.5 4.6-3.5 4.7 3.5 4.7-3.5 4.6 3.5L38 6v22"/><path d="M18 20h12"/></g><g data-part="stub"><path class="s" d="M10 28v14l4.7-3.5 4.6 3.5 4.7-3.5 4.7 3.5 4.6-3.5L38 42V28"/><path d="M18 28.5h8"/></g></g>`,
  glyph: `<g data-part="receipt"><g data-part="top"><path class="b" d="M10 28V6l4.7 3.5 4.6-3.5 4.7 3.5 4.7-3.5 4.6 3.5L38 6v22"/><path class="ko i" d="M18 20h12"/></g><g data-part="stub"><path class="b" d="M10 28v14l4.7-3.5 4.6 3.5 4.7-3.5 4.7 3.5 4.6-3.5L38 42V28"/><path class="ko i" d="M18 28.5h8"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="receipt"><g data-part="top"><path d="M10 28V6l4.7 3.5 4.6-3.5 4.7 3.5 4.7-3.5 4.6 3.5L38 6v22" fill="#14B8A6" stroke="#14B8A6"/><path d="M18 20h12" fill="none" stroke="#fff"/></g><g data-part="stub"><path d="M10 28v14l4.7-3.5 4.6 3.5 4.7-3.5 4.7 3.5 4.6-3.5L38 42V28" fill="#14B8A6" stroke="#14B8A6"/><path d="M18 28.5h8" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {receipt: null, top: "receipt", stub: "receipt"},
  motion: [{verb: "tear", a: "top", b: "stub", whole: "receipt", hingeA: [10, 28], hingeB: [10, 28], angleA: -4, angleB: 5, driftB: [0.3, 0.3]}],
};
