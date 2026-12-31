// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "sort-simple",
  label: "Sort simple",
  group: "Arrows & navigation",
  story: "Arrow drops, bars pop in turn",
  color: "#20C4D8",
  simple: "sort",
  line: `<g data-part="arrow"><path class="liq" d="M13 7 V40 M5.5 32.5 L13 40 L20.5 32.5"/></g><g data-part="bar1"><path class="liq" d="M27 9 H43"/></g><g data-part="bar2"><path class="liq" d="M27 21 H38.5"/></g><g data-part="bar3"><path class="liq" d="M27 33 H34"/></g>`,
  glyph: `<g data-part="arrow"><path class="i o" d="M13 7 V40"/><path class="i o" d="M5.5 32.5 L13 40 L20.5 32.5"/></g><g data-part="bar1"><path class="i o" d="M27 9 H43"/></g><g data-part="bar2"><path class="i o" d="M27 21 H38.5"/></g><g data-part="bar3"><path class="i o" d="M27 33 H34"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M13 7 V40" fill="none" stroke="#20C4D8" stroke-width="4.8"/><path d="M5.5 32.5 L13 40 L20.5 32.5" fill="none" stroke="#20C4D8" stroke-width="4.8"/></g><g data-part="bar1"><path d="M27 9 H43" fill="none" stroke="#20C4D8" stroke-width="4.8"/></g><g data-part="bar2"><path d="M27 21 H38.5" fill="none" stroke="#20C4D8" stroke-width="4.8"/></g><g data-part="bar3"><path d="M27 33 H34" fill="none" stroke="#20C4D8" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null, bar1: null, bar2: null, bar3: null},
  motion: [{verb: "slide", part: "arrow", by: [0, 3.5], hold: 360, material: "none", sfx: "swap"}, {verb: "pop", sfx: "none", part: "bar1", scale: 1.12, origin: "0% 50%", tone: "pop", delay: 120}, {verb: "pop", sfx: "none", part: "bar2", scale: 1.12, origin: "0% 50%", tone: "pop", delay: 220}, {verb: "pop", sfx: "none", part: "bar3", scale: 1.12, origin: "0% 50%", tone: "pop", delay: 320}],
};
