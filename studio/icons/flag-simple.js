// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "flag-simple",
  label: "Flag simple",
  group: "Basics",
  story: "Waves in the wind",
  color: "#FF5263",
  accent: "#8C99AA",
  body: "cloth",
  size: 1.2,
  simple: "flag",
  line: `<g data-part="cloth"><path class="s" d="M9 8 C14 5 19 5 24 8 C29 11 34 11 40 8 L40 27 C34 30 29 30 24 27 C19 24 14 24 9 27"/></g><g data-part="pole"><path d="M9 5 V43"/></g>`,
  glyph: `<g data-part="cloth"><path class="b" d="M9 8 C14 5 19 5 24 8 C29 11 34 11 40 8 L40 27 C34 30 29 30 24 27 C19 24 14 24 9 27"/></g><g data-part="pole"><path class="i" d="M9 5 L9 8"/><path class="i" d="M9 27 L9 43"/><path class="ko i" d="M9 8 L9 27"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cloth"><path d="M9 8 C14 5 19 5 24 8 C29 11 34 11 40 8 L40 27 C34 30 29 30 24 27 C19 24 14 24 9 27" fill="#FF5263" stroke="#FF5263"/></g><g data-part="pole"><path d="M9 5 L9 8" fill="none" stroke="#FF5263"/><path d="M9 27 L9 43" fill="none" stroke="#FF5263"/><path d="M9 8 L9 27" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {cloth: null, pole: null},
  motion: [{verb: "ring", part: "cloth", pivot: [9, 18], amp: 5, tone: "none", cycles: 3, sfx: "flap"}],
};
