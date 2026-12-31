// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "deploy-rocket-plus-simple",
  label: "Deploy rocket plus simple",
  group: "Everyday actions",
  story: "Rocket lifts, plus spins in",
  color: "#FF6B5B",
  accent: "#5B7CFF",
  body: "metal",
  size: 3,
  simple: "deploy-rocket-plus",
  line: `<g data-part="base"><path class="s" d="M21 5.12 L22.03 5.94 L23.15 6.97 L24.16 8.05 L25.06 9.18 L25.84 10.36 L26.52 11.58 L27.09 12.84 L27.56 14.15 L27.87 15.27 L28.12 16.42 L28.3 17.59 L28.44 19.04 L28.48 20.52 L28.48 29.32 L13.52 29.32 L13.52 20.52 L13.56 19.04 L13.7 17.59 L13.88 16.42 L14.13 15.27 L14.44 14.15 L14.91 12.84 L15.48 11.58 L16.16 10.36 L16.94 9.18 L17.84 8.05 L18.85 6.97 L19.97 5.94 L21 5.12 Z"/><path d="M13.52 20.08 L5.16 27.56 L5.16 35.48 L13.52 29.32 M28.48 20.08 L32.94 24.07"/><circle class="pt" cx="21" cy="17.88" r="3"/><path d="M21 35.48 V38.56"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M21 5.12 C26.28 9.08 28.48 14.36 28.48 20.52 V29.32 H13.52 V20.52 C13.52 14.36 15.72 9.08 21 5.12 Z"/><path class="i" d="M13.52 20.08 L5.16 27.56 V35.48 L13.52 29.32"/><path class="i" d="M28.48 20.08 L36.84 27.56 V35.48 L28.48 29.32"/><path class="i" d="M21 35.48 V38.56"/><circle class="ko pt" cx="21" cy="17.88" r="3"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M21 5.12 C26.28 9.08 28.48 14.36 28.48 20.52 V29.32 H13.52 V20.52 C13.52 14.36 15.72 9.08 21 5.12 Z" fill="#FF6B5B" stroke="#FF6B5B"/><path d="M13.52 20.08 L5.16 27.56 V35.48 L13.52 29.32" fill="none" stroke="#FF6B5B"/><path d="M28.48 20.08 L36.84 27.56 V35.48 L28.48 29.32" fill="none" stroke="#FF6B5B"/><path d="M21 35.48 V38.56" fill="none" stroke="#FF6B5B"/><circle cx="21" cy="17.88" r="3" fill="#fff"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [2, -2], hold: 50, sfx: "jet", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
