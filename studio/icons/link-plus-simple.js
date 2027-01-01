// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "link-plus-simple",
  label: "Add link simple",
  group: "Browser & web",
  story: "Links clink together, plus pops",
  color: "#34C98A",
  body: "metal",
  size: 0.5,
  simple: "link-plus",
  line: `<g data-part="link1"><path class="liq" d="M17.5 10 H13 A8.5 8.5 0 0 0 13 27 H17.5"/></g><g data-part="link2"><path class="liq" d="M29 10 L34.25 10 L35.24 10.09 L36.22 10.3 L36.93 10.52 L37.62 10.81 L38.71 11.42 L39.31 11.87 L39.88 12.36 L40.71 13.28 L41.14 13.9 L41.52 14.54 L41.84 15.22 L42.1 15.92 L42.29 16.64 L42.43 17.38 L42.49 18.13 L42.49 18.87 L42.43 19.62 L42.29 20.36 L42.1 21.08 L41.84 21.78 L41.52 22.46 L41.14 23.1 L40.71 23.72 L40.23 24.29"/></g><path class="liq" d="M16.5 18.5 H30.5"/><g data-part="badge"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="link1"><path class="i o" d="M17.5 10 H13 A8.5 8.5 0 0 0 13 27 H17.5"/></g><g data-part="link2"><path class="i o" d="M29 10 H34 A8.5 8.5 0 0 1 34 27 H29"/></g><path class="i o" d="M16.5 18.5 H30.5"/><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="badge"><path class="i o" d="M36.5 29.5 V43.5"/><path class="i o" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="link1"><path d="M17.5 10 H13 A8.5 8.5 0 0 0 13 27 H17.5" fill="none" stroke="#34C98A" stroke-width="4.8"/></g><g data-part="link2"><path d="M29 10 H34 A8.5 8.5 0 0 1 34 27 H29" fill="none" stroke="#34C98A" stroke-width="4.8"/></g><path d="M16.5 18.5 H30.5" fill="none" stroke="#34C98A" stroke-width="4.8"/><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="badge"><path d="M36.5 29.5 V43.5" fill="none" stroke="#34C98A" stroke-width="4.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#34C98A" stroke-width="4.8"/></g></g></svg>`,
  parts: {link1: null, link2: null, badge: null},
  motion: [{verb: "slide", sfx: "clink", sfxAt: 330, part: "link2", by: [3, -3], hold: 40, material: "none"}, {verb: "pop", sfx: "add", part: "badge", scale: 1.3, delay: 440, tone: "none"}],
};
