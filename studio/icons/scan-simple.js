// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "scan-simple",
  label: "Scan simple",
  group: "Plans & scans",
  story: "Reads the line",
  color: "#4A90FF",
  body: "ui",
  size: 0.5,
  simple: "scan",
  line: `<g data-part="frame"><path class="liq" d="M5.5 15 V10.5 A5 5 0 0 1 10.5 5.5 H15 M33 5.5 H37.5 A5 5 0 0 1 42.5 10.5 V15 M42.5 33 V37.5 A5 5 0 0 1 37.5 42.5 H33 M15 42.5 H10.5 A5 5 0 0 1 5.5 37.5 V33"/></g><g data-part="inside"><path class="liq" d="M13.5 24 H34.5"/></g>`,
  glyph: `<g data-part="frame"><path class="i o" d="M5.5 15 V10.5 A5 5 0 0 1 10.5 5.5 H15"/><path class="i o" d="M33 5.5 H37.5 A5 5 0 0 1 42.5 10.5 V15"/><path class="i o" d="M42.5 33 V37.5 A5 5 0 0 1 37.5 42.5 H33"/><path class="i o" d="M15 42.5 H10.5 A5 5 0 0 1 5.5 37.5 V33"/></g><g data-part="inside"><path class="i o" d="M13.5 24 H34.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="frame"><path d="M5.5 15 V10.5 A5 5 0 0 1 10.5 5.5 H15" fill="none" stroke="#4A90FF" stroke-width="4.8"/><path d="M33 5.5 H37.5 A5 5 0 0 1 42.5 10.5 V15" fill="none" stroke="#4A90FF" stroke-width="4.8"/><path d="M42.5 33 V37.5 A5 5 0 0 1 37.5 42.5 H33" fill="none" stroke="#4A90FF" stroke-width="4.8"/><path d="M15 42.5 H10.5 A5 5 0 0 1 5.5 37.5 V33" fill="none" stroke="#4A90FF" stroke-width="4.8"/></g><g data-part="inside"><path d="M13.5 24 H34.5" fill="none" stroke="#4A90FF" stroke-width="4.8"/></g></g></svg>`,
  parts: {frame: null, inside: null},
  motion: [{verb: "press", part: "frame", depth: 1.6, sfx: "none"}, {verb: "pop", part: "inside", scale: 1.1, sfx: "beep"}],
};
