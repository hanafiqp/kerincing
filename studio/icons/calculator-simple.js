// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "calculator-simple",
  label: "Calculator simple",
  group: "Office & tech",
  story: "Gets pressed, then lights up",
  color: "#22C55E",
  body: "plastic",
  size: 0.6,
  simple: "calculator",
  line: `<path class="s" d="M13.5 5 H34.5 A5 5 0 0 1 39.5 10 V38 A5 5 0 0 1 34.5 43 H13.5 A5 5 0 0 1 8.5 38 V10 A5 5 0 0 1 13.5 5 Z"/><g data-part="screen"><path d="M17 14 H31"/></g><circle class="pt" cx="16.8" cy="24.5" r="2.4"/><circle class="pt" cx="24" cy="24.5" r="2.4"/><circle class="pt" cx="16.8" cy="34" r="2.4"/><circle class="pt" cx="24" cy="34" r="2.4"/><g data-part="eq"><path d="M31.2 24.5 V34"/></g>`,
  glyph: `<path class="b" d="M13.5 5 H34.5 A5 5 0 0 1 39.5 10 V38 A5 5 0 0 1 34.5 43 H13.5 A5 5 0 0 1 8.5 38 V10 A5 5 0 0 1 13.5 5 Z"/><g data-part="screen"><path class="ko i" d="M17 14 H31"/></g><g data-part="eq"><path class="ko i" d="M31.2 24.5 V34"/></g><circle class="ko pt" cx="16.8" cy="24.5" r="2.4"/><circle class="ko pt" cx="24" cy="24.5" r="2.4"/><circle class="ko pt" cx="16.8" cy="34" r="2.4"/><circle class="ko pt" cx="24" cy="34" r="2.4"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13.5 5 H34.5 A5 5 0 0 1 39.5 10 V38 A5 5 0 0 1 34.5 43 H13.5 A5 5 0 0 1 8.5 38 V10 A5 5 0 0 1 13.5 5 Z" fill="#22C55E" stroke="#22C55E"/><g data-part="screen"><path d="M17 14 H31" fill="none" stroke="#fff"/></g><g data-part="eq"><path d="M31.2 24.5 V34" fill="none" stroke="#fff"/></g><circle cx="16.8" cy="24.5" r="2.4" fill="#fff"/><circle cx="24" cy="24.5" r="2.4" fill="#fff"/><circle cx="16.8" cy="34" r="2.4" fill="#fff"/><circle cx="24" cy="34" r="2.4" fill="#fff"/></g></svg>`,
  parts: {screen: null, eq: null},
  motion: [{verb: "press", part: "eq", depth: 2, sfx: "beep"}, {verb: "light", glow: "screen", hold: 260, tone: "none", sfx: "none", delay: 90}],
};
