// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "blender-simple",
  label: "Blender simple",
  group: "Food & drink",
  story: "Button pressed, blades whirr round",
  color: "#3B7BEA",
  simple: "blender",
  line: `<path class="s" d="M11.5 4.5 H36.5 L33 27.5 H15 Z"/><path class="s" d="M15 27.5 L11.5 43.5 H36.5 L33 27.5"/><g data-part="blades"><path d="M20.5 13.5 L27.5 19.5 M27.5 13.5 L20.5 19.5"/></g><g data-part="button"><circle class="pt" cx="24" cy="35.8" r="2.6"/></g>`,
  glyph: `<path class="b" d="M11.5 4.5 H36.5 L33 27.5 H15 Z"/><path class="gap b" d="M15 27.5 L11.5 43.5 H36.5 L33 27.5"/><path class="b" d="M15 27.5 L11.5 43.5 H36.5 L33 27.5"/><g data-part="blades"><path class="ko i" d="M20.5 13.5 L27.5 19.5"/><path class="ko i" d="M27.5 13.5 L20.5 19.5"/></g><g data-part="button"><circle class="ko pt" cx="24" cy="35.8" r="2.6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11.5 4.5 H36.5 L33 27.5 H15 Z" fill="#3B7BEA" stroke="#3B7BEA"/><path d="M15 27.5 L11.5 43.5 H36.5 L33 27.5" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M15 27.5 L11.5 43.5 H36.5 L33 27.5" fill="#3B7BEA" stroke="#3B7BEA"/><g data-part="blades"><path d="M20.5 13.5 L27.5 19.5" fill="none" stroke="#fff"/><path d="M27.5 13.5 L20.5 19.5" fill="none" stroke="#fff"/></g><g data-part="button"><circle cx="24" cy="35.8" r="2.6" fill="#fff"/></g></g></svg>`,
  parts: {blades: null, button: null},
  motion: [{verb: "press", part: "button", depth: 1}, {verb: "spin", part: "blades", pivot: [24, 27], turns: 3, duration: 1100, sound: "whirr", delay: 90}],
};
