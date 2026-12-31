// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "ticket-check-simple",
  label: "Ticket check simple",
  group: "Basic shopping",
  story: "Ticket flicks, check lands",
  color: "#FF5C93",
  accent: "#2FC274",
  body: "paper",
  size: 0.6,
  simple: "ticket-check",
  line: `<g data-part="base"><path class="s" d="M4.5 19 V14.5 A4.5 4.5 0 0 1 9 10 H39 A4.5 4.5 0 0 1 43.5 14.5 V19 A5 5 0 0 0 43.5 29 V33.5 A4.5 4.5 0 0 1 39 38 H9 A4.5 4.5 0 0 1 4.5 33.5 V29 A5 5 0 0 0 4.5 19 Z"/></g><g data-part="mark"><path class="liq" d="M17 24.5 L22 29.5 L31.5 19"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M4.5 19 V14.5 A4.5 4.5 0 0 1 9 10 H39 A4.5 4.5 0 0 1 43.5 14.5 V19 A5 5 0 0 0 43.5 29 V33.5 A4.5 4.5 0 0 1 39 38 H9 A4.5 4.5 0 0 1 4.5 33.5 V29 A5 5 0 0 0 4.5 19 Z"/></g><g data-part="mark"><path class="ko i" d="M17 24.5 L22 29.5 L31.5 19"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M4.5 19 V14.5 A4.5 4.5 0 0 1 9 10 H39 A4.5 4.5 0 0 1 43.5 14.5 V19 A5 5 0 0 0 43.5 29 V33.5 A4.5 4.5 0 0 1 39 38 H9 A4.5 4.5 0 0 1 4.5 33.5 V29 A5 5 0 0 0 4.5 19 Z" fill="#FF5C93" stroke="#FF5C93"/></g><g data-part="mark"><path d="M17 24.5 L22 29.5 L31.5 19" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", part: "base", pivot: [24, 24], amp: 6, cycles: 1, tone: "none", sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.25, sfx: "success", delay: 150}],
};
