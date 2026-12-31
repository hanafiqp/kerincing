// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "calendar-add-simple",
  label: "Add to calendar simple",
  group: "Time",
  story: "Plus badge spins in and pops",
  color: "#F45DA0",
  simple: "calendar-add",
  line: `<path class="s" d="M14 8.5 H34 A7 7 0 0 1 41 15.5 V35.5 A7 7 0 0 1 34 42.5 H14 A7 7 0 0 1 7 35.5 V15.5 A7 7 0 0 1 14 8.5 Z"/><path d="M7 18.5 H41 M16 4.5 V12 M32 4.5 V12"/><g data-part="badge"><path d="M24 25 V36 M18.5 30.5 H29.5"/></g>`,
  glyph: `<path class="b" d="M14 8.5 H34 A7 7 0 0 1 41 15.5 V35.5 A7 7 0 0 1 34 42.5 H14 A7 7 0 0 1 7 35.5 V15.5 A7 7 0 0 1 14 8.5 Z"/><path class="i" d="M16 4.5 L16 8.5"/><path class="i" d="M32 4.5 L32 8.5"/><g data-part="badge"><path class="ko i" d="M24 25 V36"/><path class="ko i" d="M18.5 30.5 H29.5"/></g><path class="ko i" d="M7 18.5 H41"/><path class="ko i" d="M16 8.5 L16 12"/><path class="ko i" d="M32 8.5 L32 12"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 8.5 H34 A7 7 0 0 1 41 15.5 V35.5 A7 7 0 0 1 34 42.5 H14 A7 7 0 0 1 7 35.5 V15.5 A7 7 0 0 1 14 8.5 Z" fill="#F45DA0" stroke="#F45DA0"/><path d="M16 4.5 L16 8.5" fill="none" stroke="#F45DA0"/><path d="M32 4.5 L32 8.5" fill="none" stroke="#F45DA0"/><g data-part="badge"><path d="M24 25 V36" fill="none" stroke="#fff"/><path d="M18.5 30.5 H29.5" fill="none" stroke="#fff"/></g><path d="M7 18.5 H41" fill="none" stroke="#fff"/><path d="M16 8.5 L16 12" fill="none" stroke="#fff"/><path d="M32 8.5 L32 12" fill="none" stroke="#fff"/></g></svg>`,
  parts: {badge: null},
  motion: [{verb: "spin", part: "badge", pivot: [24, 30.5], turns: 1, duration: 520, sound: "none"}, {verb: "pop", part: "badge", scale: 1.2, tone: "pop", delay: 620}],
};
