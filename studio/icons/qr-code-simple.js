// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "qr-code-simple",
  label: "QR code simple",
  group: "Payments",
  story: "Lights up",
  color: "#10B981",
  simple: "qr-code",
  line: `<g data-part="f2"><path class="s" d="M31 6 H39 A3 3 0 0 1 42 9 V17 A3 3 0 0 1 39 20 H31 A3 3 0 0 1 28 17 V9 A3 3 0 0 1 31 6 Z"/></g><g data-part="f3"><path class="s" d="M9 28 H17 A3 3 0 0 1 20 31 V39 A3 3 0 0 1 17 42 H9 A3 3 0 0 1 6 39 V31 A3 3 0 0 1 9 28 Z"/></g><g data-part="f1"><path class="s" d="M9 6 H17 A3 3 0 0 1 20 9 V17 A3 3 0 0 1 17 20 H9 A3 3 0 0 1 6 17 V9 A3 3 0 0 1 9 6 Z"/></g><g data-part="bits"><path d="M28 28 H34.5 M42 28 V35 H35 M28 35.5 V42 H34.5 M42 41.9 V42"/></g>`,
  glyph: `<g data-part="f2"><path class="b" d="M31 6 H39 A3 3 0 0 1 42 9 V17 A3 3 0 0 1 39 20 H31 A3 3 0 0 1 28 17 V9 A3 3 0 0 1 31 6 Z"/></g><g data-part="f3"><path class="b" d="M9 28 H17 A3 3 0 0 1 20 31 V39 A3 3 0 0 1 17 42 H9 A3 3 0 0 1 6 39 V31 A3 3 0 0 1 9 28 Z"/></g><g data-part="f1"><path class="b" d="M9 6 H17 A3 3 0 0 1 20 9 V17 A3 3 0 0 1 17 20 H9 A3 3 0 0 1 6 17 V9 A3 3 0 0 1 9 6 Z"/></g><g data-part="bits"><path class="i" d="M28 28 H34.5"/><path class="i" d="M42 28 V35 H35"/><path class="i" d="M28 35.5 V42 H34.5"/><path class="i" d="M42 41.9 V42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="f2"><path d="M31 6 H39 A3 3 0 0 1 42 9 V17 A3 3 0 0 1 39 20 H31 A3 3 0 0 1 28 17 V9 A3 3 0 0 1 31 6 Z" fill="#10B981" stroke="#10B981"/></g><g data-part="f3"><path d="M9 28 H17 A3 3 0 0 1 20 31 V39 A3 3 0 0 1 17 42 H9 A3 3 0 0 1 6 39 V31 A3 3 0 0 1 9 28 Z" fill="#10B981" stroke="#10B981"/></g><g data-part="f1"><path d="M9 6 H17 A3 3 0 0 1 20 9 V17 A3 3 0 0 1 17 20 H9 A3 3 0 0 1 6 17 V9 A3 3 0 0 1 9 6 Z" fill="#10B981" stroke="#10B981"/></g><g data-part="bits"><path d="M28 28 H34.5" fill="none" stroke="#10B981"/><path d="M42 28 V35 H35" fill="none" stroke="#10B981"/><path d="M28 35.5 V42 H34.5" fill="none" stroke="#10B981"/><path d="M42 41.9 V42" fill="none" stroke="#10B981"/></g></g></svg>`,
  parts: {f2: null, f3: null, f1: null, bits: null},
  motion: [{verb: "light", glow: "f1", hold: 300, tone: "none", sfx: "beep"}, {verb: "light", glow: "f2", hold: 300, tone: "none", sfx: "none", delay: 120}, {verb: "light", glow: "f3", hold: 300, tone: "none", sfx: "none", delay: 240}],
};
