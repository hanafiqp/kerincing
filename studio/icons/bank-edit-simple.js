// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bank-edit-simple",
  label: "Bank edit simple",
  group: "Building actions",
  story: "Doors open, pencil scribbles",
  color: "#16A394",
  accent: "#FF8F4A",
  body: "stone",
  size: 7,
  simple: "bank-edit",
  line: `<g data-part="base"><path class="s" d="M4.72 15.68 L21 5.56 L37.28 15.68 Z"/><path d="M9.12 21.4 L9.12 30.2 M17.04 21.4 L17.04 30.2 M24.96 21.4 L24.96 30.2 M32.88 21.4 L32.88 26.29 M5.16 36.8 L23.12 36.8"/></g><g data-part="mark"><path class="s ac" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M4.72 15.68 L21 5.56 L37.28 15.68 Z"/><path class="i" d="M9.12 21.4 V30.2"/><path class="i" d="M17.04 21.4 V30.2"/><path class="i" d="M24.96 21.4 V30.2"/><path class="i" d="M32.88 21.4 V30.2"/><path class="i" d="M5.16 36.8 H36.84"/></g><path class="gap b" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/><g data-part="mark"><path class="i" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M4.72 15.68 L21 5.56 L37.28 15.68 Z" fill="#16A394" stroke="#16A394"/><path d="M9.12 21.4 V30.2" fill="none" stroke="#16A394"/><path d="M17.04 21.4 V30.2" fill="none" stroke="#16A394"/><path d="M24.96 21.4 V30.2" fill="none" stroke="#16A394"/><path d="M32.88 21.4 V30.2" fill="none" stroke="#16A394"/><path d="M5.16 36.8 H36.84" fill="none" stroke="#16A394"/></g><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "stamp", part: "base"}, {verb: "ring", part: "mark", pivot: [42.5, 30.5], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150}],
};
