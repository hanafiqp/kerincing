// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "inbox-tray-simple",
  label: "Inbox tray simple",
  group: "Files & documents",
  story: "Letter lifts and drops into the tray",
  color: "#F783AC",
  accent: "#E64980",
  simple: "inbox-tray",
  line: `<path class="s" d="M5.5 26.5 L11.6 10.2 A5 5 0 0 1 16.3 7 H31.7 A5 5 0 0 1 36.4 10.2 L42.5 26.5 V36 A5 5 0 0 1 37.5 41 H10.5 A5 5 0 0 1 5.5 36 Z"/><path d="M5.5 26.5 H15.5 L19 32.5 H29 L32.5 26.5 H42.5"/><g data-part="letter"><path d="M18.5 18 H29.5"/></g>`,
  glyph: `<path class="b" d="M5.5 26.5 L11.6 10.2 A5 5 0 0 1 16.3 7 H31.7 A5 5 0 0 1 36.4 10.2 L42.5 26.5 V36 A5 5 0 0 1 37.5 41 H10.5 A5 5 0 0 1 5.5 36 Z"/><g data-part="letter"><path class="ko i" d="M18.5 18 H29.5"/></g><path class="ko i" d="M5.5 26.5 H15.5 L19 32.5 H29 L32.5 26.5 H42.5"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 26.5 L11.6 10.2 A5 5 0 0 1 16.3 7 H31.7 A5 5 0 0 1 36.4 10.2 L42.5 26.5 V36 A5 5 0 0 1 37.5 41 H10.5 A5 5 0 0 1 5.5 36 Z" fill="#F783AC" stroke="#F783AC"/><g data-part="letter"><path d="M18.5 18 H29.5" fill="none" stroke="#fff"/></g><path d="M5.5 26.5 H15.5 L19 32.5 H29 L32.5 26.5 H42.5" fill="none" stroke="#fff"/></g></svg>`,
  parts: {letter: null},
  motion: [{verb: "slide", part: "letter", by: [0, -3], hold: 260, material: "none", sfx: "rustle"}],
};
