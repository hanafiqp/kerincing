// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "sort-z-a-simple",
  label: "Sort z a simple",
  group: "Arrows & navigation",
  story: "Z to A",
  color: "#FF5C93",
  body: "ui",
  size: 0.2,
  simple: "sort-z-a",
  line: `<g data-part="arrow"><path class="liq" d="M12 4.7 L12 35.3"/><path class="liq" d="M12 35.3 L12.13 43.44 M5.32 31.99 L12.13 43.44 L18.79 32.11"/></g><g data-part="top"><path class="liq" d="M27 5.6 L40 5.6 L27 19.6 L40 19.6"/></g><g data-part="low"><path class="liq" d="M26 42.4 L33.4 27.4 L41 42.4 M29 37.4 L38 37.4"/></g>`,
  glyph: `<g data-part="arrow"><path class="i o" d="M12 4.7 L12 35.3"/><path class="i o" d="M12 35.3 L12.13 43.44"/><path class="i o" d="M5.32 31.99 L12.13 43.44 L18.79 32.11"/></g><g data-part="top"><path class="i o" d="M27 5.6 L40 5.6 L27 19.6 L40 19.6"/></g><g data-part="low"><path class="i o" d="M26 42.4 L33.4 27.4 L41 42.4"/><path class="i o" d="M29 37.4 L38 37.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M12 4.7 L12 35.3" fill="none" stroke="#FF5C93" stroke-width="4.8"/><path d="M12 35.3 L12.13 43.44" fill="none" stroke="#FF5C93" stroke-width="4.8"/><path d="M5.32 31.99 L12.13 43.44 L18.79 32.11" fill="none" stroke="#FF5C93" stroke-width="4.8"/></g><g data-part="top"><path d="M27 5.6 L40 5.6 L27 19.6 L40 19.6" fill="none" stroke="#FF5C93" stroke-width="4.8"/></g><g data-part="low"><path d="M26 42.4 L33.4 27.4 L41 42.4" fill="none" stroke="#FF5C93" stroke-width="4.8"/><path d="M29 37.4 L38 37.4" fill="none" stroke="#FF5C93" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null, top: null, low: null},
  motion: [{verb: "slide", part: "arrow", by: [0, 4], hold: 50, sfx: "countdown"}],
};
