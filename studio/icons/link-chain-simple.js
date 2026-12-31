// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "link-chain-simple",
  label: "Link simple",
  group: "Editing & text",
  story: "Slides out and back",
  color: "#34C98A",
  simple: "link-chain",
  line: `<g data-part="link2"><path class="liq" d="M20 26.5a9.5 9.5 0 0 0 14.3 1l5.2-5.2A9.5 9.5 0 0 0 26 8.9l-3 3"/></g><g data-part="link1"><path class="liq" d="M28 21.5a9.5 9.5 0 0 0-14.3-1l-5.2 5.2A9.5 9.5 0 0 0 22 39.1l3-3"/></g>`,
  glyph: `<g data-part="link2"><path class="i o" d="M20 26.5a9.5 9.5 0 0 0 14.3 1l5.2-5.2A9.5 9.5 0 0 0 26 8.9l-3 3"/></g><g data-part="link1"><path class="i o" d="M28 21.5a9.5 9.5 0 0 0-14.3-1l-5.2 5.2A9.5 9.5 0 0 0 22 39.1l3-3"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="link2"><path d="M20 26.5a9.5 9.5 0 0 0 14.3 1l5.2-5.2A9.5 9.5 0 0 0 26 8.9l-3 3" fill="none" stroke="#34C98A" stroke-width="4.8"/></g><g data-part="link1"><path d="M28 21.5a9.5 9.5 0 0 0-14.3-1l-5.2 5.2A9.5 9.5 0 0 0 22 39.1l3-3" fill="none" stroke="#34C98A" stroke-width="4.8"/></g></g></svg>`,
  parts: {link2: null, link1: null},
  motion: [{verb: "slide", part: "link2", by: [1.8, -1.8], hold: 100, material: "none", sfx: "clink"}, {verb: "slide", part: "link1", by: [-1.8, 1.8], hold: 100, sfx: "none"}],
};
