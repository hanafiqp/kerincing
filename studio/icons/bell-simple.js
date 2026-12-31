// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bell-simple",
  label: "Concierge bell simple",
  group: "Front desk",
  story: "Gets pressed, then swings",
  color: "#FFC23D",
  simple: "bell",
  line: `<g data-part="dome"><path class="s" d="M7 33 A17 17 0 0 1 41 33 Z"/></g><g data-part="button"><path d="M24 16 V8.5 M18.5 8.5 H29.5"/></g><path d="M4.5 41 H43.5"/>`,
  glyph: `<g data-part="dome"><path class="b" d="M7 33 A17 17 0 0 1 41 33 Z"/></g><g data-part="button"><path class="i" d="M24 16 V8.5"/><path class="i" d="M18.5 8.5 H29.5"/></g><path class="i" d="M4.5 41 H43.5"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="dome"><path d="M7 33 A17 17 0 0 1 41 33 Z" fill="#FFC23D" stroke="#FFC23D"/></g><g data-part="button"><path d="M24 16 V8.5" fill="none" stroke="#FFC23D"/><path d="M18.5 8.5 H29.5" fill="none" stroke="#FFC23D"/></g><path d="M4.5 41 H43.5" fill="none" stroke="#FFC23D"/></g></svg>`,
  parts: {dome: null, button: null},
  motion: [{verb: "press", part: "button", depth: 2.5}, {verb: "ring", part: "dome", pivot: [24, 33], amp: 3.5, cycles: 2, tone: "bell", pitch: 1568, delay: 60}],
};
