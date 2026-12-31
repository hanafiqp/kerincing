// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "banknote-off-simple",
  label: "Banknote off simple",
  group: "Card & cash",
  story: "Notes fan out, line strikes it out",
  color: "#4CC38A",
  accent: "#FF5263",
  body: "paper",
  size: 0.5,
  simple: "banknote-off",
  line: `<g data-part="note"><path class="s" d="M20.25 11 L39.25 11.01 L40.21 11.15 L41.14 11.48 L41.78 11.84 L42.54 12.46 L43.16 13.22 L43.62 14.09 L43.9 15.02 L43.99 15.75 L43.99 32.25 L43.85 33.21 L43.62 33.91 L43.41 34.36"/><path class="s" d="M27.75 37 L8.75 36.99 L8.02 36.9 L7.09 36.62 L6.22 36.16 L5.46 35.54 L4.84 34.78 L4.48 34.14 L4.15 33.21 L4.01 32.25 L4.01 15.75 L4.1 15.02 L4.22 14.55 L4.59 13.64"/><circle class="pt" cx="12.2" cy="24" r="2.4"/><circle class="pt" cx="35.8" cy="24" r="2.4"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="note"><path class="b" d="M9 11 H39 A5 5 0 0 1 44 16 V32 A5 5 0 0 1 39 37 H9 A5 5 0 0 1 4 32 V16 A5 5 0 0 1 9 11 Z"/><path class="ko i" d="M29.6 24 A5.6 5.6 0 0 1 24 29.6 A5.6 5.6 0 0 1 18.4 24 A5.6 5.6 0 0 1 24 18.4 A5.6 5.6 0 0 1 29.6 24 Z"/><circle class="ko pt" cx="12.2" cy="24" r="2.4"/><circle class="ko pt" cx="35.8" cy="24" r="2.4"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="note"><path d="M9 11 H39 A5 5 0 0 1 44 16 V32 A5 5 0 0 1 39 37 H9 A5 5 0 0 1 4 32 V16 A5 5 0 0 1 9 11 Z" fill="#4CC38A" stroke="#4CC38A"/><path d="M29.6 24 A5.6 5.6 0 0 1 24 29.6 A5.6 5.6 0 0 1 18.4 24 A5.6 5.6 0 0 1 24 18.4 A5.6 5.6 0 0 1 29.6 24 Z" fill="none" stroke="#fff"/><circle cx="12.2" cy="24" r="2.4" fill="#fff"/><circle cx="35.8" cy="24" r="2.4" fill="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {note: null, mark: null},
  motion: [{verb: "ring", pivot: [5, 24], amp: 8, cycles: 1, tone: "none", sfx: "rustle", part: "note"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
