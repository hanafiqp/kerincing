// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "card-terminal-simple",
  label: "Card terminal simple",
  group: "Front desk",
  story: "Card goes in, screen shows a tick",
  color: "#6A63E8",
  simple: "card-terminal",
  line: `<path class="s" d="M15 4.5 H33 A5 5 0 0 1 38 9.5 V29.5 A5 5 0 0 1 33 34.5 H15 A5 5 0 0 1 10 29.5 V9.5 A5 5 0 0 1 15 4.5 Z"/><circle class="pt" cx="17.5" cy="24.5" r="2.4"/><circle class="pt" cx="24" cy="24.5" r="2.4"/><circle class="pt" cx="30.5" cy="24.5" r="2.4"/><g data-part="ok"><path d="M18 14 H30"/></g><g data-part="card"><path d="M16.5 34.5 V43.5 H31.5 V34.5"/></g>`,
  glyph: `<path class="b" d="M15 4.5 H33 A5 5 0 0 1 38 9.5 V29.5 A5 5 0 0 1 33 34.5 H15 A5 5 0 0 1 10 29.5 V9.5 A5 5 0 0 1 15 4.5 Z"/><g data-part="ok"><path class="ko i" d="M18 14 H30"/></g><g data-part="card"><path class="i" d="M16.5 34.5 V43.5 H31.5 V34.5"/></g><circle class="ko pt" cx="17.5" cy="24.5" r="2.4"/><circle class="ko pt" cx="24" cy="24.5" r="2.4"/><circle class="ko pt" cx="30.5" cy="24.5" r="2.4"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4.5 H33 A5 5 0 0 1 38 9.5 V29.5 A5 5 0 0 1 33 34.5 H15 A5 5 0 0 1 10 29.5 V9.5 A5 5 0 0 1 15 4.5 Z" fill="#6A63E8" stroke="#6A63E8"/><g data-part="ok"><path d="M18 14 H30" fill="none" stroke="#fff"/></g><g data-part="card"><path d="M16.5 34.5 V43.5 H31.5 V34.5" fill="none" stroke="#6A63E8"/></g><circle cx="17.5" cy="24.5" r="2.4" fill="#fff"/><circle cx="24" cy="24.5" r="2.4" fill="#fff"/><circle cx="30.5" cy="24.5" r="2.4" fill="#fff"/></g></svg>`,
  parts: {ok: null, card: null},
  motion: [{verb: "slide", sfx: "success", part: "card", by: [0, -5], hold: 700, material: "switch"}, {verb: "light", glow: "ok", delay: 110, hold: 520, tone: "ping"}],
};
