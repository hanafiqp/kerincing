// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "qr-code-plus-simple",
  label: "Qr code plus simple",
  group: "Checkout actions",
  story: "Code scans, plus spins in",
  color: "#10B981",
  accent: "#5B7CFF",
  body: "ui",
  size: 0.3,
  simple: "qr-code-plus",
  line: `<g data-part="base"><path class="s" d="M7.8 5.56 H14.84 A2.64 2.64 0 0 1 17.48 8.2 V15.24 A2.64 2.64 0 0 1 14.84 17.88 H7.8 A2.64 2.64 0 0 1 5.16 15.24 V8.2 A2.64 2.64 0 0 1 7.8 5.56 Z"/><path class="s" d="M7.8 24.92 H14.84 A2.64 2.64 0 0 1 17.48 27.56 V34.6 A2.64 2.64 0 0 1 14.84 37.24 H7.8 A2.64 2.64 0 0 1 5.16 34.6 V27.56 A2.64 2.64 0 0 1 7.8 24.92 Z"/><path class="s" d="M27.16 5.56 H34.2 A2.64 2.64 0 0 1 36.84 8.2 V15.24 A2.64 2.64 0 0 1 34.2 17.88 H27.16 A2.64 2.64 0 0 1 24.52 15.24 V8.2 A2.64 2.64 0 0 1 27.16 5.56 Z"/><path d="M24.52 24.92 L30.24 24.92"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M7.8 5.56 H14.84 A2.64 2.64 0 0 1 17.48 8.2 V15.24 A2.64 2.64 0 0 1 14.84 17.88 H7.8 A2.64 2.64 0 0 1 5.16 15.24 V8.2 A2.64 2.64 0 0 1 7.8 5.56 Z"/><path class="b" d="M7.8 24.92 H14.84 A2.64 2.64 0 0 1 17.48 27.56 V34.6 A2.64 2.64 0 0 1 14.84 37.24 H7.8 A2.64 2.64 0 0 1 5.16 34.6 V27.56 A2.64 2.64 0 0 1 7.8 24.92 Z"/><path class="b" d="M27.16 5.56 H34.2 A2.64 2.64 0 0 1 36.84 8.2 V15.24 A2.64 2.64 0 0 1 34.2 17.88 H27.16 A2.64 2.64 0 0 1 24.52 15.24 V8.2 A2.64 2.64 0 0 1 27.16 5.56 Z"/><path class="i" d="M24.52 24.92 H30.24"/><path class="i" d="M36.84 24.92 V31.08 H30.68"/><path class="i" d="M24.52 31.52 V37.24 H30.24"/><path class="i" d="M36.84 37.15 V37.24"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M7.8 5.56 H14.84 A2.64 2.64 0 0 1 17.48 8.2 V15.24 A2.64 2.64 0 0 1 14.84 17.88 H7.8 A2.64 2.64 0 0 1 5.16 15.24 V8.2 A2.64 2.64 0 0 1 7.8 5.56 Z" fill="#10B981" stroke="#10B981"/><path d="M7.8 24.92 H14.84 A2.64 2.64 0 0 1 17.48 27.56 V34.6 A2.64 2.64 0 0 1 14.84 37.24 H7.8 A2.64 2.64 0 0 1 5.16 34.6 V27.56 A2.64 2.64 0 0 1 7.8 24.92 Z" fill="#10B981" stroke="#10B981"/><path d="M27.16 5.56 H34.2 A2.64 2.64 0 0 1 36.84 8.2 V15.24 A2.64 2.64 0 0 1 34.2 17.88 H27.16 A2.64 2.64 0 0 1 24.52 15.24 V8.2 A2.64 2.64 0 0 1 27.16 5.56 Z" fill="#10B981" stroke="#10B981"/><path d="M24.52 24.92 H30.24" fill="none" stroke="#10B981"/><path d="M36.84 24.92 V31.08 H30.68" fill="none" stroke="#10B981"/><path d="M24.52 31.52 V37.24 H30.24" fill="none" stroke="#10B981"/><path d="M36.84 37.15 V37.24" fill="none" stroke="#10B981"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "beep", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
