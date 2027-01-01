// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "scales-justice-simple",
  label: "Scales of justice simple",
  group: "Money",
  story: "Swings",
  color: "#FFBE2E",
  accent: "#FF8A3D",
  body: "metal",
  size: 1.4,
  simple: "scales-justice",
  line: `<g data-part="beam"><g data-part="pans"><path class="s" d="M37.5 12.5 L31.5 28 C31.5 37.5 43.5 37.5 43.5 28 Z"/><path class="s" d="M10.5 12.5 L4.5 28 C4.5 37.5 16.5 37.5 16.5 28 Z"/><path d="M4.5 28 H16.5"/><path d="M31.5 28 H43.5"/></g><path d="M10.5 12.5 H37.5"/></g><path d="M24 5.5 V42 M15 42 H33"/>`,
  glyph: `<g data-part="beam"><g data-part="pans"><path class="b" d="M37.5 12.5 L31.5 28 C31.5 37.5 43.5 37.5 43.5 28 Z"/><path class="b" d="M10.5 12.5 L4.5 28 C4.5 37.5 16.5 37.5 16.5 28 Z"/><path class="ko i" d="M4.5 28 H16.5"/><path class="ko i" d="M31.5 28 H43.5"/></g><path class="i" d="M10.5 12.5 H37.5"/></g><path class="i" d="M24 5.5 V42"/><path class="i" d="M15 42 H33"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="beam"><g data-part="pans"><path d="M37.5 12.5 L31.5 28 C31.5 37.5 43.5 37.5 43.5 28 Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M10.5 12.5 L4.5 28 C4.5 37.5 16.5 37.5 16.5 28 Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M4.5 28 H16.5" fill="none" stroke="#fff"/><path d="M31.5 28 H43.5" fill="none" stroke="#fff"/></g><path d="M10.5 12.5 H37.5" fill="none" stroke="#FFBE2E"/></g><path d="M24 5.5 V42" fill="none" stroke="#FFBE2E"/><path d="M15 42 H33" fill="none" stroke="#FFBE2E"/></g></svg>`,
  parts: {beam: null, pans: "beam"},
  motion: [{verb: "ring", part: "beam", pivot: [24, 12.5], amp: 5, cycles: 2, tone: "none", sfx: "clink"}],
};
