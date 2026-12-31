// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "signal-bars-simple",
  label: "Signal strength simple",
  group: "AI & hardware",
  story: "Bars bounce up one after another",
  color: "#2FBF5B",
  body: "ui",
  size: 0.7,
  simple: "signal-bars",
  line: `<g data-part="b1"><path class="liq" d="M7.5 41 V35.5"/></g><g data-part="b2"><path class="liq" d="M18.5 41 V26.5"/></g><g data-part="b3"><path class="liq" d="M29.5 41 V17"/></g><g data-part="b4"><path class="liq" d="M40.5 41 V7"/></g>`,
  glyph: `<g data-part="b1"><path class="i o" d="M7.5 41 V35.5"/></g><g data-part="b2"><path class="i o" d="M18.5 41 V26.5"/></g><g data-part="b3"><path class="i o" d="M29.5 41 V17"/></g><g data-part="b4"><path class="i o" d="M40.5 41 V7"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="b1"><path d="M7.5 41 V35.5" fill="none" stroke="#2FBF5B" stroke-width="4.8"/></g><g data-part="b2"><path d="M18.5 41 V26.5" fill="none" stroke="#2FBF5B" stroke-width="4.8"/></g><g data-part="b3"><path d="M29.5 41 V17" fill="none" stroke="#2FBF5B" stroke-width="4.8"/></g><g data-part="b4"><path d="M40.5 41 V7" fill="none" stroke="#2FBF5B" stroke-width="4.8"/></g></g></svg>`,
  parts: {b1: null, b2: null, b3: null, b4: null},
  motion: [{verb: "pop", part: "b1", scale: 1.14, origin: "50% 100%", delay: 0, tone: "none", sfx: "beep"}, {verb: "pop", part: "b2", scale: 1.14, origin: "50% 100%", delay: 130, tone: "none"}, {verb: "pop", part: "b3", scale: 1.14, origin: "50% 100%", delay: 260, tone: "none"}, {verb: "pop", part: "b4", scale: 1.14, origin: "50% 100%", delay: 390, tone: "pop"}],
};
