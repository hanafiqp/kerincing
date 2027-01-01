// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "ethernet-port-simple",
  label: "Ethernet port simple",
  group: "AI & hardware",
  story: "Link lights flicker, then stay on",
  color: "#4C8DFF",
  accent: "#FFC93C",
  body: "plastic",
  size: 0.5,
  simple: "ethernet-port",
  line: `<path class="s" d="M10 5 H38 A5 5 0 0 1 43 10 V38 A5 5 0 0 1 38 43 H10 A5 5 0 0 1 5 38 V10 A5 5 0 0 1 10 5 Z"/><path class="s lt" d="M14 35 V24 H19 V19.5 H29 V24 H34 V35 Z"/><g data-part="ledL"><circle class="pt" cx="13" cy="13" r="2.4"/></g><g data-part="ledR"><circle class="pt" cx="35" cy="13" r="2.4"/></g>`,
  glyph: `<path class="b" d="M10 5 H38 A5 5 0 0 1 43 10 V38 A5 5 0 0 1 38 43 H10 A5 5 0 0 1 5 38 V10 A5 5 0 0 1 10 5 Z"/><g data-part="ledL"><circle class="ko pt" cx="13" cy="13" r="2.4"/></g><g data-part="ledR"><circle class="ko pt" cx="35" cy="13" r="2.4"/></g><path class="ko i" d="M14 35 V24 H19 V19.5 H29 V24 H34 V35 Z"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 5 H38 A5 5 0 0 1 43 10 V38 A5 5 0 0 1 38 43 H10 A5 5 0 0 1 5 38 V10 A5 5 0 0 1 10 5 Z" fill="#4C8DFF" stroke="#4C8DFF"/><g data-part="ledL"><circle cx="13" cy="13" r="2.4" fill="#fff"/></g><g data-part="ledR"><circle cx="35" cy="13" r="2.4" fill="#fff"/></g><path d="M14 35 V24 H19 V19.5 H29 V24 H34 V35 Z" fill="none" stroke="#fff"/></g></svg>`,
  parts: {ledL: null, ledR: null},
  motion: [{verb: "light", sfx: "click", glow: "ledL", blink: 1, hold: 900, tone: "none"}, {verb: "light", sfx: "beep", glow: "ledR", blink: 4, hold: 300, delay: 200, tone: "none"}],
};
