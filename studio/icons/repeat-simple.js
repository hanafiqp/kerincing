// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "repeat-simple",
  label: "Repeat simple",
  group: "Media controls",
  story: "Loop arrows circle once around",
  color: "#22B8E6",
  simple: "repeat",
  line: `<g data-part="loop"><path class="liq" d="M35.94 14 L7.5 14 L7.5 25.7 M31.26 19.9 L35.94 14 L31.26 8.09"/><path class="liq" d="M12.06 34 L40.5 34 L40.5 22.3 M16.74 28.1 L12.06 34 L16.74 39.91"/></g>`,
  glyph: `<g data-part="loop"><path class="i o" d="M35.94 14 L7.5 14 L7.5 25.7"/><path class="i o" d="M31.26 19.9 L35.94 14 L31.26 8.09"/><path class="i o" d="M12.06 34 L40.5 34 L40.5 22.3"/><path class="i o" d="M16.74 28.1 L12.06 34 L16.74 39.91"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="loop"><path d="M35.94 14 L7.5 14 L7.5 25.7" fill="none" stroke="#22B8E6" stroke-width="4.8"/><path d="M31.26 19.9 L35.94 14 L31.26 8.09" fill="none" stroke="#22B8E6" stroke-width="4.8"/><path d="M12.06 34 L40.5 34 L40.5 22.3" fill="none" stroke="#22B8E6" stroke-width="4.8"/><path d="M16.74 28.1 L12.06 34 L16.74 39.91" fill="none" stroke="#22B8E6" stroke-width="4.8"/></g></g></svg>`,
  parts: {loop: null},
  motion: [{verb: "spin", part: "loop", pivot: [24, 24], turns: 1, dir: 1, duration: 850, sound: "whoosh"}],
};
