// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "kpi-target-simple",
  label: "KPI target simple",
  group: "Charts",
  story: "Bars grow until the target is hit",
  color: "#3B82F6",
  body: "ui",
  size: 1.3,
  simple: "kpi-target",
  line: `<g data-part="bar1"><path class="liq" d="M7 24 V39.5"/></g><g data-part="bar2"><path class="liq" d="M17 7 V39.5"/></g><g data-part="bar3"><path class="liq" d="M27 15.5 L27 22.25"/></g><g data-part="target"><path class="liq" d="M43.5 35 A8.5 8.5 0 0 1 35 43.5 A8.5 8.5 0 0 1 26.5 35 A8.5 8.5 0 0 1 35 26.5 A8.5 8.5 0 0 1 43.5 35 Z"/><circle class="pt" cx="35" cy="35" r="2.6"/></g>`,
  glyph: `<g data-part="bar1"><path class="i o" d="M7 24 V39.5"/></g><g data-part="bar2"><path class="i o" d="M17 7 V39.5"/></g><g data-part="bar3"><path class="i o" d="M27 15.5 V39.5"/></g><path class="gap b" d="M43.5 35 A8.5 8.5 0 0 1 35 43.5 A8.5 8.5 0 0 1 26.5 35 A8.5 8.5 0 0 1 35 26.5 A8.5 8.5 0 0 1 43.5 35 Z"/><path class="gap b" d="M37.6 35 A2.6 2.6 0 0 1 35 37.6 A2.6 2.6 0 0 1 32.4 35 A2.6 2.6 0 0 1 35 32.4 A2.6 2.6 0 0 1 37.6 35 Z"/><g data-part="target"><path class="i o" d="M43.5 35 A8.5 8.5 0 0 1 35 43.5 A8.5 8.5 0 0 1 26.5 35 A8.5 8.5 0 0 1 35 26.5 A8.5 8.5 0 0 1 43.5 35 Z"/><circle class="pt" cx="35" cy="35" r="2.6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bar1"><path d="M7 24 V39.5" fill="none" stroke="#3B82F6" stroke-width="4.8"/></g><g data-part="bar2"><path d="M17 7 V39.5" fill="none" stroke="#3B82F6" stroke-width="4.8"/></g><g data-part="bar3"><path d="M27 15.5 V39.5" fill="none" stroke="#3B82F6" stroke-width="4.8"/></g><path d="M43.5 35 A8.5 8.5 0 0 1 35 43.5 A8.5 8.5 0 0 1 26.5 35 A8.5 8.5 0 0 1 35 26.5 A8.5 8.5 0 0 1 43.5 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M37.6 35 A2.6 2.6 0 0 1 35 37.6 A2.6 2.6 0 0 1 32.4 35 A2.6 2.6 0 0 1 35 32.4 A2.6 2.6 0 0 1 37.6 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="target"><path d="M43.5 35 A8.5 8.5 0 0 1 35 43.5 A8.5 8.5 0 0 1 26.5 35 A8.5 8.5 0 0 1 35 26.5 A8.5 8.5 0 0 1 43.5 35 Z" fill="none" stroke="#3B82F6" stroke-width="4.8"/><circle cx="35" cy="35" r="2.6" fill="#3B82F6"/></g></g></svg>`,
  parts: {bar1: null, bar2: null, bar3: null, target: null},
  motion: [{verb: "open", part: "bar1", hinge: [11.5, 32], mode: "fold", fold: 0.3, hold: 0, delay: 0, sfx: "none"}, {verb: "open", part: "bar2", hinge: [19.5, 32], mode: "fold", fold: 0.3, hold: 0, delay: 110, sfx: "none"}, {verb: "open", part: "bar3", hinge: [27.5, 32], mode: "fold", fold: 0.3, hold: 0, delay: 220, sfx: "none"}, {verb: "pop", part: "target", scale: 1.2, delay: 560, tone: "none", sfx: "success"}],
};
