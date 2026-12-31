// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "motherboard-simple",
  label: "Motherboard simple",
  group: "AI & hardware",
  story: "Power runs from socket to slots",
  color: "#16A37B",
  accent: "#FFC23D",
  body: "plastic",
  size: 1.5,
  simple: "motherboard",
  line: `<path class="s" d="M10 5 H38 A5 5 0 0 1 43 10 V38 A5 5 0 0 1 38 43 H10 A5 5 0 0 1 5 38 V10 A5 5 0 0 1 10 5 Z"/><g data-part="p1"><path class="s lt" d="M15.5 13.5 H22.5 A2 2 0 0 1 24.5 15.5 V22.5 A2 2 0 0 1 22.5 24.5 H15.5 A2 2 0 0 1 13.5 22.5 V15.5 A2 2 0 0 1 15.5 13.5 Z"/></g><g data-part="p2"><path d="M34 13.5 V24.5"/></g><g data-part="p3"><path d="M13.5 34 H34"/></g>`,
  glyph: `<path class="b" d="M10 5 H38 A5 5 0 0 1 43 10 V38 A5 5 0 0 1 38 43 H10 A5 5 0 0 1 5 38 V10 A5 5 0 0 1 10 5 Z"/><g data-part="p1"><path class="ko i" d="M15.5 13.5 H22.5 A2 2 0 0 1 24.5 15.5 V22.5 A2 2 0 0 1 22.5 24.5 H15.5 A2 2 0 0 1 13.5 22.5 V15.5 A2 2 0 0 1 15.5 13.5 Z"/></g><g data-part="p2"><path class="ko i" d="M34 13.5 V24.5"/></g><g data-part="p3"><path class="ko i" d="M13.5 34 H34"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 5 H38 A5 5 0 0 1 43 10 V38 A5 5 0 0 1 38 43 H10 A5 5 0 0 1 5 38 V10 A5 5 0 0 1 10 5 Z" fill="#16A37B" stroke="#16A37B"/><g data-part="p1"><path d="M15.5 13.5 H22.5 A2 2 0 0 1 24.5 15.5 V22.5 A2 2 0 0 1 22.5 24.5 H15.5 A2 2 0 0 1 13.5 22.5 V15.5 A2 2 0 0 1 15.5 13.5 Z" fill="none" stroke="#fff"/></g><g data-part="p2"><path d="M34 13.5 V24.5" fill="none" stroke="#fff"/></g><g data-part="p3"><path d="M13.5 34 H34" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {p1: null, p2: null, p3: null},
  motion: [{verb: "light", sequence: ["p1", "p2", "p3"], fill: true, hold: 550, tone: "beep"}],
};
