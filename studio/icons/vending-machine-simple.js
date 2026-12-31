// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "vending-machine-simple",
  label: "Vending machine simple",
  group: "Shopping",
  story: "Button pressed, can drops to the tray",
  color: "#12B886",
  accent: "#FF6B6B",
  simple: "vending-machine",
  line: `<path class="s" d="M12 4.5 H36 A5 5 0 0 1 41 9.5 V38.5 A5 5 0 0 1 36 43.5 H12 A5 5 0 0 1 7 38.5 V9.5 A5 5 0 0 1 12 4.5 Z"/><path d="M28 4.5 V33 M7 33 H41"/><g data-part="button"><circle class="pt" cx="34.5" cy="16" r="2.4"/></g><g data-part="can"><path d="M17.5 14 V23.5"/></g>`,
  glyph: `<path class="b" d="M12 4.5 H36 A5 5 0 0 1 41 9.5 V38.5 A5 5 0 0 1 36 43.5 H12 A5 5 0 0 1 7 38.5 V9.5 A5 5 0 0 1 12 4.5 Z"/><g data-part="button"><circle class="ko pt" cx="34.5" cy="16" r="2.4"/></g><g data-part="can"><path class="ko i" d="M17.5 14 V23.5"/></g><path class="ko i" d="M28 4.5 V33"/><path class="ko i" d="M7 33 H41"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4.5 H36 A5 5 0 0 1 41 9.5 V38.5 A5 5 0 0 1 36 43.5 H12 A5 5 0 0 1 7 38.5 V9.5 A5 5 0 0 1 12 4.5 Z" fill="#12B886" stroke="#12B886"/><g data-part="button"><circle cx="34.5" cy="16" r="2.4" fill="#fff"/></g><g data-part="can"><path d="M17.5 14 V23.5" fill="none" stroke="#fff"/></g><path d="M28 4.5 V33" fill="none" stroke="#fff"/><path d="M7 33 H41" fill="none" stroke="#fff"/></g></svg>`,
  parts: {button: null, can: null},
  motion: [{verb: "press", sfx: "coin", part: "button", depth: 1.2}, {verb: "slide", part: "can", by: [0, 10.5], hold: 520, delay: 260, material: "none"}],
};
