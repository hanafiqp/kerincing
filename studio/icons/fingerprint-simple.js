// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "fingerprint-simple",
  label: "Fingerprint simple",
  group: "Security",
  story: "Gets pressed, then pops",
  color: "#14B8A6",
  simple: "fingerprint",
  line: `<g data-part="pad"><path class="liq" d="M24 21.5 C24 30 23 37 20.5 43 M14.5 40 C16 35 15.8 30 15.8 21.5 A8.2 8.2 0 0 1 32.2 21.5 C32.2 29.5 31.8 36 30 42 M7.5 33 C8 30 8 26 8 21.5 A16 16 0 0 1 40 21.5 C40 26.5 39.8 31 39 35.5"/></g>`,
  glyph: `<g data-part="pad"><path class="i o" d="M24 21.5 C24 30 23 37 20.5 43"/><path class="i o" d="M14.5 40 C16 35 15.8 30 15.8 21.5 A8.2 8.2 0 0 1 32.2 21.5 C32.2 29.5 31.8 36 30 42"/><path class="i o" d="M7.5 33 C8 30 8 26 8 21.5 A16 16 0 0 1 40 21.5 C40 26.5 39.8 31 39 35.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="pad"><path d="M24 21.5 C24 30 23 37 20.5 43" fill="none" stroke="#14B8A6" stroke-width="4.8"/><path d="M14.5 40 C16 35 15.8 30 15.8 21.5 A8.2 8.2 0 0 1 32.2 21.5 C32.2 29.5 31.8 36 30 42" fill="none" stroke="#14B8A6" stroke-width="4.8"/><path d="M7.5 33 C8 30 8 26 8 21.5 A16 16 0 0 1 40 21.5 C40 26.5 39.8 31 39 35.5" fill="none" stroke="#14B8A6" stroke-width="4.8"/></g></g></svg>`,
  parts: {pad: null},
  motion: [{verb: "press", part: "pad", depth: 1.6, sfx: "beep"}, {verb: "pop", part: "pad", scale: 1.06, sfx: "success", delay: 450}],
};
