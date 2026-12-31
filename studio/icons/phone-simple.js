// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "phone-simple",
  label: "Desk phone simple",
  group: "Room",
  story: "Handset rattles: ring-ring",
  color: "#FF6B6B",
  simple: "phone",
  line: `<g data-part="handset"><path class="s" d="M17 7l4 9.5-5 4c2.3 5 6.5 9.2 11.5 11.5l4-5 9.5 4v6a4.5 4.5 0 0 1-4.8 4.5C19.5 40.5 7.5 28.5 6 11.8A4.5 4.5 0 0 1 10.5 7Z"/></g>`,
  glyph: `<g data-part="handset"><path class="b" d="M17 7l4 9.5-5 4c2.3 5 6.5 9.2 11.5 11.5l4-5 9.5 4v6a4.5 4.5 0 0 1-4.8 4.5C19.5 40.5 7.5 28.5 6 11.8A4.5 4.5 0 0 1 10.5 7Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="handset"><path d="M17 7l4 9.5-5 4c2.3 5 6.5 9.2 11.5 11.5l4-5 9.5 4v6a4.5 4.5 0 0 1-4.8 4.5C19.5 40.5 7.5 28.5 6 11.8A4.5 4.5 0 0 1 10.5 7Z" fill="#FF6B6B" stroke="#FF6B6B"/></g></g></svg>`,
  parts: {handset: null},
  motion: [{verb: "ring", part: "handset", pivot: [24, 24], style: "rattle", amp: 7, tone: "phone", sfx: "phone-ring"}],
};
