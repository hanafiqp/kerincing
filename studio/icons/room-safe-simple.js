// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "room-safe-simple",
  label: "Room safe simple",
  group: "Room",
  story: "Dial spins, door swings open",
  color: "#5E8FD6",
  simple: "room-safe",
  line: `<path class="s" d="M9.5 6 H38.5 A5 5 0 0 1 43.5 11 V34 A5 5 0 0 1 38.5 39 H9.5 A5 5 0 0 1 4.5 34 V11 A5 5 0 0 1 9.5 6 Z"/><g data-part="door"><g data-part="dial"><path class="s lt" d="M34.6 22.5 A6.6 6.6 0 0 1 28 29.1 A6.6 6.6 0 0 1 21.4 22.5 A6.6 6.6 0 0 1 28 15.9 A6.6 6.6 0 0 1 34.6 22.5 Z"/><path d="M28 15.9 V22.5"/></g><path d="M13 17.5 V27.5"/></g><path d="M12 39 V43.5 M36 39 V43.5"/>`,
  glyph: `<path class="b" d="M9.5 6 H38.5 A5 5 0 0 1 43.5 11 V34 A5 5 0 0 1 38.5 39 H9.5 A5 5 0 0 1 4.5 34 V11 A5 5 0 0 1 9.5 6 Z"/><path class="i" d="M12 39 V43.5"/><path class="i" d="M36 39 V43.5"/><g data-part="door"><g data-part="dial"><path class="ko i" d="M34.6 22.5 A6.6 6.6 0 0 1 28 29.1 A6.6 6.6 0 0 1 21.4 22.5 A6.6 6.6 0 0 1 28 15.9 A6.6 6.6 0 0 1 34.6 22.5 Z"/><path class="ko i" d="M28 15.9 V22.5"/></g><path class="ko i" d="M13 17.5 V27.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 6 H38.5 A5 5 0 0 1 43.5 11 V34 A5 5 0 0 1 38.5 39 H9.5 A5 5 0 0 1 4.5 34 V11 A5 5 0 0 1 9.5 6 Z" fill="#5E8FD6" stroke="#5E8FD6"/><path d="M12 39 V43.5" fill="none" stroke="#5E8FD6"/><path d="M36 39 V43.5" fill="none" stroke="#5E8FD6"/><g data-part="door"><g data-part="dial"><path d="M34.6 22.5 A6.6 6.6 0 0 1 28 29.1 A6.6 6.6 0 0 1 21.4 22.5 A6.6 6.6 0 0 1 28 15.9 A6.6 6.6 0 0 1 34.6 22.5 Z" fill="none" stroke="#fff"/><path d="M28 15.9 V22.5" fill="none" stroke="#fff"/></g><path d="M13 17.5 V27.5" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {door: null, dial: "door"},
  motion: [{verb: "spin", part: "dial", pivot: [27, 23.5], turns: 1, dir: 1, duration: 700, sound: "whirr"}, {verb: "open", part: "door", hinge: [10, 23.5], mode: "fold", axis: "x", fold: 0.24, hold: 500, material: "hard", delay: 850}],
};
