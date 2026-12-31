// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "alert-octagon-simple",
  label: "Alert octagon simple",
  group: "Alerts & status",
  story: "Stop sign shakes a warning",
  color: "#FF5263",
  body: "metal",
  size: 1.4,
  simple: "alert-octagon",
  line: `<g data-part="sign"><path class="s" d="M17.4 4 H30.6 A4.4 4.4 0 0 1 33.7 5.3 L42.7 14.3 A4.4 4.4 0 0 1 44 17.4 V30.6 A4.4 4.4 0 0 1 42.7 33.7 L33.7 42.7 A4.4 4.4 0 0 1 30.6 44 H17.4 A4.4 4.4 0 0 1 14.3 42.7 L5.3 33.7 A4.4 4.4 0 0 1 4 30.6 V17.4 A4.4 4.4 0 0 1 5.3 14.3 L14.3 5.3 A4.4 4.4 0 0 1 17.4 4 Z"/><g data-part="mark"><path d="M24 14 V25.4"/><circle class="pt" cx="24" cy="33" r="2.4"/></g></g>`,
  glyph: `<g data-part="sign"><path class="b" d="M17.4 4 H30.6 A4.4 4.4 0 0 1 33.7 5.3 L42.7 14.3 A4.4 4.4 0 0 1 44 17.4 V30.6 A4.4 4.4 0 0 1 42.7 33.7 L33.7 42.7 A4.4 4.4 0 0 1 30.6 44 H17.4 A4.4 4.4 0 0 1 14.3 42.7 L5.3 33.7 A4.4 4.4 0 0 1 4 30.6 V17.4 A4.4 4.4 0 0 1 5.3 14.3 L14.3 5.3 A4.4 4.4 0 0 1 17.4 4 Z"/><g data-part="mark"><path class="ko i" d="M24 14 V25.4"/><circle class="ko pt" cx="24" cy="33" r="2.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M17.4 4 H30.6 A4.4 4.4 0 0 1 33.7 5.3 L42.7 14.3 A4.4 4.4 0 0 1 44 17.4 V30.6 A4.4 4.4 0 0 1 42.7 33.7 L33.7 42.7 A4.4 4.4 0 0 1 30.6 44 H17.4 A4.4 4.4 0 0 1 14.3 42.7 L5.3 33.7 A4.4 4.4 0 0 1 4 30.6 V17.4 A4.4 4.4 0 0 1 5.3 14.3 L14.3 5.3 A4.4 4.4 0 0 1 17.4 4 Z" fill="#FF5263" stroke="#FF5263"/><g data-part="mark"><path d="M24 14 V25.4" fill="none" stroke="#fff"/><circle cx="24" cy="33" r="2.4" fill="#fff"/></g></g></g></svg>`,
  parts: {sign: null, mark: "sign"},
  motion: [{verb: "ring", part: "sign", pivot: [24, 24], style: "rattle", amp: 7, cycles: 4, tone: "none", sfx: "alert"}, {verb: "pop", part: "mark", scale: 1.25, delay: 90, sfx: "none"}],
};
