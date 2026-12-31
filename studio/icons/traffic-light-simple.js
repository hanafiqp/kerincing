// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "traffic-light-simple",
  label: "Traffic light simple",
  group: "Transport",
  story: "Pops",
  color: "#3BA7F0",
  body: "metal",
  size: 1.6,
  simple: "traffic-light",
  line: `<path class="s" d="M20 4 H28 A6 6 0 0 1 34 10 V38 A6 6 0 0 1 28 44 H20 A6 6 0 0 1 14 38 V10 A6 6 0 0 1 20 4 Z"/><path class="s" d="M14 27.5 H7 L14 35 Z"/><path class="s" d="M14 12.5 H7 L14 20 Z"/><path class="s" d="M34 27.5 H41 L34 35 Z"/><path class="s" d="M34 12.5 H41 L34 20 Z"/><g data-part="red"><circle class="pt" cx="24" cy="13" r="3"/></g><g data-part="amber"><circle class="pt" cx="24" cy="24" r="3"/></g><g data-part="green"><circle class="pt" cx="24" cy="35" r="3"/></g>`,
  glyph: `<path class="b" d="M20 4 H28 A6 6 0 0 1 34 10 V38 A6 6 0 0 1 28 44 H20 A6 6 0 0 1 14 38 V10 A6 6 0 0 1 20 4 Z"/><path class="gap b" d="M14 27.5 H7 L14 35 Z"/><path class="b" d="M14 27.5 H7 L14 35 Z"/><path class="gap b" d="M14 12.5 H7 L14 20 Z"/><path class="b" d="M14 12.5 H7 L14 20 Z"/><path class="gap b" d="M34 27.5 H41 L34 35 Z"/><path class="b" d="M34 27.5 H41 L34 35 Z"/><path class="gap b" d="M34 12.5 H41 L34 20 Z"/><path class="b" d="M34 12.5 H41 L34 20 Z"/><g data-part="red"><circle class="ko pt" cx="24" cy="13" r="3"/></g><g data-part="amber"><circle class="ko pt" cx="24" cy="24" r="3"/></g><g data-part="green"><circle class="ko pt" cx="24" cy="35" r="3"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 4 H28 A6 6 0 0 1 34 10 V38 A6 6 0 0 1 28 44 H20 A6 6 0 0 1 14 38 V10 A6 6 0 0 1 20 4 Z" fill="#3BA7F0" stroke="#3BA7F0"/><path d="M14 27.5 H7 L14 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M14 27.5 H7 L14 35 Z" fill="#3BA7F0" stroke="#3BA7F0"/><path d="M14 12.5 H7 L14 20 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M14 12.5 H7 L14 20 Z" fill="#3BA7F0" stroke="#3BA7F0"/><path d="M34 27.5 H41 L34 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M34 27.5 H41 L34 35 Z" fill="#3BA7F0" stroke="#3BA7F0"/><path d="M34 12.5 H41 L34 20 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M34 12.5 H41 L34 20 Z" fill="#3BA7F0" stroke="#3BA7F0"/><g data-part="red"><circle cx="24" cy="13" r="3" fill="#fff"/></g><g data-part="amber"><circle cx="24" cy="24" r="3" fill="#fff"/></g><g data-part="green"><circle cx="24" cy="35" r="3" fill="#fff"/></g></g></svg>`,
  parts: {red: null, amber: null, green: null},
  motion: [{verb: "pop", part: "red", scale: 1.5, tone: "none", sfx: "beep", delay: 0}, {verb: "pop", part: "amber", scale: 1.5, tone: "none", sfx: "none", delay: 380}, {verb: "pop", part: "green", scale: 1.5, tone: "none", sfx: "none", delay: 760}],
};
