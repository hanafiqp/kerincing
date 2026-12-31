// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "invoice-simple",
  label: "Invoice simple",
  group: "Payments",
  story: "Gets pressed",
  color: "#22A06B",
  simple: "invoice",
  line: `<path class="s" d="M9 42 V10 A5 5 0 0 1 14 5 H34 A5 5 0 0 1 39 10 V42 L34 38.5 L29 42 L24 38.5 L19 42 L14 38.5 Z"/><g data-part="stamp"><path d="M29.88 17.02 C29.04 14.67 26.8 13.38 24 13.38 C20.36 13.38 18.12 15 18.12 17.41 C18.12 22.96 30.16 20.04 30.16 25.53 C30.16 28.11 27.64 29.62 24 29.62 C20.92 29.62 18.62 28.22 17.84 25.87 M24 10.3 L24 13.38 M24 29.62 L24 32.7"/></g>`,
  glyph: `<path class="b" d="M9 42 V10 A5 5 0 0 1 14 5 H34 A5 5 0 0 1 39 10 V42 L34 38.5 L29 42 L24 38.5 L19 42 L14 38.5 Z"/><g data-part="stamp"><path class="ko i" d="M29.88 17.02 C29.04 14.67 26.8 13.38 24 13.38 C20.36 13.38 18.12 15 18.12 17.41 C18.12 22.96 30.16 20.04 30.16 25.53 C30.16 28.11 27.64 29.62 24 29.62 C20.92 29.62 18.62 28.22 17.84 25.87"/><path class="ko i" d="M24 10.3 L24 13.38"/><path class="ko i" d="M24 29.62 L24 32.7"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 42 V10 A5 5 0 0 1 14 5 H34 A5 5 0 0 1 39 10 V42 L34 38.5 L29 42 L24 38.5 L19 42 L14 38.5 Z" fill="#22A06B" stroke="#22A06B"/><g data-part="stamp"><path d="M29.88 17.02 C29.04 14.67 26.8 13.38 24 13.38 C20.36 13.38 18.12 15 18.12 17.41 C18.12 22.96 30.16 20.04 30.16 25.53 C30.16 28.11 27.64 29.62 24 29.62 C20.92 29.62 18.62 28.22 17.84 25.87" fill="none" stroke="#fff"/><path d="M24 10.3 L24 13.38" fill="none" stroke="#fff"/><path d="M24 29.62 L24 32.7" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {stamp: null},
  motion: [{verb: "press", part: "stamp", depth: 2, material: "stapler"}],
};
