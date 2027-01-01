// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "repeat-off-simple",
  label: "Repeat off simple",
  group: "Basic tools",
  story: "Loop turns, line strikes it out",
  color: "#22B8E6",
  body: "ui",
  size: 1.1,
  simple: "repeat-off",
  line: `<g data-part="base"><path class="liq" d="M7.5 25.7 L7.5 16.74 M23.25 14 L36 14 M31 7.8 L37 14 L31 20.2 M40.5 22.3 L40.5 31.26 M24.75 34 L12 34 M17 27.8 L11 34 L17 40.2"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="i o" d="M7.5 25.7 V14 H36"/><path class="i o" d="M31 7.8 L37 14 L31 20.2"/><path class="i o" d="M40.5 22.3 V34 H12"/><path class="i o" d="M17 27.8 L11 34 L17 40.2"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i o" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M7.5 25.7 V14 H36" fill="none" stroke="#22B8E6" stroke-width="4.8"/><path d="M31 7.8 L37 14 L31 20.2" fill="none" stroke="#22B8E6" stroke-width="4.8"/><path d="M40.5 22.3 V34 H12" fill="none" stroke="#22B8E6" stroke-width="4.8"/><path d="M17 27.8 L11 34 L17 40.2" fill="none" stroke="#22B8E6" stroke-width="4.8"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#22B8E6" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "spin", pivot: [24, 24], turns: 1, duration: 520, sound: "whirr", part: "base", sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
