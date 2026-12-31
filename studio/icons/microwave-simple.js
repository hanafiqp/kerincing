// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "microwave-simple",
  label: "Microwave simple",
  group: "Food & drink",
  story: "Start beeps, inside lights up",
  color: "#7C5CFF",
  simple: "microwave",
  line: `<path class="s" d="M9 9 H39 A5 5 0 0 1 44 14 V34 A5 5 0 0 1 39 39 H9 A5 5 0 0 1 4 34 V14 A5 5 0 0 1 9 9 Z"/><path d="M31.5 9 V39"/><g data-part="screen"><path d="M11 24 C13.2 19.5 15.8 19.5 17.8 24 S22.3 28.5 24.5 24"/></g><g data-part="button"><circle class="pt" cx="37.8" cy="18.5" r="2.4"/></g><circle class="pt" cx="37.8" cy="27" r="2.4"/>`,
  glyph: `<path class="b" d="M9 9 H39 A5 5 0 0 1 44 14 V34 A5 5 0 0 1 39 39 H9 A5 5 0 0 1 4 34 V14 A5 5 0 0 1 9 9 Z"/><g data-part="screen"><path class="ko i" d="M11 24 C13.2 19.5 15.8 19.5 17.8 24 S22.3 28.5 24.5 24"/></g><g data-part="button"><circle class="ko pt" cx="37.8" cy="18.5" r="2.4"/></g><path class="ko i" d="M31.5 9 V39"/><circle class="ko pt" cx="37.8" cy="27" r="2.4"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 9 H39 A5 5 0 0 1 44 14 V34 A5 5 0 0 1 39 39 H9 A5 5 0 0 1 4 34 V14 A5 5 0 0 1 9 9 Z" fill="#7C5CFF" stroke="#7C5CFF"/><g data-part="screen"><path d="M11 24 C13.2 19.5 15.8 19.5 17.8 24 S22.3 28.5 24.5 24" fill="none" stroke="#fff"/></g><g data-part="button"><circle cx="37.8" cy="18.5" r="2.4" fill="#fff"/></g><path d="M31.5 9 V39" fill="none" stroke="#fff"/><circle cx="37.8" cy="27" r="2.4" fill="#fff"/></g></svg>`,
  parts: {screen: null, button: null},
  motion: [{verb: "press", part: "button", depth: 1, glow: ["screen"], ding: 1760}],
};
