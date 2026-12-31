// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bandage-simple",
  label: "Bandage simple",
  group: "Health",
  story: "Plaster end peels back, sticks down",
  color: "#F4A261",
  simple: "bandage",
  line: `<g data-part="tab"><path class="s" d="M8.09 27.89 L27.89 8.09 C31.01 4.96 36.08 4.96 39.2 8.09 L39.91 8.8 C43.04 11.92 43.04 16.99 39.91 20.11 L20.11 39.91 C16.99 43.04 11.92 43.04 8.8 39.91 L8.09 39.2 C4.96 36.08 4.96 31.01 8.09 27.89 Z"/><path d="M12.33 23.65 L24.35 35.67 M23.65 12.33 L35.67 24.35"/><circle class="pt" cx="21.6" cy="21.6" r="2"/><circle class="pt" cx="26.4" cy="26.4" r="2"/></g>`,
  glyph: `<g data-part="tab"><path class="b" d="M8.09 27.89 L27.89 8.09 C31.01 4.96 36.08 4.96 39.2 8.09 L39.91 8.8 C43.04 11.92 43.04 16.99 39.91 20.11 L20.11 39.91 C16.99 43.04 11.92 43.04 8.8 39.91 L8.09 39.2 C4.96 36.08 4.96 31.01 8.09 27.89 Z"/><path class="ko i" d="M12.33 23.65 L24.35 35.67"/><path class="ko i" d="M23.65 12.33 L35.67 24.35"/><circle class="ko pt" cx="21.6" cy="21.6" r="2"/><circle class="ko pt" cx="26.4" cy="26.4" r="2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="tab"><path d="M8.09 27.89 L27.89 8.09 C31.01 4.96 36.08 4.96 39.2 8.09 L39.91 8.8 C43.04 11.92 43.04 16.99 39.91 20.11 L20.11 39.91 C16.99 43.04 11.92 43.04 8.8 39.91 L8.09 39.2 C4.96 36.08 4.96 31.01 8.09 27.89 Z" fill="#F4A261" stroke="#F4A261"/><path d="M12.33 23.65 L24.35 35.67" fill="none" stroke="#fff"/><path d="M23.65 12.33 L35.67 24.35" fill="none" stroke="#fff"/><circle cx="21.6" cy="21.6" r="2" fill="#fff"/><circle cx="26.4" cy="26.4" r="2" fill="#fff"/></g></g></svg>`,
  parts: {tab: null},
  motion: [{verb: "open", part: "tab", hinge: [9, 39], angle: -9, hold: 480, material: "paper"}],
};
