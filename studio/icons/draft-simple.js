// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "draft-simple",
  label: "Draft simple",
  group: "Files & documents",
  story: "Pencil scribbles a rough line",
  color: "#B197FC",
  simple: "draft",
  line: `<path class="liq" d="M13 4.5 L11.25 4.51 L10.52 4.6 L10.05 4.72 L9.36 4.98 L8.93 5.21 L8.52 5.48 L7.96 5.96 L7.48 6.52 L7.21 6.93 L6.88 7.59 L6.72 8.05 L6.6 8.52 L6.51 9.25 L6.5 11 M6.5 18.5 L6.5 27 M6.5 34.5 L6.51 36.25 L6.6 36.98 L6.72 37.45 L6.88 37.91 L7.21 38.57 L7.63 39.17 L7.96 39.54 L8.52 40.02 L8.93 40.29 L9.59 40.62 L10.05 40.78 L10.52 40.9 L11.25 40.99 L13 41 M20 4.5 L25 4.5 L36.5 16 L36.5 18 M24.5 5 L24.5 16.5 L36 16.5"/><g data-part="pencil"><path class="liq" d="M39.2 24 L44 28.8 L30.5 42.3 L24.7 43.5 L25.8 37.4 Z"/></g>`,
  glyph: `<path class="gap b" d="M39.2 24 L44 28.8 L30.5 42.3 L24.7 43.5 L25.8 37.4 Z"/><path class="i o" d="M13 4.5 H11.5 A5 5 0 0 0 6.5 9.5 V11"/><path class="i o" d="M6.5 18.5 V27"/><path class="i o" d="M6.5 34.5 V36 A5 5 0 0 0 11.5 41 H13"/><path class="i o" d="M20 4.5 H25 L36.5 16 V21"/><path class="i o" d="M24.5 5 V16.5 H36"/><g data-part="pencil"><path class="i o" d="M39.2 24 L44 28.8 L30.5 42.3 L24.7 43.5 L25.8 37.4 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M39.2 24 L44 28.8 L30.5 42.3 L24.7 43.5 L25.8 37.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M13 4.5 H11.5 A5 5 0 0 0 6.5 9.5 V11" fill="none" stroke="#B197FC" stroke-width="4.8"/><path d="M6.5 18.5 V27" fill="none" stroke="#B197FC" stroke-width="4.8"/><path d="M6.5 34.5 V36 A5 5 0 0 0 11.5 41 H13" fill="none" stroke="#B197FC" stroke-width="4.8"/><path d="M20 4.5 H25 L36.5 16 V21" fill="none" stroke="#B197FC" stroke-width="4.8"/><path d="M24.5 5 V16.5 H36" fill="none" stroke="#B197FC" stroke-width="4.8"/><g data-part="pencil"><path d="M39.2 24 L44 28.8 L30.5 42.3 L24.7 43.5 L25.8 37.4 Z" fill="none" stroke="#B197FC" stroke-width="4.8"/></g></g></svg>`,
  parts: {pencil: null},
  motion: [{verb: "ring", part: "pencil", pivot: [24.7, 43.5], amp: 9, cycles: 2, tone: "none", sfx: "rasp"}],
};
