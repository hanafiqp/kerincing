// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "video-call-simple",
  label: "Video call simple",
  group: "Communication",
  story: "Rec light blinks on, caller pops in",
  color: "#6366F1",
  simple: "video-call",
  line: `<g data-part="caller"><path class="s" d="M9 9 H28 A5 5 0 0 1 33 14 V34 A5 5 0 0 1 28 39 H9 A5 5 0 0 1 4 34 V14 A5 5 0 0 1 9 9 Z"/><path class="s lt" d="M22.5 20 A4 4 0 0 1 18.5 24 A4 4 0 0 1 14.5 20 A4 4 0 0 1 18.5 16 A4 4 0 0 1 22.5 20 Z"/><path d="M11.5 32 C12.3 29 15 28 18.5 28 S24.7 29 25.5 32"/></g><path d="M33 21 L43.5 14.5 V33.5 L33 27"/>`,
  glyph: `<g data-part="caller"><path class="b" d="M9 9 H28 A5 5 0 0 1 33 14 V34 A5 5 0 0 1 28 39 H9 A5 5 0 0 1 4 34 V14 A5 5 0 0 1 9 9 Z"/><path class="ko i" d="M22.5 20 A4 4 0 0 1 18.5 24 A4 4 0 0 1 14.5 20 A4 4 0 0 1 18.5 16 A4 4 0 0 1 22.5 20 Z"/><path class="ko i" d="M11.5 32 C12.3 29 15 28 18.5 28 S24.7 29 25.5 32"/></g><path class="i" d="M33 21 L43.5 14.5 V33.5 L33 27"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="caller"><path d="M9 9 H28 A5 5 0 0 1 33 14 V34 A5 5 0 0 1 28 39 H9 A5 5 0 0 1 4 34 V14 A5 5 0 0 1 9 9 Z" fill="#6366F1" stroke="#6366F1"/><path d="M22.5 20 A4 4 0 0 1 18.5 24 A4 4 0 0 1 14.5 20 A4 4 0 0 1 18.5 16 A4 4 0 0 1 22.5 20 Z" fill="none" stroke="#fff"/><path d="M11.5 32 C12.3 29 15 28 18.5 28 S24.7 29 25.5 32" fill="none" stroke="#fff"/></g><path d="M33 21 L43.5 14.5 V33.5 L33 27" fill="none" stroke="#6366F1"/></g></svg>`,
  parts: {caller: null},
  motion: [{verb: "pop", part: "caller", scale: 1.18, origin: "50% 100%", delay: 260, sfx: "beep"}],
};
