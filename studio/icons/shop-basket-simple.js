// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shop-basket-simple",
  label: "Shopping basket simple",
  group: "Shopping",
  story: "Handle folds down, apple pops up",
  color: "#E5484D",
  accent: "#7BC74D",
  simple: "shop-basket",
  line: `<path class="s" d="M8 19 L11.2 38 A4.5 4.5 0 0 0 15.6 41.8 H32.4 A4.5 4.5 0 0 0 36.8 38 L40 19"/><g data-part="handle"><path d="M13 19 L20.5 6 M35 19 L27.5 6"/></g><path d="M4.5 19 H43.5 M19.5 27 V33.5 M28.5 27 V33.5"/>`,
  glyph: `<path class="b" d="M8 19 L11.2 38 A4.5 4.5 0 0 0 15.6 41.8 H32.4 A4.5 4.5 0 0 0 36.8 38 L40 19"/><g data-part="handle"><path class="i" d="M13 19 L20.5 6"/><path class="i" d="M35 19 L27.5 6"/></g><path class="i" d="M4.5 19 L8 19"/><path class="i" d="M40 19 L43.5 19"/><path class="ko i" d="M8 19 L40 19"/><path class="ko i" d="M19.5 27 V33.5"/><path class="ko i" d="M28.5 27 V33.5"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 19 L11.2 38 A4.5 4.5 0 0 0 15.6 41.8 H32.4 A4.5 4.5 0 0 0 36.8 38 L40 19" fill="#E5484D" stroke="#E5484D"/><g data-part="handle"><path d="M13 19 L20.5 6" fill="none" stroke="#E5484D"/><path d="M35 19 L27.5 6" fill="none" stroke="#E5484D"/></g><path d="M4.5 19 L8 19" fill="none" stroke="#E5484D"/><path d="M40 19 L43.5 19" fill="none" stroke="#E5484D"/><path d="M8 19 L40 19" fill="none" stroke="#fff"/><path d="M19.5 27 V33.5" fill="none" stroke="#fff"/><path d="M28.5 27 V33.5" fill="none" stroke="#fff"/></g></svg>`,
  parts: {handle: null},
  motion: [{verb: "open", part: "handle", hinge: [24, 19], mode: "fold", fold: 0.35, hold: 240, material: "hard"}],
};
