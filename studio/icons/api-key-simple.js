// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "api-key-simple",
  label: "API key simple",
  group: "Access",
  story: "Pops, then gets pressed",
  color: "#7A67FF",
  body: "metal",
  size: 0.4,
  simple: "api-key",
  line: `<g data-part="key"><path class="liq" d="M21 26.5 A8.5 8.5 0 0 1 12.5 35 A8.5 8.5 0 0 1 4 26.5 A8.5 8.5 0 0 1 12.5 18 A8.5 8.5 0 0 1 21 26.5 Z"/><path class="liq" d="M18.5 20.5 L35.5 4.5 M28.5 11 L34 17"/><g data-part="code"><path class="liq" d="M33 31.5 L28.5 36.5 L33 41.5 M39.5 31.5 L44 36.5 L39.5 41.5"/></g></g>`,
  glyph: `<g data-part="key"><path class="i o" d="M21 26.5 A8.5 8.5 0 0 1 12.5 35 A8.5 8.5 0 0 1 4 26.5 A8.5 8.5 0 0 1 12.5 18 A8.5 8.5 0 0 1 21 26.5 Z"/><path class="i o" d="M18.5 20.5 L35.5 4.5"/><path class="i o" d="M28.5 11 L34 17"/><g data-part="code"><path class="i o" d="M33 31.5 L28.5 36.5 L33 41.5"/><path class="i o" d="M39.5 31.5 L44 36.5 L39.5 41.5"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="key"><path d="M21 26.5 A8.5 8.5 0 0 1 12.5 35 A8.5 8.5 0 0 1 4 26.5 A8.5 8.5 0 0 1 12.5 18 A8.5 8.5 0 0 1 21 26.5 Z" fill="none" stroke="#7A67FF" stroke-width="4.8"/><path d="M18.5 20.5 L35.5 4.5" fill="none" stroke="#7A67FF" stroke-width="4.8"/><path d="M28.5 11 L34 17" fill="none" stroke="#7A67FF" stroke-width="4.8"/><g data-part="code"><path d="M33 31.5 L28.5 36.5 L33 41.5" fill="none" stroke="#7A67FF" stroke-width="4.8"/><path d="M39.5 31.5 L44 36.5 L39.5 41.5" fill="none" stroke="#7A67FF" stroke-width="4.8"/></g></g></g></svg>`,
  parts: {key: null, code: "key"},
  motion: [{verb: "pop", sfx: "typing", part: "code", scale: 1.15, tone: "none"}, {verb: "press", sfx: "click", part: "key", depth: 2, delay: 380}],
};
