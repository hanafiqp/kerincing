// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "hourglass-off-simple",
  label: "Hourglass off simple",
  group: "Desk & paper actions",
  story: "Sand runs, line strikes it out",
  color: "#C77D3A",
  accent: "#FF5263",
  body: "glass",
  size: 0.4,
  simple: "hourglass-off",
  line: `<path class="s n" d="M14 5.5 H34 V13 C34 20 14 28 14 35 V42.5 H34 V35 C34 28 14 20 14 13 Z"/><g data-part="base"><path d="M14.75 5.5 L37.5 5.5 M10.5 42.5 L33.25 42.5 M34 5.5 L34 13.15 L33.93 13.74 L33.77 14.33 L33.53 14.93 L33.22 15.54 L32.83 16.14 L32.26 16.91 L30.84 18.44 L29.12 20 M18.88 28 L17.16 29.56 L15.74 31.09 L15.17 31.86 L14.78 32.46 L14.47 33.07 L14.23 33.67 L14.07 34.26 L14 34.85 L14 42.5"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M14 5.5 H34 V13 C34 20 14 28 14 35 V42.5 H34 V35 C34 28 14 20 14 13 Z"/><path class="i" d="M10.5 5.5 L14 5.5"/><path class="i" d="M34 5.5 L37.5 5.5"/><path class="i" d="M10.5 42.5 L37.5 42.5"/><path class="i" d="M14 5.5 V13 C14 20 34 28 34 35 V42.5"/><path class="i" d="M34 5.5 V13 C34 20 14 28 14 35 V42.5"/><path class="ko i" d="M14 5.5 L34 5.5"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M14 5.5 H34 V13 C34 20 14 28 14 35 V42.5 H34 V35 C34 28 14 20 14 13 Z" fill="#C77D3A" stroke="#C77D3A"/><path d="M10.5 5.5 L14 5.5" fill="none" stroke="#C77D3A"/><path d="M34 5.5 L37.5 5.5" fill="none" stroke="#C77D3A"/><path d="M10.5 42.5 L37.5 42.5" fill="none" stroke="#C77D3A"/><path d="M14 5.5 V13 C14 20 34 28 34 35 V42.5" fill="none" stroke="#C77D3A"/><path d="M34 5.5 V13 C34 20 14 28 14 35 V42.5" fill="none" stroke="#C77D3A"/><path d="M14 5.5 L34 5.5" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 8, cycles: 1, tone: "none", sfx: "countdown", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
