// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "birthday-cake-simple",
  label: "Birthday cake simple",
  group: "Celebration",
  story: "Candles flicker on, the cake glows",
  color: "#FF7FB3",
  simple: "birthday-cake",
  line: `<path class="s" d="M8 42 V27 A4 4 0 0 1 12 23 H36 A4 4 0 0 1 40 27 V42"/><path d="M4.5 42 H43.5"/><path d="M8 32.5 C10.88 29.1 13.12 29.1 16 32.5 C18.88 35.9 21.12 35.9 24 32.5 C26.88 29.1 29.12 29.1 32 32.5 C34.88 35.9 37.12 35.9 40 32.5"/><path d="M15 23 V15.5 M24 23 V15.5 M33 23 V15.5"/><g data-part="flames"><circle class="pt" cx="15" cy="8" r="2.4"/><circle class="pt" cx="24" cy="8" r="2.4"/><circle class="pt" cx="33" cy="8" r="2.4"/></g>`,
  glyph: `<path class="b" d="M8 42 V27 A4 4 0 0 1 12 23 H36 A4 4 0 0 1 40 27 V42"/><path class="i" d="M4.5 42 H43.5"/><path class="i" d="M15 23 V15.5"/><path class="i" d="M24 23 V15.5"/><path class="i" d="M33 23 V15.5"/><g data-part="flames"><circle class="pt" cx="15" cy="8" r="2.4"/><circle class="pt" cx="24" cy="8" r="2.4"/><circle class="pt" cx="33" cy="8" r="2.4"/></g><path class="ko i" d="M8 32.5 C10.88 29.1 13.12 29.1 16 32.5 C18.88 35.9 21.12 35.9 24 32.5 C26.88 29.1 29.12 29.1 32 32.5 C34.88 35.9 37.12 35.9 40 32.5"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 42 V27 A4 4 0 0 1 12 23 H36 A4 4 0 0 1 40 27 V42" fill="#FF7FB3" stroke="#FF7FB3"/><path d="M4.5 42 H43.5" fill="none" stroke="#FF7FB3"/><path d="M15 23 V15.5" fill="none" stroke="#FF7FB3"/><path d="M24 23 V15.5" fill="none" stroke="#FF7FB3"/><path d="M33 23 V15.5" fill="none" stroke="#FF7FB3"/><g data-part="flames"><circle cx="15" cy="8" r="2.4" fill="#FF7FB3"/><circle cx="24" cy="8" r="2.4" fill="#FF7FB3"/><circle cx="33" cy="8" r="2.4" fill="#FF7FB3"/></g><path d="M8 32.5 C10.88 29.1 13.12 29.1 16 32.5 C18.88 35.9 21.12 35.9 24 32.5 C26.88 29.1 29.12 29.1 32 32.5 C34.88 35.9 37.12 35.9 40 32.5" fill="none" stroke="#fff"/></g></svg>`,
  parts: {flames: null},
  motion: [{verb: "light", sfx: "music", glow: "flames", flicker: true, hold: 800, tone: "none"}],
};
