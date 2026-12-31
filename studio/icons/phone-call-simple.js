// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "phone-call-simple",
  label: "Phone call simple",
  group: "Communication",
  story: "Handset rattles, call waves ring out",
  color: "#22C55E",
  simple: "phone-call",
  line: `<g data-part="handset"><path class="s" d="M16 9 L20 18.5 L15 22.5 C17.3 27.5 21.5 31.7 26.5 34 L30.5 29 L40 33 L40 39 C40 41.6 37.8 43.7 35.2 43.5 C18.5 42.5 6.5 30.5 5 13.8 C4.8 11.2 6.9 9 9.5 9 Z"/></g><g data-part="w1"><path d="M28 14 C31.8 14.8 34.2 17.2 35 21"/></g><g data-part="w2"><path d="M28 5 C36.8 6 43 12.2 44 21"/></g>`,
  glyph: `<g data-part="handset"><path class="b" d="M16 9 L20 18.5 L15 22.5 C17.3 27.5 21.5 31.7 26.5 34 L30.5 29 L40 33 L40 39 C40 41.6 37.8 43.7 35.2 43.5 C18.5 42.5 6.5 30.5 5 13.8 C4.8 11.2 6.9 9 9.5 9 Z"/></g><g data-part="w1"><path class="i" d="M28 14 C31.8 14.8 34.2 17.2 35 21"/></g><g data-part="w2"><path class="i" d="M28 5 C36.8 6 43 12.2 44 21"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="handset"><path d="M16 9 L20 18.5 L15 22.5 C17.3 27.5 21.5 31.7 26.5 34 L30.5 29 L40 33 L40 39 C40 41.6 37.8 43.7 35.2 43.5 C18.5 42.5 6.5 30.5 5 13.8 C4.8 11.2 6.9 9 9.5 9 Z" fill="#22C55E" stroke="#22C55E"/></g><g data-part="w1"><path d="M28 14 C31.8 14.8 34.2 17.2 35 21" fill="none" stroke="#22C55E"/></g><g data-part="w2"><path d="M28 5 C36.8 6 43 12.2 44 21" fill="none" stroke="#22C55E"/></g></g></svg>`,
  parts: {handset: null, w1: null, w2: null},
  motion: [{verb: "ring", sfx: "phone-ring", part: "handset", pivot: [22.5, 25], style: "rattle", amp: 7, tone: "phone"}, {verb: "light", sfx: "none", sequence: ["w1", "w2"], fill: true, hold: 420, tone: "none"}],
};
