// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "face-scan-simple",
  label: "Face scan simple",
  group: "Security",
  story: "Corners lock on, face smiles back",
  color: "#EC4899",
  simple: "face-scan",
  line: `<g data-part="frame"><path class="liq" d="M5.5 15 V10.5 A5 5 0 0 1 10.5 5.5 H15 M33 5.5 H37.5 A5 5 0 0 1 42.5 10.5 V15 M42.5 33 V37.5 A5 5 0 0 1 37.5 42.5 H33 M15 42.5 H10.5 A5 5 0 0 1 5.5 37.5 V33"/></g><g data-part="face"><path class="liq" d="M18 18 V20.5 M30 18 V20.5 M16.5 28.5 C18.2 31.5 20.8 33 24 33 C27.2 33 29.8 31.5 31.5 28.5"/></g>`,
  glyph: `<g data-part="frame"><path class="i o" d="M5.5 15 V10.5 A5 5 0 0 1 10.5 5.5 H15"/><path class="i o" d="M33 5.5 H37.5 A5 5 0 0 1 42.5 10.5 V15"/><path class="i o" d="M42.5 33 V37.5 A5 5 0 0 1 37.5 42.5 H33"/><path class="i o" d="M15 42.5 H10.5 A5 5 0 0 1 5.5 37.5 V33"/></g><g data-part="face"><path class="i o" d="M18 18 V20.5"/><path class="i o" d="M30 18 V20.5"/><path class="i o" d="M16.5 28.5 C18.2 31.5 20.8 33 24 33 C27.2 33 29.8 31.5 31.5 28.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="frame"><path d="M5.5 15 V10.5 A5 5 0 0 1 10.5 5.5 H15" fill="none" stroke="#EC4899" stroke-width="4.8"/><path d="M33 5.5 H37.5 A5 5 0 0 1 42.5 10.5 V15" fill="none" stroke="#EC4899" stroke-width="4.8"/><path d="M42.5 33 V37.5 A5 5 0 0 1 37.5 42.5 H33" fill="none" stroke="#EC4899" stroke-width="4.8"/><path d="M15 42.5 H10.5 A5 5 0 0 1 5.5 37.5 V33" fill="none" stroke="#EC4899" stroke-width="4.8"/></g><g data-part="face"><path d="M18 18 V20.5" fill="none" stroke="#EC4899" stroke-width="4.8"/><path d="M30 18 V20.5" fill="none" stroke="#EC4899" stroke-width="4.8"/><path d="M16.5 28.5 C18.2 31.5 20.8 33 24 33 C27.2 33 29.8 31.5 31.5 28.5" fill="none" stroke="#EC4899" stroke-width="4.8"/></g></g></svg>`,
  parts: {frame: null, face: null},
  motion: [{verb: "pop", sfx: "beep", part: "frame", scale: 0.86}, {verb: "pop", sfx: "success", part: "face", scale: 1.15, delay: 380}],
};
