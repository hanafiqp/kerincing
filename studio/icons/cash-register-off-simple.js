// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cash-register-off-simple",
  label: "Cash register off simple",
  group: "Checkout actions",
  story: "Drawer rings, line strikes it out",
  color: "#3CC4A0",
  accent: "#FF5263",
  body: "metal",
  size: 1.6,
  simple: "cash-register-off",
  line: `<g data-part="base"><path class="s" d="M32.75 42 L8.76 41.99 L8.04 41.88 L7.36 41.65 L6.73 41.29 L6.17 40.83 L5.71 40.27 L5.46 39.86 L5.18 39.19 L5.07 38.72 L5 38 L5.01 33.76 L5.12 33.04 L5.46 32.14 L6.01 31.35 L6.53 30.85 L6.93 30.58 L7.58 30.26 L8.04 30.12 L8.76 30.01 L20.75 30"/><path class="s" d="M23.75 14.5 L31.5 14.5 L31.98 14.53 L32.68 14.69 L33.35 14.97 L33.95 15.37 L34.31 15.69 L34.63 16.05 L35.02 16.66 L35.35 17.56 L37.69 28.54"/><path d="M10 30 L11.87 21.22 M20.5 11.25 L20.5 7.5 L20.61 6.77 L20.8 6.32 L21.23 5.73 L21.61 5.42 L22.04 5.19 L22.51 5.05 L23 5 L33.5 5 L34.23 5.11 L34.89 5.42 L35.43 5.91 L35.81 6.54 L35.95 7.01 L36 7.5 L36 15.5"/><path d="M39.24 30.01 L39.96 30.12 L40.64 30.35 L41.27 30.71 L41.83 31.17 L42.29 31.73 L42.65 32.36 L42.88 33.04 L42.99 33.76"/><path d="M21 36 L26.75 36"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9 30 H39 A4 4 0 0 1 43 34 V38 A4 4 0 0 1 39 42 H9 A4 4 0 0 1 5 38 V34 A4 4 0 0 1 9 30 Z"/><path class="gap b" d="M10 30 L12.6 17.8 A4 4 0 0 1 16.5 14.5 H31.5 A4 4 0 0 1 35.4 17.8 L38 30"/><path class="b" d="M10 30 L12.6 17.8 A4 4 0 0 1 16.5 14.5 H31.5 A4 4 0 0 1 35.4 17.8 L38 30"/><path class="i" d="M20.5 14.5 V7.5 A2.5 2.5 0 0 1 23 5 H33.5 A2.5 2.5 0 0 1 36 7.5 V15.5"/><circle class="ko pt" cx="17.5" cy="22.3" r="2.4"/><circle class="ko pt" cx="24" cy="22.3" r="2.4"/><circle class="ko pt" cx="30.5" cy="22.3" r="2.4"/><path class="ko i" d="M21 36 H27"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9 30 H39 A4 4 0 0 1 43 34 V38 A4 4 0 0 1 39 42 H9 A4 4 0 0 1 5 38 V34 A4 4 0 0 1 9 30 Z" fill="#3CC4A0" stroke="#3CC4A0"/><path d="M10 30 L12.6 17.8 A4 4 0 0 1 16.5 14.5 H31.5 A4 4 0 0 1 35.4 17.8 L38 30" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M10 30 L12.6 17.8 A4 4 0 0 1 16.5 14.5 H31.5 A4 4 0 0 1 35.4 17.8 L38 30" fill="#3CC4A0" stroke="#3CC4A0"/><path d="M20.5 14.5 V7.5 A2.5 2.5 0 0 1 23 5 H33.5 A2.5 2.5 0 0 1 36 7.5 V15.5" fill="none" stroke="#3CC4A0"/><circle cx="17.5" cy="22.3" r="2.4" fill="#fff"/><circle cx="24" cy="22.3" r="2.4" fill="#fff"/><circle cx="30.5" cy="22.3" r="2.4" fill="#fff"/><path d="M21 36 H27" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.8, sfx: "jingle", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
