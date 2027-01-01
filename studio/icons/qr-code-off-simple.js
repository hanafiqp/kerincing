// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "qr-code-off-simple",
  label: "QR code off simple",
  group: "Checkout actions",
  story: "Code scans, line strikes it out",
  color: "#10B981",
  accent: "#FF5263",
  body: "ui",
  size: 0.3,
  simple: "qr-code-off",
  line: `<g data-part="base"><path class="s" d="M31 6 H39 A3 3 0 0 1 42 9 V17 A3 3 0 0 1 39 20 H31 A3 3 0 0 1 28 17 V9 A3 3 0 0 1 31 6 Z"/><path class="s" d="M9 28 H17 A3 3 0 0 1 20 31 V39 A3 3 0 0 1 17 42 H9 A3 3 0 0 1 6 39 V31 A3 3 0 0 1 9 28 Z"/><path d="M15.25 6 L17 6 L17.49 6.04 L17.97 6.16 L18.43 6.36 L19.03 6.79 L19.51 7.36 L19.75 7.79 L19.91 8.26 L20 9 L20 10.75 M10.75 20 L9 20 L8.51 19.96 L7.79 19.75 L7.36 19.51 L6.97 19.21 L6.49 18.64 L6.25 18.21 L6.09 17.74 L6 17 L6 15.25"/><path d="M42 28 L42 32.75 M28 37.25 L28 42 L32.75 42"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M31 6 H39 A3 3 0 0 1 42 9 V17 A3 3 0 0 1 39 20 H31 A3 3 0 0 1 28 17 V9 A3 3 0 0 1 31 6 Z"/><path class="b" d="M9 28 H17 A3 3 0 0 1 20 31 V39 A3 3 0 0 1 17 42 H9 A3 3 0 0 1 6 39 V31 A3 3 0 0 1 9 28 Z"/><path class="b" d="M9 6 H17 A3 3 0 0 1 20 9 V17 A3 3 0 0 1 17 20 H9 A3 3 0 0 1 6 17 V9 A3 3 0 0 1 9 6 Z"/><path class="i" d="M28 28 H34.5"/><path class="i" d="M42 28 V35 H35"/><path class="i" d="M28 35.5 V42 H34.5"/><path class="i" d="M42 41.9 V42"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M31 6 H39 A3 3 0 0 1 42 9 V17 A3 3 0 0 1 39 20 H31 A3 3 0 0 1 28 17 V9 A3 3 0 0 1 31 6 Z" fill="#10B981" stroke="#10B981"/><path d="M9 28 H17 A3 3 0 0 1 20 31 V39 A3 3 0 0 1 17 42 H9 A3 3 0 0 1 6 39 V31 A3 3 0 0 1 9 28 Z" fill="#10B981" stroke="#10B981"/><path d="M9 6 H17 A3 3 0 0 1 20 9 V17 A3 3 0 0 1 17 20 H9 A3 3 0 0 1 6 17 V9 A3 3 0 0 1 9 6 Z" fill="#10B981" stroke="#10B981"/><path d="M28 28 H34.5" fill="none" stroke="#10B981"/><path d="M42 28 V35 H35" fill="none" stroke="#10B981"/><path d="M28 35.5 V42 H34.5" fill="none" stroke="#10B981"/><path d="M42 41.9 V42" fill="none" stroke="#10B981"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "beep", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
