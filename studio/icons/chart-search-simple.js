// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "chart-search-simple",
  label: "Search in chart simple",
  group: "Charts",
  story: "Magnifier checks the bars one by one",
  color: "#3B82F6",
  body: "glass",
  size: 0.9,
  simple: "chart-search",
  line: `<g data-part="bar1"><path class="liq" d="M7 24 V39.5"/></g><g data-part="bar2"><path class="liq" d="M17 7 V39.5"/></g><g data-part="bar3"><path class="liq" d="M27 15.5 L27 25"/></g><g data-part="glass"><path class="liq" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="liq" d="M38.8 38.8 L43.5 43.5"/></g>`,
  glyph: `<path class="gap b" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="gap i" d="M38.8 38.8 L43.5 43.5"/><g data-part="bar1"><path class="i o" d="M7 24 V39.5"/></g><g data-part="bar2"><path class="i o" d="M17 7 V39.5"/></g><g data-part="bar3"><path class="i o" d="M27 15.5 V39.5"/></g><g data-part="glass"><path class="i o" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="i o" d="M38.8 38.8 L43.5 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="bar1"><path d="M7 24 V39.5" fill="none" stroke="#3B82F6" stroke-width="4.8"/></g><g data-part="bar2"><path d="M17 7 V39.5" fill="none" stroke="#3B82F6" stroke-width="4.8"/></g><g data-part="bar3"><path d="M27 15.5 V39.5" fill="none" stroke="#3B82F6" stroke-width="4.8"/></g><g data-part="glass"><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="none" stroke="#3B82F6" stroke-width="4.8"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#3B82F6" stroke-width="4.8"/></g></g></svg>`,
  parts: {bar1: null, bar2: null, bar3: null, glass: null},
  motion: [{verb: "slide", part: "glass", by: [-15, -5], hold: 380, material: "none", sfx: "look"}, {verb: "pop", part: "bar1", scale: 1.15, origin: "50% 100%", delay: 300, tone: "none", sfx: "none"}, {verb: "pop", part: "bar3", scale: 1.1, origin: "50% 100%", delay: 860, tone: "none", sfx: "none"}],
};
