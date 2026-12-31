// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cash-register-simple",
  label: "Cash register simple",
  group: "Front desk",
  story: "Key pressed, ding, drawer slides out",
  color: "#3CC4A0",
  simple: "cash-register",
  line: `<g data-part="drawer"><path class="s" d="M9 30 H39 A4 4 0 0 1 43 34 V38 A4 4 0 0 1 39 42 H9 A4 4 0 0 1 5 38 V34 A4 4 0 0 1 9 30 Z"/><path d="M21 36 H27"/></g><path class="s" d="M10 30 L12.6 17.8 A4 4 0 0 1 16.5 14.5 H31.5 A4 4 0 0 1 35.4 17.8 L38 30"/><path d="M20.5 14.5 V7.5 A2.5 2.5 0 0 1 23 5 H33.5 A2.5 2.5 0 0 1 36 7.5 V15.5"/><g data-part="key"><circle class="pt" cx="17.5" cy="22.3" r="2.4"/><circle class="pt" cx="24" cy="22.3" r="2.4"/><circle class="pt" cx="30.5" cy="22.3" r="2.4"/></g>`,
  glyph: `<g data-part="drawer"><path class="b" d="M9 30 H39 A4 4 0 0 1 43 34 V38 A4 4 0 0 1 39 42 H9 A4 4 0 0 1 5 38 V34 A4 4 0 0 1 9 30 Z"/><path class="ko i" d="M21 36 H27"/></g><path class="gap b" d="M10 30 L12.6 17.8 A4 4 0 0 1 16.5 14.5 H31.5 A4 4 0 0 1 35.4 17.8 L38 30"/><path class="b" d="M10 30 L12.6 17.8 A4 4 0 0 1 16.5 14.5 H31.5 A4 4 0 0 1 35.4 17.8 L38 30"/><path class="i" d="M20.5 14.5 V7.5 A2.5 2.5 0 0 1 23 5 H33.5 A2.5 2.5 0 0 1 36 7.5 V15.5"/><g data-part="key"><circle class="ko pt" cx="17.5" cy="22.3" r="2.4"/><circle class="ko pt" cx="24" cy="22.3" r="2.4"/><circle class="ko pt" cx="30.5" cy="22.3" r="2.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="drawer"><path d="M9 30 H39 A4 4 0 0 1 43 34 V38 A4 4 0 0 1 39 42 H9 A4 4 0 0 1 5 38 V34 A4 4 0 0 1 9 30 Z" fill="#3CC4A0" stroke="#3CC4A0"/><path d="M21 36 H27" fill="none" stroke="#fff"/></g><path d="M10 30 L12.6 17.8 A4 4 0 0 1 16.5 14.5 H31.5 A4 4 0 0 1 35.4 17.8 L38 30" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M10 30 L12.6 17.8 A4 4 0 0 1 16.5 14.5 H31.5 A4 4 0 0 1 35.4 17.8 L38 30" fill="#3CC4A0" stroke="#3CC4A0"/><path d="M20.5 14.5 V7.5 A2.5 2.5 0 0 1 23 5 H33.5 A2.5 2.5 0 0 1 36 7.5 V15.5" fill="none" stroke="#3CC4A0"/><g data-part="key"><circle cx="17.5" cy="22.3" r="2.4" fill="#fff"/><circle cx="24" cy="22.3" r="2.4" fill="#fff"/><circle cx="30.5" cy="22.3" r="2.4" fill="#fff"/></g></g></svg>`,
  parts: {drawer: null, key: null},
  motion: [{verb: "press", part: "key", depth: 1.5, sfx: "coin", ding: 1568}, {verb: "slide", part: "drawer", by: [0, 2], hold: 420, delay: 120, material: "drawer"}],
};
