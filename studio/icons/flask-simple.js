// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "flask-simple",
  label: "Flask simple",
  group: "Science",
  story: "Swirls and bubbles",
  color: "#8B5CF6",
  body: "glass",
  size: 0.8,
  simple: "flask",
  line: `<g data-part="all"><path class="s" d="M19.5 5.5 V17.5 L8.5 36.5 A4 4 0 0 0 12 42.5 H36 A4 4 0 0 0 39.5 36.5 L28.5 17.5 V5.5"/><path d="M16 5.5 H32 M13 29 H35"/></g>`,
  glyph: `<g data-part="all"><path class="b" d="M19.5 5.5 V17.5 L8.5 36.5 A4 4 0 0 0 12 42.5 H36 A4 4 0 0 0 39.5 36.5 L28.5 17.5 V5.5"/><path class="i" d="M16 5.5 L19.5 5.5"/><path class="i" d="M28.5 5.5 L32 5.5"/><path class="ko i" d="M19.5 5.5 L28.5 5.5"/><path class="ko i" d="M13 29 H35"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="all"><path d="M19.5 5.5 V17.5 L8.5 36.5 A4 4 0 0 0 12 42.5 H36 A4 4 0 0 0 39.5 36.5 L28.5 17.5 V5.5" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M16 5.5 L19.5 5.5" fill="none" stroke="#8B5CF6"/><path d="M28.5 5.5 L32 5.5" fill="none" stroke="#8B5CF6"/><path d="M19.5 5.5 L28.5 5.5" fill="none" stroke="#fff"/><path d="M13 29 H35" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {all: null},
  motion: [{verb: "ring", part: "all", pivot: [24, 44], amp: 10, cycles: 2, tone: "none", sfx: "bubble"}],
};
