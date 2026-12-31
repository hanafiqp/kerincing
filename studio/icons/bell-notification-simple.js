// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bell-notification-simple",
  label: "Notification simple",
  group: "Interface",
  story: "Bell swings and dings, badge pops",
  color: "#FFB020",
  body: "metal",
  size: 0.8,
  simple: "bell-notification",
  line: `<g data-part="bell"><path class="s" d="M24 5.5 C16.5 5.5 11.5 11 11.5 18 L11.5 25 L7 33.5 L41 33.5 L36.5 25 L36.5 18 C36.5 11 31.5 5.5 24 5.5 Z"/><g data-part="clapper"><path class="s" d="M19 40 C20 41.8 21.8 42.8 24 42.8 C26.2 42.8 28 41.8 29 40"/></g></g>`,
  glyph: `<g data-part="bell"><path class="b" d="M24 5.5 C16.5 5.5 11.5 11 11.5 18 L11.5 25 L7 33.5 L41 33.5 L36.5 25 L36.5 18 C36.5 11 31.5 5.5 24 5.5 Z"/><g data-part="clapper"><path class="b" d="M19 40 C20 41.8 21.8 42.8 24 42.8 C26.2 42.8 28 41.8 29 40 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bell"><path d="M24 5.5 C16.5 5.5 11.5 11 11.5 18 L11.5 25 L7 33.5 L41 33.5 L36.5 25 L36.5 18 C36.5 11 31.5 5.5 24 5.5 Z" fill="#FFB020" stroke="#FFB020"/><g data-part="clapper"><path d="M19 40 C20 41.8 21.8 42.8 24 42.8 C26.2 42.8 28 41.8 29 40 Z" fill="#FFB020" stroke="#FFB020"/></g></g></g></svg>`,
  parts: {bell: null, clapper: "bell"},
  motion: [{verb: "ring", part: "bell", pivot: [24, 7], style: "swing", amp: 15, cycles: 3, tone: "bell", pitch: 1318, lag: {part: "clapper", pivot: [24, 33], amp: 18}}],
};
