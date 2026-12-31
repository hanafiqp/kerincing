// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "ticket-off-simple",
  label: "Ticket off simple",
  group: "Tickets & parcels",
  story: "Ticket flicks, line strikes it out",
  color: "#FF5C93",
  accent: "#FFC83D",
  body: "paper",
  size: 0.6,
  simple: "ticket-off",
  line: `<g data-part="base"><path class="s" d="M6 15.25 L6 19 L6.75 19.06 L7.71 19.3 L8.61 19.73 L9.4 20.33 L9.91 20.88 L10.45 21.72 L10.81 22.65 L10.99 23.63 L10.96 24.62 L10.74 25.59 L10.33 26.5 L9.91 27.12 L9.58 27.49 L8.82 28.13 L7.94 28.61 L6.99 28.9 L6 29 L6 33.5 L6.06 34.23 L6.16 34.7 L6.42 35.39 L6.78 36.03 L7.23 36.59 L7.97 37.22 L8.61 37.58 L9.53 37.89 L10.26 37.99 L28 38"/><path class="s" d="M28 10 L37.5 10 L38.23 10.06 L39.17 10.32 L40.03 10.78 L40.77 11.41 L41.36 12.18 L41.76 13.06 L41.97 14.01 L42 19 L41.01 19.1 L40.06 19.39 L39.18 19.87 L38.42 20.51 L37.8 21.29 L37.35 22.17 L37.08 23.13 L37 24.12 L37.13 25.11 L37.44 26.06 L37.94 26.92 L38.6 27.67 L39.18 28.13 L40.06 28.61 L41.01 28.9 L42 29 L42 32.75"/><path d="M28 10 L19.25 10"/><circle class="pt" cx="28" cy="18" r="2.4"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M28 10H10.5A4.5 4.5 0 0 0 6 14.5V19a5 5 0 0 1 0 10v4.5A4.5 4.5 0 0 0 10.5 38H28"/><path class="b" d="M28 10h9.5A4.5 4.5 0 0 1 42 14.5V19a5 5 0 0 0 0 10v4.5a4.5 4.5 0 0 1-4.5 4.5H28"/><circle class="ko pt" cx="28" cy="18" r="2.4"/><circle class="ko pt" cx="28" cy="24" r="2.4"/><circle class="ko pt" cx="28" cy="30" r="2.4"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M28 10H10.5A4.5 4.5 0 0 0 6 14.5V19a5 5 0 0 1 0 10v4.5A4.5 4.5 0 0 0 10.5 38H28" fill="#FF5C93" stroke="#FF5C93"/><path d="M28 10h9.5A4.5 4.5 0 0 1 42 14.5V19a5 5 0 0 0 0 10v4.5a4.5 4.5 0 0 1-4.5 4.5H28" fill="#FF5C93" stroke="#FF5C93"/><circle cx="28" cy="18" r="2.4" fill="#fff"/><circle cx="28" cy="24" r="2.4" fill="#fff"/><circle cx="28" cy="30" r="2.4" fill="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 24], amp: 8, cycles: 1, tone: "none", sfx: "snip", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
