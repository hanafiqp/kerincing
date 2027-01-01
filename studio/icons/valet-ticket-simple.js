// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "valet-ticket-simple",
  label: "Valet ticket simple",
  group: "Concierge",
  story: "Claim stub tears off the tag",
  color: "#FF8A3D",
  simple: "valet-ticket",
  line: `<g data-part="ticket"><g data-part="top"><path class="s" d="M15 22 V17.5 L18 12 H30 L33 17.5 V22 Z"/><path d="M8 28 V9.5 A5 5 0 0 1 13 4.5 H35 A5 5 0 0 1 40 9.5 V28"/></g><g data-part="stub"><path d="M8 34.5 V38.5 A5 5 0 0 0 13 43.5 H35 A5 5 0 0 0 40 38.5 V34.5 M19 34.5 H29"/></g></g>`,
  glyph: `<g data-part="ticket"><g data-part="top"><path class="b" d="M15 22 V17.5 L18 12 H30 L33 17.5 V22 Z"/><path class="i" d="M8 28 V9.5 A5 5 0 0 1 13 4.5 H35 A5 5 0 0 1 40 9.5 V28"/></g><g data-part="stub"><path class="i" d="M8 34.5 V38.5 A5 5 0 0 0 13 43.5 H35 A5 5 0 0 0 40 38.5 V34.5"/><path class="i" d="M19 34.5 H29"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="ticket"><g data-part="top"><path d="M15 22 V17.5 L18 12 H30 L33 17.5 V22 Z" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M8 28 V9.5 A5 5 0 0 1 13 4.5 H35 A5 5 0 0 1 40 9.5 V28" fill="none" stroke="#FF8A3D"/></g><g data-part="stub"><path d="M8 34.5 V38.5 A5 5 0 0 0 13 43.5 H35 A5 5 0 0 0 40 38.5 V34.5" fill="none" stroke="#FF8A3D"/><path d="M19 34.5 H29" fill="none" stroke="#FF8A3D"/></g></g></g></svg>`,
  parts: {ticket: null, top: "ticket", stub: "ticket"},
  motion: [{verb: "tear", a: "top", b: "stub", whole: "ticket", hingeA: [37, 28], hingeB: [11, 28], angleA: -4, angleB: 14, driftB: [1, 3]}],
};
