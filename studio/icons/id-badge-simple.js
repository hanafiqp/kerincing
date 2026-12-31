// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "id-badge-simple",
  label: "ID badge simple",
  group: "Front desk",
  story: "Swings on its lanyard clip",
  color: "#3270E0",
  simple: "id-badge",
  line: `<g data-part="badge"><path class="s" d="M13 11.5 H35 A5 5 0 0 1 40 16.5 V38.5 A5 5 0 0 1 35 43.5 H13 A5 5 0 0 1 8 38.5 V16.5 A5 5 0 0 1 13 11.5 Z"/><path class="s lt" d="M28.4 22.5 A4.4 4.4 0 0 1 24 26.9 A4.4 4.4 0 0 1 19.6 22.5 A4.4 4.4 0 0 1 24 18.1 A4.4 4.4 0 0 1 28.4 22.5 Z"/><path d="M19 11.5 V7.5 A3 3 0 0 1 22 4.5 H26 A3 3 0 0 1 29 7.5 V11.5"/><path d="M15.5 36.5 C16.3 33.2 19.5 31.8 24 31.8 S31.7 33.2 32.5 36.5"/></g>`,
  glyph: `<g data-part="badge"><path class="b" d="M13 11.5 H35 A5 5 0 0 1 40 16.5 V38.5 A5 5 0 0 1 35 43.5 H13 A5 5 0 0 1 8 38.5 V16.5 A5 5 0 0 1 13 11.5 Z"/><path class="i" d="M19 11.5 V7.5 A3 3 0 0 1 22 4.5 H26 A3 3 0 0 1 29 7.5 V11.5"/><path class="ko i" d="M28.4 22.5 A4.4 4.4 0 0 1 24 26.9 A4.4 4.4 0 0 1 19.6 22.5 A4.4 4.4 0 0 1 24 18.1 A4.4 4.4 0 0 1 28.4 22.5 Z"/><path class="ko i" d="M15.5 36.5 C16.3 33.2 19.5 31.8 24 31.8 S31.7 33.2 32.5 36.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="badge"><path d="M13 11.5 H35 A5 5 0 0 1 40 16.5 V38.5 A5 5 0 0 1 35 43.5 H13 A5 5 0 0 1 8 38.5 V16.5 A5 5 0 0 1 13 11.5 Z" fill="#3270E0" stroke="#3270E0"/><path d="M19 11.5 V7.5 A3 3 0 0 1 22 4.5 H26 A3 3 0 0 1 29 7.5 V11.5" fill="none" stroke="#3270E0"/><path d="M28.4 22.5 A4.4 4.4 0 0 1 24 26.9 A4.4 4.4 0 0 1 19.6 22.5 A4.4 4.4 0 0 1 24 18.1 A4.4 4.4 0 0 1 28.4 22.5 Z" fill="none" stroke="#fff"/><path d="M15.5 36.5 C16.3 33.2 19.5 31.8 24 31.8 S31.7 33.2 32.5 36.5" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {badge: null},
  motion: [{verb: "ring", part: "badge", pivot: [24, 4], amp: 10, cycles: 2, tone: "tick"}],
};
