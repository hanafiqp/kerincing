// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "office-tower-simple",
  label: "Office tower simple",
  group: "Buildings",
  story: "Lights up",
  color: "#3BA7F0",
  simple: "office-tower",
  line: `<path class="s" d="M10 42 V10 A4 4 0 0 1 14 6 H34 A4 4 0 0 1 38 10 V42"/><path d="M5 42 H43 M20 42 V34 H28 V42"/><g data-part="floor1"><circle class="pt" cx="19" cy="24.5" r="2.4"/><circle class="pt" cx="29" cy="24.5" r="2.4"/></g><g data-part="floor2"><circle class="pt" cx="19" cy="15" r="2.4"/><circle class="pt" cx="29" cy="15" r="2.4"/></g>`,
  glyph: `<path class="b" d="M10 42 V10 A4 4 0 0 1 14 6 H34 A4 4 0 0 1 38 10 V42"/><path class="i" d="M5 42 H43"/><g data-part="floor1"><circle class="ko pt" cx="19" cy="24.5" r="2.4"/><circle class="ko pt" cx="29" cy="24.5" r="2.4"/></g><g data-part="floor2"><circle class="ko pt" cx="19" cy="15" r="2.4"/><circle class="ko pt" cx="29" cy="15" r="2.4"/></g><path class="ko i" d="M20 42 V34 H28 V42"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 42 V10 A4 4 0 0 1 14 6 H34 A4 4 0 0 1 38 10 V42" fill="#3BA7F0" stroke="#3BA7F0"/><path d="M5 42 H43" fill="none" stroke="#3BA7F0"/><g data-part="floor1"><circle cx="19" cy="24.5" r="2.4" fill="#fff"/><circle cx="29" cy="24.5" r="2.4" fill="#fff"/></g><g data-part="floor2"><circle cx="19" cy="15" r="2.4" fill="#fff"/><circle cx="29" cy="15" r="2.4" fill="#fff"/></g><path d="M20 42 V34 H28 V42" fill="none" stroke="#fff"/></g></svg>`,
  parts: {floor1: null, floor2: null},
  motion: [{verb: "light", glow: "floor1", hold: 300, tone: "none", sfx: "typing"}, {verb: "light", glow: "floor2", hold: 300, tone: "none", sfx: "none", delay: 260}],
};
