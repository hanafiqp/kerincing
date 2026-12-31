// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "film-reel-simple",
  label: "Film reel simple",
  group: "Media controls",
  story: "Reel spins and the film pulls out",
  color: "#6B7CFF",
  accent: "#FFB020",
  simple: "film-reel",
  line: `<g data-part="reel"><path class="s" d="M39.5 22.5 A17 17 0 0 1 22.5 39.5 A17 17 0 0 1 5.5 22.5 A17 17 0 0 1 22.5 5.5 A17 17 0 0 1 39.5 22.5 Z"/><circle class="pt" cx="22.5" cy="14" r="3.4"/><circle class="pt" cx="29.9" cy="26.8" r="3.4"/><circle class="pt" cx="15.1" cy="26.8" r="3.4"/></g><g data-part="film"><path d="M22.5 39.5 H43"/></g>`,
  glyph: `<g data-part="reel"><path class="b" d="M39.5 22.5 A17 17 0 0 1 22.5 39.5 A17 17 0 0 1 5.5 22.5 A17 17 0 0 1 22.5 5.5 A17 17 0 0 1 39.5 22.5 Z"/><circle class="ko pt" cx="22.5" cy="14" r="3.4"/><circle class="ko pt" cx="29.9" cy="26.8" r="3.4"/><circle class="ko pt" cx="15.1" cy="26.8" r="3.4"/></g><g data-part="film"><path class="i" d="M22.5 39.5 H43"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="reel"><path d="M39.5 22.5 A17 17 0 0 1 22.5 39.5 A17 17 0 0 1 5.5 22.5 A17 17 0 0 1 22.5 5.5 A17 17 0 0 1 39.5 22.5 Z" fill="#6B7CFF" stroke="#6B7CFF"/><circle cx="22.5" cy="14" r="3.4" fill="#fff"/><circle cx="29.9" cy="26.8" r="3.4" fill="#fff"/><circle cx="15.1" cy="26.8" r="3.4" fill="#fff"/></g><g data-part="film"><path d="M22.5 39.5 H43" fill="none" stroke="#6B7CFF"/></g></g></svg>`,
  parts: {reel: null, film: null},
  motion: [{verb: "spin", part: "reel", pivot: [22.5, 22.5], turns: 1, dir: -1, duration: 900, sound: "whirr"}, {verb: "slide", part: "film", by: [1, 0], hold: 420, material: "none"}],
};
