// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "ticket-edit-simple",
  label: "Ticket edit simple",
  group: "Tickets & parcels",
  story: "Ticket flicks, pencil scribbles",
  color: "#FF5C93",
  accent: "#FF8F4A",
  body: "paper",
  size: 0.6,
  simple: "ticket-edit",
  line: `<g data-part="base"><path class="s" d="M24.52 9.08 H9.12 A3.96 3.96 0 0 0 5.16 13.04 V17 a4.4 4.4 0 0 1 0 8.8 v3.96 A3.96 3.96 0 0 0 9.12 33.72 H24.52"/><path class="s n" d="M25.5 33.72 L24.52 33.72 L24.52 9.08 L32.88 9.08 L33.36 9.11 L34.28 9.34 L34.72 9.53 L35.51 10.08 L36.14 10.79 L36.58 11.64 L36.72 12.09 L36.84 13.04 L36.84 17 L36.35 17.03 L35.39 17.25 L34.5 17.67 L34.1 17.96 L33.4 18.66 L33.11 19.06 L32.88 19.49 L32.55 20.42 L32.47 20.91 L32.47 21.89 L32.69 22.85 L32.88 23.31 L33.4 24.14 L34.1 24.84 L33.71 25.58 L31.85 27.51 L30.84 28.44 L30.26 29.11 L25.95 33.33 Z"/><circle class="pt" cx="24.52" cy="16.12" r="2.4"/><circle class="pt" cx="24.52" cy="21.4" r="2.4"/><circle class="pt" cx="24.52" cy="26.68" r="2.4"/><path d="M24.52 9.08 L33.38 9.11 L33.86 9.2 L34.34 9.36 L35 9.7 L35.4 9.99 L35.77 10.33 L36.22 10.92 L36.56 11.58 L36.72 12.06 L36.81 12.54 L36.84 17 L36.1 17.06 L35.39 17.25 L34.71 17.55 L34.1 17.96 L33.56 18.47 L32.99 19.27 L32.69 19.95 L32.5 20.66 L32.45 21.15 L32.47 21.89 L32.55 22.38 L32.77 23.08 L32.99 23.53 L33.4 24.14 L34.1 24.84"/></g><g data-part="mark"><path class="s ac" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M24.52 9.08 H9.12 A3.96 3.96 0 0 0 5.16 13.04 V17 a4.4 4.4 0 0 1 0 8.8 v3.96 A3.96 3.96 0 0 0 9.12 33.72 H24.52"/><path class="b" d="M24.52 9.08 h8.36 A3.96 3.96 0 0 1 36.84 13.04 V17 a4.4 4.4 0 0 0 0 8.8 v3.96 a3.96 3.96 0 0 1 -3.96 3.96 H24.52"/><circle class="ko pt" cx="24.52" cy="16.12" r="2.4"/><circle class="ko pt" cx="24.52" cy="21.4" r="2.4"/><circle class="ko pt" cx="24.52" cy="26.68" r="2.4"/></g><path class="gap b" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/><g data-part="mark"><path class="i" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M24.52 9.08 H9.12 A3.96 3.96 0 0 0 5.16 13.04 V17 a4.4 4.4 0 0 1 0 8.8 v3.96 A3.96 3.96 0 0 0 9.12 33.72 H24.52" fill="#FF5C93" stroke="#FF5C93"/><path d="M24.52 9.08 h8.36 A3.96 3.96 0 0 1 36.84 13.04 V17 a4.4 4.4 0 0 0 0 8.8 v3.96 a3.96 3.96 0 0 1 -3.96 3.96 H24.52" fill="#FF5C93" stroke="#FF5C93"/><circle cx="24.52" cy="16.12" r="2.4" fill="#fff"/><circle cx="24.52" cy="21.4" r="2.4" fill="#fff"/><circle cx="24.52" cy="26.68" r="2.4" fill="#fff"/></g><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 24], amp: 8, cycles: 1, tone: "none", sfx: "snip", part: "base"}, {verb: "ring", part: "mark", pivot: [42.5, 30.5], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150}],
};
