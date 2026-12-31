// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "sticky-notes-simple",
  label: "Sticky notes simple",
  group: "School & office",
  story: "Peels one off",
  color: "#FFBE2E",
  accent: "#FF5C93",
  body: "paper",
  size: 0.1,
  simple: "sticky-notes",
  line: `<g data-part="note"><path class="s" d="M18 13.5 H38 A5 5 0 0 1 43 18.5 V31.5 L31.5 43 H18 A5 5 0 0 1 13 38 V18.5 A5 5 0 0 1 18 13.5 Z"/><path d="M43 31.5 H35.5 A4 4 0 0 0 31.5 35.5 V43"/></g><g data-part="back"><path d="M32 5 H10 A5 5 0 0 0 5 10 V32"/></g>`,
  glyph: `<g data-part="note"><path class="b" d="M18 13.5 H38 A5 5 0 0 1 43 18.5 V31.5 L31.5 43 H18 A5 5 0 0 1 13 38 V18.5 A5 5 0 0 1 18 13.5 Z"/><path class="ko i" d="M43 31.5 H35.5 A4 4 0 0 0 31.5 35.5 V43"/></g><g data-part="back"><path class="i" d="M32 5 H10 A5 5 0 0 0 5 10 V32"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="note"><path d="M18 13.5 H38 A5 5 0 0 1 43 18.5 V31.5 L31.5 43 H18 A5 5 0 0 1 13 38 V18.5 A5 5 0 0 1 18 13.5 Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M43 31.5 H35.5 A4 4 0 0 0 31.5 35.5 V43" fill="none" stroke="#fff"/></g><g data-part="back"><path d="M32 5 H10 A5 5 0 0 0 5 10 V32" fill="none" stroke="#FFBE2E"/></g></g></svg>`,
  parts: {note: null, back: null},
  motion: [{verb: "ring", part: "note", pivot: [8, 8], amp: 7, cycles: 2, tone: "none", sfx: "rustle"}],
};
