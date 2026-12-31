// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "paperclip-simple",
  label: "Paperclip simple",
  group: "Editing & text",
  story: "Swings",
  color: "#FF8A2B",
  simple: "paperclip",
  line: `<g data-part="clip"><path class="liq" d="M41 22.5 24 39.5a10.3 10.3 0 0 1-14.6-14.6L26 8.3a6.9 6.9 0 0 1 9.8 9.8L19.4 34.5a3.45 3.45 0 0 1-4.9-4.9L29.5 14.6"/></g>`,
  glyph: `<g data-part="clip"><path class="i o" d="M41 22.5 24 39.5a10.3 10.3 0 0 1-14.6-14.6L26 8.3a6.9 6.9 0 0 1 9.8 9.8L19.4 34.5a3.45 3.45 0 0 1-4.9-4.9L29.5 14.6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="clip"><path d="M41 22.5 24 39.5a10.3 10.3 0 0 1-14.6-14.6L26 8.3a6.9 6.9 0 0 1 9.8 9.8L19.4 34.5a3.45 3.45 0 0 1-4.9-4.9L29.5 14.6" fill="none" stroke="#FF8A2B" stroke-width="4.8"/></g></g></svg>`,
  parts: {clip: null},
  motion: [{verb: "ring", part: "clip", pivot: [24, 24], amp: 9, cycles: 2, tone: "none", sfx: "clink"}],
};
