// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "gamepad-simple",
  label: "Gamepad simple",
  group: "Leisure",
  story: "Swings, then pops",
  color: "#8B5CF6",
  simple: "gamepad",
  line: `<g data-part="pad"><path class="s" d="M16 12h16a12 12 0 0 1 12 12c0 7-1.5 13-6 13-4 0-5-5-9-5H19c-4 0-5 5-9 5-4.5 0-6-6-6-13a12 12 0 0 1 12-12Z"/><path d="M16 18v8 M12 22h8"/><g data-part="btnA"><circle class="pt" cx="30.5" cy="19.5" r="2.7"/></g><g data-part="btnB"><circle class="pt" cx="35.5" cy="25" r="2.7"/></g></g>`,
  glyph: `<g data-part="pad"><path class="b" d="M16 12h16a12 12 0 0 1 12 12c0 7-1.5 13-6 13-4 0-5-5-9-5H19c-4 0-5 5-9 5-4.5 0-6-6-6-13a12 12 0 0 1 12-12Z"/><g data-part="btnA"><circle class="ko pt" cx="30.5" cy="19.5" r="2.7"/></g><g data-part="btnB"><circle class="ko pt" cx="35.5" cy="25" r="2.7"/></g><path class="ko i" d="M16 18v8"/><path class="ko i" d="M12 22h8"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="pad"><path d="M16 12h16a12 12 0 0 1 12 12c0 7-1.5 13-6 13-4 0-5-5-9-5H19c-4 0-5 5-9 5-4.5 0-6-6-6-13a12 12 0 0 1 12-12Z" fill="#8B5CF6" stroke="#8B5CF6"/><g data-part="btnA"><circle cx="30.5" cy="19.5" r="2.7" fill="#fff"/></g><g data-part="btnB"><circle cx="35.5" cy="25" r="2.7" fill="#fff"/></g><path d="M16 18v8" fill="none" stroke="#fff"/><path d="M12 22h8" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {pad: null, btnA: "pad", btnB: "pad"},
  motion: [{verb: "ring", part: "pad", pivot: [24, 24], amp: 4, cycles: 2, tone: "none", sfx: "none"}, {verb: "pop", part: "btnA", scale: 1.5, tone: "none", sfx: "boot"}, {verb: "pop", part: "btnB", scale: 1.5, delay: 170, tone: "none", sfx: "none"}],
};
