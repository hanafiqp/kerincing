// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bathrobe-simple",
  label: "Bathrobe simple",
  group: "Spa & wellness",
  story: "Robe sways on its hook, belt swings",
  color: "#F2789F",
  simple: "bathrobe",
  line: `<g data-part="robe"><path class="s" d="M12.5 29.5 H4.5 L8 12.5 L17.5 5 H30.5 L40 12.5 L43.5 29.5 H35.5"/><path class="s" d="M12.5 19.5 V43 H35.5 V19.5"/><path d="M17.5 5 L24 26 L30.5 5 M12.5 26 H35.5 M24 26 V43"/></g>`,
  glyph: `<g data-part="robe"><path class="b" d="M12.5 29.5 H4.5 L8 12.5 L17.5 5 H30.5 L40 12.5 L43.5 29.5 H35.5"/><path class="b" d="M12.5 19.5 V43 H35.5 V19.5"/><path class="ko i" d="M17.5 5 L24 26 L30.5 5"/><path class="ko i" d="M12.5 26 H35.5"/><path class="ko i" d="M24 26 V43"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="robe"><path d="M12.5 29.5 H4.5 L8 12.5 L17.5 5 H30.5 L40 12.5 L43.5 29.5 H35.5" fill="#F2789F" stroke="#F2789F"/><path d="M12.5 19.5 V43 H35.5 V19.5" fill="#F2789F" stroke="#F2789F"/><path d="M17.5 5 L24 26 L30.5 5" fill="none" stroke="#fff"/><path d="M12.5 26 H35.5" fill="none" stroke="#fff"/><path d="M24 26 V43" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {robe: null},
  motion: [{verb: "ring", part: "robe", pivot: [24, 4], amp: 5, cycles: 3, tone: "none", sfx: "rustle"}],
};
