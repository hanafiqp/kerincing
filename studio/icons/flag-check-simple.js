// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "flag-check-simple",
  label: "Flag check simple",
  group: "Basic places & time",
  story: "Flag waves, check lands",
  color: "#FF5263",
  accent: "#2FC274",
  body: "cloth",
  size: 1.2,
  simple: "flag-check",
  line: `<g data-part="base"><g data-part="cloth"><path class="s" d="M8.75 8.3 C13.5 5.45 18.25 5.45 23 8.3 C27.75 11.15 32.5 11.15 38.2 8.3 L38.2 26.35 C32.5 29.2 27.75 29.2 23 26.35 C18.25 23.5 13.5 23.5 8.75 26.35"/></g><g data-part="pole"><path d="M8.75 5 V43"/></g></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><g data-part="cloth"><path class="b" d="M8.75 8.3 C13.5 5.45 18.25 5.45 23 8.3 C27.75 11.15 32.5 11.15 38.2 8.3 L38.2 26.35 C32.5 29.2 27.75 29.2 23 26.35 C18.25 23.5 13.5 23.5 8.75 26.35"/></g><g data-part="pole"><path class="i" d="M8.75 5 L8.75 8.5"/><path class="i" d="M8.75 26.5 L8.75 43"/><path class="ko i" d="M8.75 8.5 L8.75 26.5"/></g></g><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><g data-part="cloth"><path d="M8.75 8.3 C13.5 5.45 18.25 5.45 23 8.3 C27.75 11.15 32.5 11.15 38.2 8.3 L38.2 26.35 C32.5 29.2 27.75 29.2 23 26.35 C18.25 23.5 13.5 23.5 8.75 26.35" fill="#FF5263" stroke="#FF5263"/></g><g data-part="pole"><path d="M8.75 5 L8.75 8.5" fill="none" stroke="#FF5263"/><path d="M8.75 26.5 L8.75 43" fill="none" stroke="#FF5263"/><path d="M8.75 8.5 L8.75 26.5" fill="none" stroke="#fff"/></g></g><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, cloth: "base", pole: "base", mark: null},
  motion: [{verb: "ring", part: "cloth", pivot: [9, 18], amp: 5, tone: "none", cycles: 2, sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.2, sfx: "success", delay: 150}],
};
