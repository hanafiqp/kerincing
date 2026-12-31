// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "ticket-simple",
  label: "Ticket simple",
  group: "Travel",
  story: "Tears off",
  color: "#FF5C93",
  simple: "ticket",
  line: `<g data-part="ticket"><g data-part="main"><path class="s" d="M28 10H10.5A4.5 4.5 0 0 0 6 14.5V19a5 5 0 0 1 0 10v4.5A4.5 4.5 0 0 0 10.5 38H28"/><circle class="pt" cx="28" cy="18" r="2.4"/><circle class="pt" cx="28" cy="24" r="2.4"/><circle class="pt" cx="28" cy="30" r="2.4"/></g><g data-part="stub"><path class="s" d="M28 10h9.5A4.5 4.5 0 0 1 42 14.5V19a5 5 0 0 0 0 10v4.5a4.5 4.5 0 0 1-4.5 4.5H28"/></g></g>`,
  glyph: `<g data-part="ticket"><g data-part="main"><path class="b" d="M28 10H10.5A4.5 4.5 0 0 0 6 14.5V19a5 5 0 0 1 0 10v4.5A4.5 4.5 0 0 0 10.5 38H28"/><circle class="ko pt" cx="28" cy="18" r="2.4"/><circle class="ko pt" cx="28" cy="24" r="2.4"/><circle class="ko pt" cx="28" cy="30" r="2.4"/></g><g data-part="stub"><path class="b" d="M28 10h9.5A4.5 4.5 0 0 1 42 14.5V19a5 5 0 0 0 0 10v4.5a4.5 4.5 0 0 1-4.5 4.5H28"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="ticket"><g data-part="main"><path d="M28 10H10.5A4.5 4.5 0 0 0 6 14.5V19a5 5 0 0 1 0 10v4.5A4.5 4.5 0 0 0 10.5 38H28" fill="#FF5C93" stroke="#FF5C93"/><circle cx="28" cy="18" r="2.4" fill="#fff"/><circle cx="28" cy="24" r="2.4" fill="#fff"/><circle cx="28" cy="30" r="2.4" fill="#fff"/></g><g data-part="stub"><path d="M28 10h9.5A4.5 4.5 0 0 1 42 14.5V19a5 5 0 0 0 0 10v4.5a4.5 4.5 0 0 1-4.5 4.5H28" fill="#FF5C93" stroke="#FF5C93"/></g></g></g></svg>`,
  parts: {ticket: null, main: "ticket", stub: "ticket"},
  motion: [{verb: "tear", a: "main", b: "stub", whole: "ticket", hingeA: [28, 38], hingeB: [28, 38], angleA: -3, angleB: 6, driftB: [0.6, 0]}],
};
