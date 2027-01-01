// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "remote-control-simple",
  label: "Remote control simple",
  group: "Gadgets",
  story: "Next channel",
  color: "#5B6BD6",
  accent: "#FF5263",
  body: "plastic",
  size: 0.3,
  simple: "remote-control",
  line: `<g data-part="remote"><path class="s" d="M19 4.5 H29 A6 6 0 0 1 35 10.5 V37.5 A6 6 0 0 1 29 43.5 H19 A6 6 0 0 1 13 37.5 V10.5 A6 6 0 0 1 19 4.5 Z"/><g data-part="power"><circle class="pt" cx="24" cy="14" r="3.2"/></g><path d="M21 24.5 H27 M21 33 H27"/></g>`,
  glyph: `<g data-part="remote"><path class="b" d="M19 4.5 H29 A6 6 0 0 1 35 10.5 V37.5 A6 6 0 0 1 29 43.5 H19 A6 6 0 0 1 13 37.5 V10.5 A6 6 0 0 1 19 4.5 Z"/><g data-part="power"><circle class="ko pt" cx="24" cy="14" r="3.2"/></g><path class="ko i" d="M21 24.5 H27"/><path class="ko i" d="M21 33 H27"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="remote"><path d="M19 4.5 H29 A6 6 0 0 1 35 10.5 V37.5 A6 6 0 0 1 29 43.5 H19 A6 6 0 0 1 13 37.5 V10.5 A6 6 0 0 1 19 4.5 Z" fill="#5B6BD6" stroke="#5B6BD6"/><g data-part="power"><circle cx="24" cy="14" r="3.2" fill="#fff"/></g><path d="M21 24.5 H27" fill="none" stroke="#fff"/><path d="M21 33 H27" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {remote: null, power: "remote"},
  motion: [{verb: "press", part: "power", depth: 2, sfx: "beep"}],
};
