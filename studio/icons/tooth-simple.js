// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tooth-simple",
  label: "Tooth simple",
  group: "Health",
  story: "Tooth wiggles, a sparkle pops",
  color: "#22C7C7",
  simple: "tooth",
  line: `<g data-part="tooth"><path class="s" d="M24 10.5 C18.5 5.5 8 5.5 8 16 C8 24 12.3 26 13.2 34 C13.8 39 15 42.5 17.5 42.5 C21.5 42.5 19.5 30.5 24 30.5 C28.5 30.5 26.5 42.5 30.5 42.5 C33 42.5 34.2 39 34.8 34 C35.7 26 40 24 40 16 C40 5.5 29.5 5.5 24 10.5 Z"/></g>`,
  glyph: `<g data-part="tooth"><path class="b" d="M24 10.5 C18.5 5.5 8 5.5 8 16 C8 24 12.3 26 13.2 34 C13.8 39 15 42.5 17.5 42.5 C21.5 42.5 19.5 30.5 24 30.5 C28.5 30.5 26.5 42.5 30.5 42.5 C33 42.5 34.2 39 34.8 34 C35.7 26 40 24 40 16 C40 5.5 29.5 5.5 24 10.5 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="tooth"><path d="M24 10.5 C18.5 5.5 8 5.5 8 16 C8 24 12.3 26 13.2 34 C13.8 39 15 42.5 17.5 42.5 C21.5 42.5 19.5 30.5 24 30.5 C28.5 30.5 26.5 42.5 30.5 42.5 C33 42.5 34.2 39 34.8 34 C35.7 26 40 24 40 16 C40 5.5 29.5 5.5 24 10.5 Z" fill="#22C7C7" stroke="#22C7C7"/></g></g></svg>`,
  parts: {tooth: null},
  motion: [{verb: "ring", part: "tooth", pivot: [24, 43], style: "swing", amp: 7, cycles: 2, tone: "none", sfx: "sparkle"}],
};
