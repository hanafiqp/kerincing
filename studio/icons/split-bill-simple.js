// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "split-bill-simple",
  label: "Split bill simple",
  group: "Trips",
  story: "Everyone pays a part",
  color: "#FF5C93",
  accent: "#8B5CF6",
  body: "paper",
  size: 0.2,
  simple: "split-bill",
  line: `<g data-part="left"><path class="s" d="M19 5 H6 V42 L12.5 37.5 L19 42 Z"/><path d="M12.5 14 V26"/></g><g data-part="right"><path class="s" d="M42 5 H29 V42 L35.5 37.5 L42 42 Z"/><path d="M35.5 14 V26"/></g>`,
  glyph: `<g data-part="left"><path class="b" d="M19 5 H6 V42 L12.5 37.5 L19 42 Z"/><path class="ko i" d="M12.5 14 V26"/></g><g data-part="right"><path class="b" d="M42 5 H29 V42 L35.5 37.5 L42 42 Z"/><path class="ko i" d="M35.5 14 V26"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="left"><path d="M19 5 H6 V42 L12.5 37.5 L19 42 Z" fill="#FF5C93" stroke="#FF5C93"/><path d="M12.5 14 V26" fill="none" stroke="#fff"/></g><g data-part="right"><path d="M42 5 H29 V42 L35.5 37.5 L42 42 Z" fill="#FF5C93" stroke="#FF5C93"/><path d="M35.5 14 V26" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {left: null, right: null},
  motion: [{verb: "slide", part: "left", by: [-2.4, 0], hold: 50, sfx: "snip"}, {verb: "slide", part: "right", by: [2.4, 0], hold: 50, sfx: "none"}],
};
