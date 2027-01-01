// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "flashlight-off-simple",
  label: "Flashlight off simple",
  group: "Basic tools",
  story: "Switch clicks, line strikes it out",
  color: "#2F6FE0",
  accent: "#FF5263",
  body: "metal",
  size: 0.6,
  simple: "flashlight-off",
  line: `<g data-part="base"><path class="s" d="M14.75 5.5 L36 5.5 L36 13 L30.5 20.5 L30.5 21.25"/><path d="M30.5 39.75 L30.5 42.5 L17.5 42.5 L17.5 26.75"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M12 5.5 H36 V13 L30.5 20.5 V42.5 H17.5 V20.5 L12 13 Z"/><path class="ko i" d="M24 27 V30.5"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M12 5.5 H36 V13 L30.5 20.5 V42.5 H17.5 V20.5 L12 13 Z" fill="#2F6FE0" stroke="#2F6FE0"/><path d="M24 27 V30.5" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "touch", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
