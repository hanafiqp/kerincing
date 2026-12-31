// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "kettle-simple",
  label: "Kettle simple",
  group: "Food & drink",
  story: "Shakes",
  color: "#E04F9B",
  simple: "kettle",
  line: `<path class="s" d="M6 37.5 C6 26.5 12 20.5 21 20.5 C30 20.5 36 26.5 36 37.5 A4 4 0 0 1 32 41.5 H10 A4 4 0 0 1 6 37.5 Z"/><path class="s" d="M9.6 25.2 C5.5 0.5 36.5 0.5 32.4 25.2"/><path d="M35.5 34 C40.5 33 38.5 25 43.5 23.5"/><g data-part="lid"><path d="M21 20.5 V15"/></g>`,
  glyph: `<path class="b" d="M6 37.5 C6 26.5 12 20.5 21 20.5 C30 20.5 36 26.5 36 37.5 A4 4 0 0 1 32 41.5 H10 A4 4 0 0 1 6 37.5 Z"/><path class="b" d="M9.6 25.2 C5.5 0.5 36.5 0.5 32.4 25.2"/><path class="i" d="M35.5 34 C40.5 33 38.5 25 43.5 23.5"/><g data-part="lid"><path class="ko i" d="M21 20.5 V15"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 37.5 C6 26.5 12 20.5 21 20.5 C30 20.5 36 26.5 36 37.5 A4 4 0 0 1 32 41.5 H10 A4 4 0 0 1 6 37.5 Z" fill="#E04F9B" stroke="#E04F9B"/><path d="M9.6 25.2 C5.5 0.5 36.5 0.5 32.4 25.2" fill="#E04F9B" stroke="#E04F9B"/><path d="M35.5 34 C40.5 33 38.5 25 43.5 23.5" fill="none" stroke="#E04F9B"/><g data-part="lid"><path d="M21 20.5 V15" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {lid: null},
  motion: [{verb: "ring", part: "lid", pivot: [21, 20.5], style: "rattle", amp: 10, tone: "phone", sfx: "bubble"}],
};
