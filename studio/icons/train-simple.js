// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "train-simple",
  label: "Train simple",
  group: "Vehicles",
  story: "Swings",
  color: "#2DB36F",
  body: "metal",
  size: 4,
  simple: "train",
  line: `<g data-part="train"><path class="s" d="M17 5 H31 A7 7 0 0 1 38 12 V30 A7 7 0 0 1 31 37 H17 A7 7 0 0 1 10 30 V12 A7 7 0 0 1 17 5 Z"/><circle class="pt" cx="18" cy="29.5" r="2.4"/><circle class="pt" cx="30" cy="29.5" r="2.4"/><path d="M10 21.5h28"/></g><path d="M15.5 37l-4 6 M32.5 37l4 6"/>`,
  glyph: `<g data-part="train"><path class="b" d="M17 5 H31 A7 7 0 0 1 38 12 V30 A7 7 0 0 1 31 37 H17 A7 7 0 0 1 10 30 V12 A7 7 0 0 1 17 5 Z"/><circle class="ko pt" cx="18" cy="29.5" r="2.4"/><circle class="ko pt" cx="30" cy="29.5" r="2.4"/><path class="ko i" d="M10 21.5h28"/></g><path class="i" d="M15.5 37l-4 6"/><path class="i" d="M32.5 37l4 6"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="train"><path d="M17 5 H31 A7 7 0 0 1 38 12 V30 A7 7 0 0 1 31 37 H17 A7 7 0 0 1 10 30 V12 A7 7 0 0 1 17 5 Z" fill="#2DB36F" stroke="#2DB36F"/><circle cx="18" cy="29.5" r="2.4" fill="#fff"/><circle cx="30" cy="29.5" r="2.4" fill="#fff"/><path d="M10 21.5h28" fill="none" stroke="#fff"/></g><path d="M15.5 37l-4 6" fill="none" stroke="#2DB36F"/><path d="M32.5 37l4 6" fill="none" stroke="#2DB36F"/></g></svg>`,
  parts: {train: null},
  motion: [{verb: "ring", part: "train", pivot: [24, 37], amp: 4, cycles: 2, tone: "none", sfx: "train"}],
};
