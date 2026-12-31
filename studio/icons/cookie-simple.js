// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cookie-simple",
  label: "Cookie simple",
  group: "Food",
  story: "Loses a crumb",
  color: "#D99A52",
  accent: "#B87432",
  body: "food",
  size: 0.3,
  simple: "cookie",
  line: `<g data-part="cookie"><path class="s" d="M24 5.5 A18.5 18.5 0 1 0 42.5 24 A7 7 0 0 1 33.8 15 A7 7 0 0 1 24 5.5 Z"/><circle class="pt" cx="16.5" cy="19" r="2.7"/><circle class="pt" cx="17" cy="31" r="2.7"/><circle class="pt" cx="29" cy="32.5" r="2.7"/><circle class="pt" cx="26" cy="23.5" r="2.7"/></g><g data-part="crumb"><circle class="pt" cx="40" cy="9.5" r="2.7"/></g>`,
  glyph: `<g data-part="cookie"><path class="b" d="M24 5.5 A18.5 18.5 0 1 0 42.5 24 A7 7 0 0 1 33.8 15 A7 7 0 0 1 24 5.5 Z"/><circle class="ko pt" cx="16.5" cy="19" r="2.7"/><circle class="ko pt" cx="17" cy="31" r="2.7"/><circle class="ko pt" cx="29" cy="32.5" r="2.7"/><circle class="ko pt" cx="26" cy="23.5" r="2.7"/></g><g data-part="crumb"><circle class="pt" cx="40" cy="9.5" r="2.7"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cookie"><path d="M24 5.5 A18.5 18.5 0 1 0 42.5 24 A7 7 0 0 1 33.8 15 A7 7 0 0 1 24 5.5 Z" fill="#D99A52" stroke="#D99A52"/><circle cx="16.5" cy="19" r="2.7" fill="#fff"/><circle cx="17" cy="31" r="2.7" fill="#fff"/><circle cx="29" cy="32.5" r="2.7" fill="#fff"/><circle cx="26" cy="23.5" r="2.7" fill="#fff"/></g><g data-part="crumb"><circle cx="40" cy="9.5" r="2.7" fill="#D99A52"/></g></g></svg>`,
  parts: {cookie: null, crumb: null},
  motion: [{verb: "press", part: "cookie", depth: 2, sfx: "crunch"}, {verb: "slide", part: "crumb", by: [2.4, 3], hold: 50, sfx: "none", delay: 60}],
};
