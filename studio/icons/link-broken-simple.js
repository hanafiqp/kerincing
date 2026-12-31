// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "link-broken-simple",
  label: "Broken link simple",
  group: "Browser & web",
  story: "Links strain, snap apart, sparks fly",
  color: "#34C98A",
  body: "metal",
  size: 0.6,
  simple: "link-broken",
  line: `<g data-part="link1"><path class="liq" d="M22.3 14.3 L27.3 9.3 A8 8 0 0 1 38.7 20.7 L33.7 25.7"/></g><g data-part="link2"><path class="liq" d="M25.7 33.7 L20.7 38.7 A8 8 0 0 1 9.3 27.3 L14.3 22.3"/></g><g data-part="snapA"><path class="liq" d="M15 5 V9.5 M5 15 H9.5"/></g><g data-part="snapB"><path class="liq" d="M33 38.5 V43 M38.5 33 H43"/></g>`,
  glyph: `<g data-part="link1"><path class="i o" d="M22.3 14.3 L27.3 9.3 A8 8 0 0 1 38.7 20.7 L33.7 25.7"/></g><g data-part="link2"><path class="i o" d="M25.7 33.7 L20.7 38.7 A8 8 0 0 1 9.3 27.3 L14.3 22.3"/></g><g data-part="snapA"><path class="i o" d="M15 5 V9.5"/><path class="i o" d="M5 15 H9.5"/></g><g data-part="snapB"><path class="i o" d="M33 38.5 V43"/><path class="i o" d="M38.5 33 H43"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="link1"><path d="M22.3 14.3 L27.3 9.3 A8 8 0 0 1 38.7 20.7 L33.7 25.7" fill="none" stroke="#34C98A" stroke-width="4.8"/></g><g data-part="link2"><path d="M25.7 33.7 L20.7 38.7 A8 8 0 0 1 9.3 27.3 L14.3 22.3" fill="none" stroke="#34C98A" stroke-width="4.8"/></g><g data-part="snapA"><path d="M15 5 V9.5" fill="none" stroke="#34C98A" stroke-width="4.8"/><path d="M5 15 H9.5" fill="none" stroke="#34C98A" stroke-width="4.8"/></g><g data-part="snapB"><path d="M33 38.5 V43" fill="none" stroke="#34C98A" stroke-width="4.8"/><path d="M38.5 33 H43" fill="none" stroke="#34C98A" stroke-width="4.8"/></g></g></svg>`,
  parts: {link1: null, link2: null, snapA: null, snapB: null},
  motion: [{verb: "slide", sfx: "none", part: "link1", by: [2.4, -2.4], hold: 0, material: "switch"}, {verb: "slide", sfx: "crack", sfxAt: 90, part: "link2", by: [-2.4, 2.4], hold: 0, material: "switch"}, {verb: "pop", part: "snapA", scale: 1.35, delay: 110, tone: "none"}, {verb: "pop", part: "snapB", scale: 1.35, delay: 110, tone: "none"}],
};
