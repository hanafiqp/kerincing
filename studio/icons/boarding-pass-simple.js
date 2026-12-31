// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "boarding-pass-simple",
  label: "Boarding pass simple",
  group: "Travel",
  story: "Stub tears off at the gate",
  color: "#6E7BFF",
  simple: "boarding-pass",
  line: `<g data-part="pass"><g data-part="main"><path class="s" d="M34 9.5 H9 A4.5 4.5 0 0 0 4.5 14 V34 A4.5 4.5 0 0 0 9 38.5 H34"/><path class="s ac" d="M24.51 17.99 L20.9 22.8 L22.41 31.51 L17.9 25.8 L14.65 28.57 L14.71 31.99 L13.09 29.41 L10.51 27.79 L13.93 27.85 L16.7 24.6 L10.99 20.09 L19.7 21.6 Z"/></g><g data-part="stub"><path d="M34 9.5 H39 A4.5 4.5 0 0 1 43.5 14 V34 A4.5 4.5 0 0 1 39 38.5 H34 M34 18 V20.5 M34 27.5 V30"/></g></g>`,
  glyph: `<g data-part="pass"><g data-part="main"><path class="b" d="M34 9.5 H9 A4.5 4.5 0 0 0 4.5 14 V34 A4.5 4.5 0 0 0 9 38.5 H34"/><path class="ko b" d="M24.51 17.99 L20.9 22.8 L22.41 31.51 L17.9 25.8 L14.65 28.57 L14.71 31.99 L13.09 29.41 L10.51 27.79 L13.93 27.85 L16.7 24.6 L10.99 20.09 L19.7 21.6 Z"/></g><g data-part="stub"><path class="i" d="M34 9.5 H39 A4.5 4.5 0 0 1 43.5 14 V34 A4.5 4.5 0 0 1 39 38.5 H34"/><path class="i" d="M34 18 V20.5"/><path class="i" d="M34 27.5 V30"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="pass"><g data-part="main"><path d="M34 9.5 H9 A4.5 4.5 0 0 0 4.5 14 V34 A4.5 4.5 0 0 0 9 38.5 H34" fill="#6E7BFF" stroke="#6E7BFF"/><path d="M24.51 17.99 L20.9 22.8 L22.41 31.51 L17.9 25.8 L14.65 28.57 L14.71 31.99 L13.09 29.41 L10.51 27.79 L13.93 27.85 L16.7 24.6 L10.99 20.09 L19.7 21.6 Z" fill="#fff" stroke="#fff"/></g><g data-part="stub"><path d="M34 9.5 H39 A4.5 4.5 0 0 1 43.5 14 V34 A4.5 4.5 0 0 1 39 38.5 H34" fill="none" stroke="#6E7BFF"/><path d="M34 18 V20.5" fill="none" stroke="#6E7BFF"/><path d="M34 27.5 V30" fill="none" stroke="#6E7BFF"/></g></g></g></svg>`,
  parts: {pass: null, main: "pass", stub: "pass"},
  motion: [{verb: "tear", a: "main", b: "stub", whole: "pass", hingeA: [34, 38.5], hingeB: [34, 38.5], angleA: -3, angleB: 4, driftB: [0.5, 1]}],
};
