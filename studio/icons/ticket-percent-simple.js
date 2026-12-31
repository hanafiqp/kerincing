// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "ticket-percent-simple",
  label: "Ticket percent simple",
  group: "Tickets & parcels",
  story: "Ticket flicks, percent tilts",
  color: "#FF5C93",
  accent: "#9B6BFF",
  body: "paper",
  size: 0.6,
  simple: "ticket-percent",
  line: `<g data-part="base"><path class="s" d="M4.5 19 V14.5 A4.5 4.5 0 0 1 9 10 H39 A4.5 4.5 0 0 1 43.5 14.5 V19 A5 5 0 0 0 43.5 29 V33.5 A4.5 4.5 0 0 1 39 38 H9 A4.5 4.5 0 0 1 4.5 33.5 V29 A5 5 0 0 0 4.5 19 Z"/></g><g data-part="mark"><path class="liq" d="M18.4 29.6 L29.6 18.4"/><circle class="pt ac" cx="18.6" cy="18.6" r="2.6"/><circle class="pt ac" cx="29.4" cy="29.4" r="2.6"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M4.5 19 V14.5 A4.5 4.5 0 0 1 9 10 H39 A4.5 4.5 0 0 1 43.5 14.5 V19 A5 5 0 0 0 43.5 29 V33.5 A4.5 4.5 0 0 1 39 38 H9 A4.5 4.5 0 0 1 4.5 33.5 V29 A5 5 0 0 0 4.5 19 Z"/></g><g data-part="mark"><path class="ko i" d="M18.4 29.6 L29.6 18.4"/><circle class="ko pt" cx="18.6" cy="18.6" r="2.6"/><circle class="ko pt" cx="29.4" cy="29.4" r="2.6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M4.5 19 V14.5 A4.5 4.5 0 0 1 9 10 H39 A4.5 4.5 0 0 1 43.5 14.5 V19 A5 5 0 0 0 43.5 29 V33.5 A4.5 4.5 0 0 1 39 38 H9 A4.5 4.5 0 0 1 4.5 33.5 V29 A5 5 0 0 0 4.5 19 Z" fill="#FF5C93" stroke="#FF5C93"/></g><g data-part="mark"><path d="M18.4 29.6 L29.6 18.4" fill="none" stroke="#fff"/><circle cx="18.6" cy="18.6" r="2.6" fill="#fff"/><circle cx="29.4" cy="29.4" r="2.6" fill="#fff"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", part: "base", pivot: [24, 24], amp: 6, cycles: 1, tone: "none", sfx: "snip"}, {verb: "ring", part: "mark", pivot: [24, 24], amp: 14, cycles: 2, tone: "none", sfx: "percent", delay: 150}],
};
