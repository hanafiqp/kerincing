// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "do-not-disturb-simple",
  label: "Do not disturb simple",
  group: "Room",
  story: "Hanger swings on the door knob",
  color: "#6C5CE7",
  simple: "do-not-disturb",
  line: `<g data-part="hanger"><path class="s" d="M19.8 13.5 A5.5 5.5 0 1 1 24 22.5 L15 25 A5 5 0 0 0 11 30 V39 A4.5 4.5 0 0 0 15.5 43.5 H32.5 A4.5 4.5 0 0 0 37 39 V17 A13 13 0 0 0 11.5 13.5 A4.15 4.15 0 0 0 19.8 13.5 Z"/><path d="M19 34 H29"/></g>`,
  glyph: `<g data-part="hanger"><path class="b" d="M19.8 13.5 A5.5 5.5 0 1 1 24 22.5 L15 25 A5 5 0 0 0 11 30 V39 A4.5 4.5 0 0 0 15.5 43.5 H32.5 A4.5 4.5 0 0 0 37 39 V17 A13 13 0 0 0 11.5 13.5 A4.15 4.15 0 0 0 19.8 13.5 Z"/><path class="ko i" d="M19 34 H29"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="hanger"><path d="M19.8 13.5 A5.5 5.5 0 1 1 24 22.5 L15 25 A5 5 0 0 0 11 30 V39 A4.5 4.5 0 0 0 15.5 43.5 H32.5 A4.5 4.5 0 0 0 37 39 V17 A13 13 0 0 0 11.5 13.5 A4.15 4.15 0 0 0 19.8 13.5 Z" fill="#6C5CE7" stroke="#6C5CE7"/><path d="M19 34 H29" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {hanger: null},
  motion: [{verb: "ring", part: "hanger", pivot: [24, 8], amp: 14, cycles: 3, tone: "none", sfx: "rattle"}],
};
