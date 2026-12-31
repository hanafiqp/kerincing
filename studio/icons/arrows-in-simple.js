// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrows-in-simple",
  label: "Arrows in simple",
  group: "Basic arrows",
  story: "Pulls in from every corner",
  color: "#F06595",
  body: "ui",
  size: 0.8,
  simple: "arrows-in",
  line: `<g data-part="a1"><path class="liq" d="M43.4 4.6 L28.13 19.87 M28.13 6.84 L28.13 19.87 L41.16 19.87"/></g><g data-part="a2"><path class="liq" d="M43.4 43.4 L28.13 28.13 M41.16 28.13 L28.13 28.13 L28.13 41.16"/></g><g data-part="a3"><path class="liq" d="M4.6 43.4 L19.87 28.13 M19.87 41.16 L19.87 28.13 L6.84 28.13"/></g><g data-part="a4"><path class="liq" d="M4.6 4.6 L19.87 19.87 M6.84 19.87 L19.87 19.87 L19.87 6.84"/></g>`,
  glyph: `<g data-part="a1"><path class="i o" d="M43.4 4.6 L28.13 19.87"/><path class="i o" d="M28.13 6.84 L28.13 19.87 L41.16 19.87"/></g><g data-part="a2"><path class="i o" d="M43.4 43.4 L28.13 28.13"/><path class="i o" d="M41.16 28.13 L28.13 28.13 L28.13 41.16"/></g><g data-part="a3"><path class="i o" d="M4.6 43.4 L19.87 28.13"/><path class="i o" d="M19.87 41.16 L19.87 28.13 L6.84 28.13"/></g><g data-part="a4"><path class="i o" d="M4.6 4.6 L19.87 19.87"/><path class="i o" d="M6.84 19.87 L19.87 19.87 L19.87 6.84"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="a1"><path d="M43.4 4.6 L28.13 19.87" fill="none" stroke="#F06595" stroke-width="4.8"/><path d="M28.13 6.84 L28.13 19.87 L41.16 19.87" fill="none" stroke="#F06595" stroke-width="4.8"/></g><g data-part="a2"><path d="M43.4 43.4 L28.13 28.13" fill="none" stroke="#F06595" stroke-width="4.8"/><path d="M41.16 28.13 L28.13 28.13 L28.13 41.16" fill="none" stroke="#F06595" stroke-width="4.8"/></g><g data-part="a3"><path d="M4.6 43.4 L19.87 28.13" fill="none" stroke="#F06595" stroke-width="4.8"/><path d="M19.87 41.16 L19.87 28.13 L6.84 28.13" fill="none" stroke="#F06595" stroke-width="4.8"/></g><g data-part="a4"><path d="M4.6 4.6 L19.87 19.87" fill="none" stroke="#F06595" stroke-width="4.8"/><path d="M6.84 19.87 L19.87 19.87 L19.87 6.84" fill="none" stroke="#F06595" stroke-width="4.8"/></g></g></svg>`,
  parts: {a1: null, a2: null, a3: null, a4: null},
  motion: [{verb: "slide", part: "a1", by: [-1.6, 1.6], hold: 120, sfx: "shrink"}, {verb: "slide", part: "a2", by: [-1.6, -1.6], hold: 120, sfx: "none"}, {verb: "slide", part: "a3", by: [1.6, -1.6], hold: 120, sfx: "none"}, {verb: "slide", part: "a4", by: [1.6, 1.6], hold: 120, sfx: "none"}],
};
