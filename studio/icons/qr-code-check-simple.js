// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "qr-code-check-simple",
  label: "Qr code check simple",
  group: "Checkout actions",
  story: "Code scans, check lands",
  color: "#10B981",
  accent: "#FFC83D",
  body: "ui",
  size: 0.3,
  simple: "qr-code-check",
  line: `<g data-part="base"><path class="s" d="M7.8 5.56 H14.84 A2.64 2.64 0 0 1 17.48 8.2 V15.24 A2.64 2.64 0 0 1 14.84 17.88 H7.8 A2.64 2.64 0 0 1 5.16 15.24 V8.2 A2.64 2.64 0 0 1 7.8 5.56 Z"/><path class="s" d="M7.8 24.92 H14.84 A2.64 2.64 0 0 1 17.48 27.56 V34.6 A2.64 2.64 0 0 1 14.84 37.24 H7.8 A2.64 2.64 0 0 1 5.16 34.6 V27.56 A2.64 2.64 0 0 1 7.8 24.92 Z"/><path class="s" d="M27.16 5.56 H34.2 A2.64 2.64 0 0 1 36.84 8.2 V15.24 A2.64 2.64 0 0 1 34.2 17.88 H27.16 A2.64 2.64 0 0 1 24.52 15.24 V8.2 A2.64 2.64 0 0 1 27.16 5.56 Z"/><path d="M24.52 24.92 L30.24 24.92 M36.84 24.92 L36.84 29.36 M35.36 31.08 L32.16 31.08"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M7.8 5.56 H14.84 A2.64 2.64 0 0 1 17.48 8.2 V15.24 A2.64 2.64 0 0 1 14.84 17.88 H7.8 A2.64 2.64 0 0 1 5.16 15.24 V8.2 A2.64 2.64 0 0 1 7.8 5.56 Z"/><path class="b" d="M7.8 24.92 H14.84 A2.64 2.64 0 0 1 17.48 27.56 V34.6 A2.64 2.64 0 0 1 14.84 37.24 H7.8 A2.64 2.64 0 0 1 5.16 34.6 V27.56 A2.64 2.64 0 0 1 7.8 24.92 Z"/><path class="b" d="M27.16 5.56 H34.2 A2.64 2.64 0 0 1 36.84 8.2 V15.24 A2.64 2.64 0 0 1 34.2 17.88 H27.16 A2.64 2.64 0 0 1 24.52 15.24 V8.2 A2.64 2.64 0 0 1 27.16 5.56 Z"/><path class="i" d="M24.52 24.92 H30.24"/><path class="i" d="M36.84 24.92 V31.08 H30.68"/><path class="i" d="M24.52 31.52 V37.24 H30.24"/><path class="i" d="M36.84 37.15 V37.24"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M7.8 5.56 H14.84 A2.64 2.64 0 0 1 17.48 8.2 V15.24 A2.64 2.64 0 0 1 14.84 17.88 H7.8 A2.64 2.64 0 0 1 5.16 15.24 V8.2 A2.64 2.64 0 0 1 7.8 5.56 Z" fill="#10B981" stroke="#10B981"/><path d="M7.8 24.92 H14.84 A2.64 2.64 0 0 1 17.48 27.56 V34.6 A2.64 2.64 0 0 1 14.84 37.24 H7.8 A2.64 2.64 0 0 1 5.16 34.6 V27.56 A2.64 2.64 0 0 1 7.8 24.92 Z" fill="#10B981" stroke="#10B981"/><path d="M27.16 5.56 H34.2 A2.64 2.64 0 0 1 36.84 8.2 V15.24 A2.64 2.64 0 0 1 34.2 17.88 H27.16 A2.64 2.64 0 0 1 24.52 15.24 V8.2 A2.64 2.64 0 0 1 27.16 5.56 Z" fill="#10B981" stroke="#10B981"/><path d="M24.52 24.92 H30.24" fill="none" stroke="#10B981"/><path d="M36.84 24.92 V31.08 H30.68" fill="none" stroke="#10B981"/><path d="M24.52 31.52 V37.24 H30.24" fill="none" stroke="#10B981"/><path d="M36.84 37.15 V37.24" fill="none" stroke="#10B981"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "beep", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
