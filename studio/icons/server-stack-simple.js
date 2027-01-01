// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "server-stack-simple",
  label: "Server stack simple",
  group: "Cloud & servers",
  story: "Three units blink in turn",
  color: "#3F8CFF",
  body: "metal",
  size: 1.8,
  simple: "server-stack",
  line: `<g data-part="unit2"><path class="s" d="M9 19 H39 A4 4 0 0 1 43 23 V25 A4 4 0 0 1 39 29 H9 A4 4 0 0 1 5 25 V23 A4 4 0 0 1 9 19 Z"/><g data-part="led2"><circle class="pt" cx="35" cy="24" r="2.1"/></g></g><g data-part="unit3"><path class="s" d="M9 33.5 H39 A4 4 0 0 1 43 37.5 V39.5 A4 4 0 0 1 39 43.5 H9 A4 4 0 0 1 5 39.5 V37.5 A4 4 0 0 1 9 33.5 Z"/><g data-part="led3"><circle class="pt" cx="35" cy="38.5" r="2.1"/></g></g><g data-part="unit1"><path class="s" d="M9 4.5 H39 A4 4 0 0 1 43 8.5 V10.5 A4 4 0 0 1 39 14.5 H9 A4 4 0 0 1 5 10.5 V8.5 A4 4 0 0 1 9 4.5 Z"/><g data-part="led1"><circle class="pt" cx="35" cy="9.5" r="2.1"/></g></g>`,
  glyph: `<g data-part="unit2"><path class="b" d="M9 19 H39 A4 4 0 0 1 43 23 V25 A4 4 0 0 1 39 29 H9 A4 4 0 0 1 5 25 V23 A4 4 0 0 1 9 19 Z"/><g data-part="led2"><circle class="ko pt" cx="35" cy="24" r="2.1"/></g></g><g data-part="unit3"><path class="b" d="M9 33.5 H39 A4 4 0 0 1 43 37.5 V39.5 A4 4 0 0 1 39 43.5 H9 A4 4 0 0 1 5 39.5 V37.5 A4 4 0 0 1 9 33.5 Z"/><g data-part="led3"><circle class="ko pt" cx="35" cy="38.5" r="2.1"/></g></g><g data-part="unit1"><path class="b" d="M9 4.5 H39 A4 4 0 0 1 43 8.5 V10.5 A4 4 0 0 1 39 14.5 H9 A4 4 0 0 1 5 10.5 V8.5 A4 4 0 0 1 9 4.5 Z"/><g data-part="led1"><circle class="ko pt" cx="35" cy="9.5" r="2.1"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="unit2"><path d="M9 19 H39 A4 4 0 0 1 43 23 V25 A4 4 0 0 1 39 29 H9 A4 4 0 0 1 5 25 V23 A4 4 0 0 1 9 19 Z" fill="#3F8CFF" stroke="#3F8CFF"/><g data-part="led2"><circle cx="35" cy="24" r="2.1" fill="#fff"/></g></g><g data-part="unit3"><path d="M9 33.5 H39 A4 4 0 0 1 43 37.5 V39.5 A4 4 0 0 1 39 43.5 H9 A4 4 0 0 1 5 39.5 V37.5 A4 4 0 0 1 9 33.5 Z" fill="#3F8CFF" stroke="#3F8CFF"/><g data-part="led3"><circle cx="35" cy="38.5" r="2.1" fill="#fff"/></g></g><g data-part="unit1"><path d="M9 4.5 H39 A4 4 0 0 1 43 8.5 V10.5 A4 4 0 0 1 39 14.5 H9 A4 4 0 0 1 5 10.5 V8.5 A4 4 0 0 1 9 4.5 Z" fill="#3F8CFF" stroke="#3F8CFF"/><g data-part="led1"><circle cx="35" cy="9.5" r="2.1" fill="#fff"/></g></g></g></svg>`,
  parts: {unit2: null, led2: "unit2", unit3: null, led3: "unit3", unit1: null, led1: "unit1"},
  motion: [{verb: "pop", part: "led1", scale: 1.45, delay: 0, sfx: "beep"}, {verb: "pop", part: "led2", scale: 1.45, delay: 130, sfx: "none"}, {verb: "pop", part: "led3", scale: 1.45, delay: 260, sfx: "none"}],
};
