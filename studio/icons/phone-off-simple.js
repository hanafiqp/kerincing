// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "phone-off-simple",
  label: "Phone off simple",
  group: "Communication",
  story: "Handset rattles, line strikes it out",
  color: "#22C55E",
  accent: "#FF5263",
  body: "plastic",
  size: 0.7,
  simple: "phone-off",
  line: `<g data-part="handset"><path class="s" d="M16 20.5 L21 16.5 L17 7 H10.5 C7.9 7 5.8 9.2 6 11.8 C6.5 17.6 8.3 23 10.9 27.6"/><path class="s" d="M27.5 32 L31.5 27 L41 31 V37 C41 39.6 38.8 41.7 36.2 41.5 C30.5 40.9 25.4 39.3 20.8 36.6"/></g><g data-part="mark"><path class="liq" d="M41.5 6.5 L6.5 41.5"/></g>`,
  glyph: `<g data-part="handset"><path class="b" d="M16 20.5 L21 16.5 L17 7 H10.5 C7.9 7 5.8 9.2 6 11.8 C6.5 17.6 8.3 23 10.9 27.6"/><path class="b" d="M27.5 32 L31.5 27 L41 31 V37 C41 39.6 38.8 41.7 36.2 41.5 C30.5 40.9 25.4 39.3 20.8 36.6"/></g><g data-part="mark"><path class="i" d="M41.5 6.5 L6.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="handset"><path d="M16 20.5 L21 16.5 L17 7 H10.5 C7.9 7 5.8 9.2 6 11.8 C6.5 17.6 8.3 23 10.9 27.6" fill="#22C55E" stroke="#22C55E"/><path d="M27.5 32 L31.5 27 L41 31 V37 C41 39.6 38.8 41.7 36.2 41.5 C30.5 40.9 25.4 39.3 20.8 36.6" fill="#22C55E" stroke="#22C55E"/></g><g data-part="mark"><path d="M41.5 6.5 L6.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {handset: null, mark: null},
  motion: [{verb: "ring", part: "handset", pivot: [20, 28], style: "rattle", amp: 7, cycles: 3, tone: "none", sfx: "phone-ring"}, {verb: "pop", part: "mark", scale: 1.1, origin: "100% 0%", sfx: "off", delay: 150}],
};
