// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "rss-simple",
  label: "Rss simple",
  group: "Gadgets",
  story: "News drifts out",
  color: "#FF8A3D",
  body: "ui",
  size: 0.2,
  simple: "rss",
  line: `<g data-part="dot"><circle class="pt" cx="10" cy="38" r="3.8"/></g><g data-part="waves"><path class="liq" d="M7.5 22 A18.5 18.5 0 0 1 26 40.5 M7.5 7.5 A33 33 0 0 1 40.5 40.5"/></g>`,
  glyph: `<g data-part="dot"><circle class="pt" cx="10" cy="38" r="3.8"/></g><g data-part="waves"><path class="i o" d="M7.5 22 A18.5 18.5 0 0 1 26 40.5"/><path class="i o" d="M7.5 7.5 A33 33 0 0 1 40.5 40.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="dot"><circle cx="10" cy="38" r="3.8" fill="#FF8A3D"/></g><g data-part="waves"><path d="M7.5 22 A18.5 18.5 0 0 1 26 40.5" fill="none" stroke="#FF8A3D" stroke-width="4.8"/><path d="M7.5 7.5 A33 33 0 0 1 40.5 40.5" fill="none" stroke="#FF8A3D" stroke-width="4.8"/></g></g></svg>`,
  parts: {dot: null, waves: null},
  motion: [{verb: "pop", part: "dot", scale: 1.24, sfx: "beep"}, {verb: "slide", part: "waves", by: [2, -2], hold: 50, sfx: "none", delay: 90}],
};
