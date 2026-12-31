// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "phone-outgoing-simple",
  label: "Phone outgoing simple",
  group: "Calls & calendar",
  story: "Handset rattles, arrow darts",
  color: "#22C55E",
  accent: "#16B8C4",
  body: "plastic",
  size: 0.7,
  simple: "phone-outgoing",
  line: `<g data-part="handset"><path class="s" d="M16 9 L20 18.5 L15 22.5 C17.3 27.5 21.5 31.7 26.5 34 L30.5 29 L40 33 L40 39 C40 41.6 37.8 43.7 35.2 43.5 C18.5 42.5 6.5 30.5 5 13.8 C4.8 11.2 6.9 9 9.5 9 Z"/></g><g data-part="mark"><path class="liq" d="M29 19 L42.5 5.5 M32 5.5 H42.5 V16"/></g>`,
  glyph: `<g data-part="handset"><path class="b" d="M16 9 L20 18.5 L15 22.5 C17.3 27.5 21.5 31.7 26.5 34 L30.5 29 L40 33 L40 39 C40 41.6 37.8 43.7 35.2 43.5 C18.5 42.5 6.5 30.5 5 13.8 C4.8 11.2 6.9 9 9.5 9 Z"/></g><g data-part="mark"><path class="i" d="M29 19 L42.5 5.5"/><path class="i" d="M32 5.5 H42.5 V16"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="handset"><path d="M16 9 L20 18.5 L15 22.5 C17.3 27.5 21.5 31.7 26.5 34 L30.5 29 L40 33 L40 39 C40 41.6 37.8 43.7 35.2 43.5 C18.5 42.5 6.5 30.5 5 13.8 C4.8 11.2 6.9 9 9.5 9 Z" fill="#22C55E" stroke="#22C55E"/></g><g data-part="mark"><path d="M29 19 L42.5 5.5" fill="none" stroke="#16B8C4"/><path d="M32 5.5 H42.5 V16" fill="none" stroke="#16B8C4"/></g></g></svg>`,
  parts: {handset: null, mark: null},
  motion: [{verb: "ring", part: "handset", pivot: [20, 28], style: "rattle", amp: 7, cycles: 3, tone: "none", sfx: "phone-ring"}, {part: "mark", verb: "slide", by: [2.4, -2.4], hold: 70, sfx: "rise", delay: 150}],
};
