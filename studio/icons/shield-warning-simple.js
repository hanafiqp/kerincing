// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shield-warning-simple",
  label: "Shield warning simple",
  group: "Access",
  story: "Shield takes a hit, warning wobbles",
  color: "#6C8CFF",
  body: "metal",
  size: 1.5,
  simple: "shield-warning",
  line: `<g data-part="shield"><path class="s" d="M24 4.8 L39.5 10.5 V22.5 C39.5 32.5 33 39.8 24 43.2 C15 39.8 8.5 32.5 8.5 22.5 V10.5 Z"/><g data-part="mark"><path d="M24 15 V24.5"/><circle class="pt" cx="24" cy="32.5" r="2.7"/></g></g>`,
  glyph: `<g data-part="shield"><path class="b" d="M24 4.8 L39.5 10.5 V22.5 C39.5 32.5 33 39.8 24 43.2 C15 39.8 8.5 32.5 8.5 22.5 V10.5 Z"/><g data-part="mark"><path class="ko i" d="M24 15 V24.5"/><circle class="ko pt" cx="24" cy="32.5" r="2.7"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="shield"><path d="M24 4.8 L39.5 10.5 V22.5 C39.5 32.5 33 39.8 24 43.2 C15 39.8 8.5 32.5 8.5 22.5 V10.5 Z" fill="#6C8CFF" stroke="#6C8CFF"/><g data-part="mark"><path d="M24 15 V24.5" fill="none" stroke="#fff"/><circle cx="24" cy="32.5" r="2.7" fill="#fff"/></g></g></g></svg>`,
  parts: {shield: null, mark: "shield"},
  motion: [{verb: "press", part: "shield", depth: 2, sfx: "clink"}, {verb: "ring", part: "mark", pivot: [24, 33.7], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
