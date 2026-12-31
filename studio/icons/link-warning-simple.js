// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "link-warning-simple",
  label: "Link warning simple",
  group: "Find & link",
  story: "Links tug, warning wobbles",
  color: "#34C98A",
  body: "metal",
  size: 0.6,
  simple: "link-warning",
  line: `<g data-part="link2"><path class="liq" d="M17.48 23.6 a8.36 8.36 0 0 0 12.58 0.88 l4.58 -4.58 A8.36 8.36 0 0 0 22.76 8.11 l-2.64 2.64"/></g><path class="liq" d="M24.52 19.2 a8.36 8.36 0 0 0 -12.58 -0.88 l-4.58 4.58 A8.36 8.36 0 0 0 19.24 34.69 l2.64 -2.64"/><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="link2"><path class="i o" d="M17.48 23.6 a8.36 8.36 0 0 0 12.58 0.88 l4.58 -4.58 A8.36 8.36 0 0 0 22.76 8.11 l-2.64 2.64"/></g><path class="i o" d="M24.52 19.2 a8.36 8.36 0 0 0 -12.58 -0.88 l-4.58 4.58 A8.36 8.36 0 0 0 19.24 34.69 l2.64 -2.64"/><g data-part="mark"><path class="i o" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="link2"><path d="M17.48 23.6 a8.36 8.36 0 0 0 12.58 0.88 l4.58 -4.58 A8.36 8.36 0 0 0 22.76 8.11 l-2.64 2.64" fill="none" stroke="#34C98A" stroke-width="4.8"/></g><path d="M24.52 19.2 a8.36 8.36 0 0 0 -12.58 -0.88 l-4.58 4.58 A8.36 8.36 0 0 0 19.24 34.69 l2.64 -2.64" fill="none" stroke="#34C98A" stroke-width="4.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#34C98A" stroke-width="4.8"/><circle cx="36.5" cy="43.4" r="2.5" fill="#34C98A"/></g></g></svg>`,
  parts: {link2: null, mark: null},
  motion: [{verb: "slide", by: [3, -3], hold: 50, sfx: "clink", part: "link2"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
