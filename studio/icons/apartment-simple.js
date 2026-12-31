// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "apartment-simple",
  label: "Apartment simple",
  group: "Buildings",
  story: "At dusk the flats light up one by one",
  color: "#E07A5F",
  simple: "apartment",
  line: `<path class="s" d="M12 4.5 H36 A4 4 0 0 1 40 8.5 V39.5 A4 4 0 0 1 36 43.5 H12 A4 4 0 0 1 8 39.5 V8.5 A4 4 0 0 1 12 4.5 Z"/><path d="M20 43.5 V35 H28 V43.5"/><g data-part="w1"><circle class="pt" cx="17.5" cy="14.5" r="2.8"/></g><g data-part="w2"><circle class="pt" cx="30.5" cy="14.5" r="2.8"/></g><g data-part="w3"><circle class="pt" cx="17.5" cy="25" r="2.8"/></g><g data-part="w4"><circle class="pt" cx="30.5" cy="25" r="2.8"/></g>`,
  glyph: `<path class="b" d="M12 4.5 H36 A4 4 0 0 1 40 8.5 V39.5 A4 4 0 0 1 36 43.5 H12 A4 4 0 0 1 8 39.5 V8.5 A4 4 0 0 1 12 4.5 Z"/><g data-part="w1"><circle class="ko pt" cx="17.5" cy="14.5" r="2.8"/></g><g data-part="w2"><circle class="ko pt" cx="30.5" cy="14.5" r="2.8"/></g><g data-part="w3"><circle class="ko pt" cx="17.5" cy="25" r="2.8"/></g><g data-part="w4"><circle class="ko pt" cx="30.5" cy="25" r="2.8"/></g><path class="ko i" d="M20 43.5 V35 H28 V43.5"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4.5 H36 A4 4 0 0 1 40 8.5 V39.5 A4 4 0 0 1 36 43.5 H12 A4 4 0 0 1 8 39.5 V8.5 A4 4 0 0 1 12 4.5 Z" fill="#E07A5F" stroke="#E07A5F"/><g data-part="w1"><circle cx="17.5" cy="14.5" r="2.8" fill="#fff"/></g><g data-part="w2"><circle cx="30.5" cy="14.5" r="2.8" fill="#fff"/></g><g data-part="w3"><circle cx="17.5" cy="25" r="2.8" fill="#fff"/></g><g data-part="w4"><circle cx="30.5" cy="25" r="2.8" fill="#fff"/></g><path d="M20 43.5 V35 H28 V43.5" fill="none" stroke="#fff"/></g></svg>`,
  parts: {w1: null, w2: null, w3: null, w4: null},
  motion: [{verb: "light", sequence: ["w3", "w2", "w4", "w1"], fill: true, hold: 450, tone: "none", sfx: "click"}],
};
