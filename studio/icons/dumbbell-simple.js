// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "dumbbell-simple",
  label: "Dumbbell simple",
  group: "Spa & wellness",
  story: "Heave! Lifts up and lands with a thud",
  color: "#4F6BFF",
  simple: "dumbbell",
  line: `<g data-part="bell"><path class="liq" d="M14 12.5v23 M34 12.5v23 M7 18v12 M41 18v12 M14 24h20"/></g>`,
  glyph: `<g data-part="bell"><path class="i o" d="M14 12.5v23"/><path class="i o" d="M34 12.5v23"/><path class="i o" d="M7 18v12"/><path class="i o" d="M41 18v12"/><path class="i o" d="M14 24h20"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bell"><path d="M14 12.5v23" fill="none" stroke="#4F6BFF" stroke-width="4.8"/><path d="M34 12.5v23" fill="none" stroke="#4F6BFF" stroke-width="4.8"/><path d="M7 18v12" fill="none" stroke="#4F6BFF" stroke-width="4.8"/><path d="M41 18v12" fill="none" stroke="#4F6BFF" stroke-width="4.8"/><path d="M14 24h20" fill="none" stroke="#4F6BFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {bell: null},
  motion: [{verb: "slide", part: "bell", by: [0, -7], hold: 260, material: "drawer"}],
};
