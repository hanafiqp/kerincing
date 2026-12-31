// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "alarm-clock-simple",
  label: "Alarm clock simple",
  group: "Office & tech",
  story: "Rattles and rings: wake up!",
  color: "#FF6B6B",
  simple: "alarm-clock",
  line: `<g data-part="clock"><path class="s" d="M38.5 26 A14.5 14.5 0 0 1 24 40.5 A14.5 14.5 0 0 1 9.5 26 A14.5 14.5 0 0 1 24 11.5 A14.5 14.5 0 0 1 38.5 26 Z"/><path d="M24 18 V26 L29.5 29 M13.7 36.3 L9 41.5 M34.3 36.3 L39 41.5 M5.5 14.5 L13.5 6.5 M42.5 14.5 L34.5 6.5"/></g>`,
  glyph: `<g data-part="clock"><path class="b" d="M38.5 26 A14.5 14.5 0 0 1 24 40.5 A14.5 14.5 0 0 1 9.5 26 A14.5 14.5 0 0 1 24 11.5 A14.5 14.5 0 0 1 38.5 26 Z"/><path class="i" d="M13.7 36.3 L9 41.5"/><path class="i" d="M34.3 36.3 L39 41.5"/><path class="i" d="M5.5 14.5 L13.5 6.5"/><path class="i" d="M42.5 14.5 L34.5 6.5"/><path class="ko i" d="M24 18 V26 L29.5 29"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="clock"><path d="M38.5 26 A14.5 14.5 0 0 1 24 40.5 A14.5 14.5 0 0 1 9.5 26 A14.5 14.5 0 0 1 24 11.5 A14.5 14.5 0 0 1 38.5 26 Z" fill="#FF6B6B" stroke="#FF6B6B"/><path d="M13.7 36.3 L9 41.5" fill="none" stroke="#FF6B6B"/><path d="M34.3 36.3 L39 41.5" fill="none" stroke="#FF6B6B"/><path d="M5.5 14.5 L13.5 6.5" fill="none" stroke="#FF6B6B"/><path d="M42.5 14.5 L34.5 6.5" fill="none" stroke="#FF6B6B"/><path d="M24 18 V26 L29.5 29" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {clock: null},
  motion: [{verb: "ring", part: "clock", pivot: [24, 42], style: "rattle", amp: 5, tone: "phone", sfx: "phone-ring"}],
};
