// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "washing-machine-simple",
  label: "Washing machine simple",
  group: "Housekeeping",
  story: "Drum tumbles, machine shakes, lamp on",
  color: "#4C6EF5",
  simple: "washing-machine",
  line: `<g data-part="machine"><path class="s" d="M12 5 H36 A5 5 0 0 1 41 10 V38 A5 5 0 0 1 36 43 H12 A5 5 0 0 1 7 38 V10 A5 5 0 0 1 12 5 Z"/><g data-part="drum"><path class="s lt" d="M33 28.5 A9 9 0 0 1 24 37.5 A9 9 0 0 1 15 28.5 A9 9 0 0 1 24 19.5 A9 9 0 0 1 33 28.5 Z"/><path d="M15 28.5 C18.24 26.1 20.76 26.1 24 28.5 C27.24 30.9 29.76 30.9 33 28.5"/></g><circle class="pt" cx="14.8" cy="12.5" r="2.4"/><path d="M26 12.5 H33"/></g>`,
  glyph: `<g data-part="machine"><path class="b" d="M12 5 H36 A5 5 0 0 1 41 10 V38 A5 5 0 0 1 36 43 H12 A5 5 0 0 1 7 38 V10 A5 5 0 0 1 12 5 Z"/><g data-part="drum"><path class="ko i" d="M33 28.5 A9 9 0 0 1 24 37.5 A9 9 0 0 1 15 28.5 A9 9 0 0 1 24 19.5 A9 9 0 0 1 33 28.5 Z"/><path class="ko i" d="M15 28.5 C18.24 26.1 20.76 26.1 24 28.5 C27.24 30.9 29.76 30.9 33 28.5"/></g><circle class="ko pt" cx="14.8" cy="12.5" r="2.4"/><path class="ko i" d="M26 12.5 H33"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="machine"><path d="M12 5 H36 A5 5 0 0 1 41 10 V38 A5 5 0 0 1 36 43 H12 A5 5 0 0 1 7 38 V10 A5 5 0 0 1 12 5 Z" fill="#4C6EF5" stroke="#4C6EF5"/><g data-part="drum"><path d="M33 28.5 A9 9 0 0 1 24 37.5 A9 9 0 0 1 15 28.5 A9 9 0 0 1 24 19.5 A9 9 0 0 1 33 28.5 Z" fill="none" stroke="#fff"/><path d="M15 28.5 C18.24 26.1 20.76 26.1 24 28.5 C27.24 30.9 29.76 30.9 33 28.5" fill="none" stroke="#fff"/></g><circle cx="14.8" cy="12.5" r="2.4" fill="#fff"/><path d="M26 12.5 H33" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {machine: null, drum: "machine"},
  motion: [{verb: "spin", part: "drum", pivot: [24, 28.5], turns: 3, duration: 1300, sound: "whirr", delay: 120, sfx: "water"}, {verb: "ring", part: "machine", pivot: [24, 44], style: "rattle", amp: 2.5, tone: "none", delay: 250}],
};
