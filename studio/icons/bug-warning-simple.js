// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bug-warning-simple",
  label: "Bug warning simple",
  group: "Tool actions",
  story: "Bug wriggles, warning wobbles",
  color: "#34C26B",
  accent: "#FFC83D",
  body: "creature",
  size: 0.1,
  simple: "bug-warning",
  line: `<g data-part="base"><path class="s" d="M21 12.6 H21 A8.8 8.8 0 0 1 29.8 21.4 V28.88 A8.8 8.8 0 0 1 21 37.68 H21 A8.8 8.8 0 0 1 12.2 28.88 V21.4 A8.8 8.8 0 0 1 21 12.6 Z"/><path d="M13.96 5.12 L17.48 13.04 M28.04 5.12 L24.52 13.04 M12.2 20.52 L5.6 16.56 M12.2 26.68 L4.28 26.68 M13.52 32.4 L6.48 36.8 M29.8 20.52 L36.4 16.56 M21 22.28 L21 29.32"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M21 12.6 H21 A8.8 8.8 0 0 1 29.8 21.4 V28.88 A8.8 8.8 0 0 1 21 37.68 H21 A8.8 8.8 0 0 1 12.2 28.88 V21.4 A8.8 8.8 0 0 1 21 12.6 Z"/><path class="i" d="M13.96 5.12 L17.48 13.04"/><path class="i" d="M28.04 5.12 L24.52 13.04"/><path class="i" d="M12.2 20.52 L5.6 16.56"/><path class="i" d="M12.2 26.68 H4.28"/><path class="i" d="M13.52 32.4 L6.48 36.8"/><path class="i" d="M29.8 20.52 L36.4 16.56"/><path class="i" d="M29.8 26.68 H37.72"/><path class="i" d="M28.48 32.4 L35.52 36.8"/><path class="ko i" d="M21 22.28 V29.32"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M21 12.6 H21 A8.8 8.8 0 0 1 29.8 21.4 V28.88 A8.8 8.8 0 0 1 21 37.68 H21 A8.8 8.8 0 0 1 12.2 28.88 V21.4 A8.8 8.8 0 0 1 21 12.6 Z" fill="#34C26B" stroke="#34C26B"/><path d="M13.96 5.12 L17.48 13.04" fill="none" stroke="#34C26B"/><path d="M28.04 5.12 L24.52 13.04" fill="none" stroke="#34C26B"/><path d="M12.2 20.52 L5.6 16.56" fill="none" stroke="#34C26B"/><path d="M12.2 26.68 H4.28" fill="none" stroke="#34C26B"/><path d="M13.52 32.4 L6.48 36.8" fill="none" stroke="#34C26B"/><path d="M29.8 20.52 L36.4 16.56" fill="none" stroke="#34C26B"/><path d="M29.8 26.68 H37.72" fill="none" stroke="#34C26B"/><path d="M28.48 32.4 L35.52 36.8" fill="none" stroke="#34C26B"/><path d="M21 22.28 V29.32" fill="none" stroke="#fff"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FFC83D"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 7, cycles: 1, tone: "none", sfx: "buzz", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
