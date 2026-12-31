// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "pencil-edit-simple",
  label: "Edit simple",
  group: "Editing & text",
  story: "Sways",
  color: "#FFC234",
  accent: "#FF8FA8",
  simple: "pencil-edit",
  line: `<g data-part="pencil"><path class="s" d="M31.5 7.5 A4.6 4.6 0 0 1 38 7.5 L40.5 10 A4.6 4.6 0 0 1 40.5 16.5 L16.5 40.5 L6 42 L7.5 31.5 Z"/><path d="M27 12 L36 21"/></g>`,
  glyph: `<g data-part="pencil"><path class="b" d="M31.5 7.5 A4.6 4.6 0 0 1 38 7.5 L40.5 10 A4.6 4.6 0 0 1 40.5 16.5 L16.5 40.5 L6 42 L7.5 31.5 Z"/><path class="ko i" d="M27 12 L36 21"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="pencil"><path d="M31.5 7.5 A4.6 4.6 0 0 1 38 7.5 L40.5 10 A4.6 4.6 0 0 1 40.5 16.5 L16.5 40.5 L6 42 L7.5 31.5 Z" fill="#FFC234" stroke="#FFC234"/><path d="M27 12 L36 21" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {pencil: null},
  motion: [{verb: "ring", part: "pencil", pivot: [6, 42], style: "swing", amp: 6, cycles: 3, tone: "none", sfx: "rasp"}],
};
