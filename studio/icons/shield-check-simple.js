// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shield-check-simple",
  label: "Shield check simple",
  group: "Access",
  story: "Shield takes a hit, check lands",
  color: "#6C8CFF",
  body: "metal",
  size: 1.5,
  simple: "shield-check",
  line: `<g data-part="shield"><path class="s" d="M24 4.8 L39.5 10.5 V22.5 C39.5 32.5 33 39.8 24 43.2 C15 39.8 8.5 32.5 8.5 22.5 V10.5 Z"/><g data-part="mark"><path d="M17 24 L22 29 L31.5 18.5"/></g></g>`,
  glyph: `<g data-part="shield"><path class="b" d="M24 4.8 L39.5 10.5 V22.5 C39.5 32.5 33 39.8 24 43.2 C15 39.8 8.5 32.5 8.5 22.5 V10.5 Z"/><g data-part="mark"><path class="ko i" d="M17 24 L22 29 L31.5 18.5"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="shield"><path d="M24 4.8 L39.5 10.5 V22.5 C39.5 32.5 33 39.8 24 43.2 C15 39.8 8.5 32.5 8.5 22.5 V10.5 Z" fill="#6C8CFF" stroke="#6C8CFF"/><g data-part="mark"><path d="M17 24 L22 29 L31.5 18.5" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {shield: null, mark: "shield"},
  motion: [{verb: "press", part: "shield", depth: 2, sfx: "clink"}, {verb: "pop", part: "mark", scale: 1.25, sfx: "success", delay: 150}],
};
