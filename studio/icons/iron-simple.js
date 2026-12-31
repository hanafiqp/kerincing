// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "iron-simple",
  label: "Iron simple",
  group: "Housekeeping",
  story: "Iron glides, lamp on, steam puffs",
  color: "#3BA4F5",
  simple: "iron",
  line: `<g data-part="iron"><path class="s" d="M5 38.5 C5.5 28 13 22 23 22 H38 L43 38.5 Z"/><path d="M38 22 L36 13.4 A4.5 4.5 0 0 0 31.6 10 H17"/><g data-part="lamp"><circle class="pt" cx="27.5" cy="30.2" r="2.4"/></g></g>`,
  glyph: `<g data-part="iron"><path class="b" d="M5 38.5 C5.5 28 13 22 23 22 H38 L43 38.5 Z"/><path class="i" d="M38 22 L36 13.4 A4.5 4.5 0 0 0 31.6 10 H17"/><g data-part="lamp"><circle class="ko pt" cx="27.5" cy="30.2" r="2.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="iron"><path d="M5 38.5 C5.5 28 13 22 23 22 H38 L43 38.5 Z" fill="#3BA4F5" stroke="#3BA4F5"/><path d="M38 22 L36 13.4 A4.5 4.5 0 0 0 31.6 10 H17" fill="none" stroke="#3BA4F5"/><g data-part="lamp"><circle cx="27.5" cy="30.2" r="2.4" fill="#fff"/></g></g></g></svg>`,
  parts: {iron: null, lamp: "iron"},
  motion: [{verb: "slide", part: "iron", by: [-4, 0], hold: 380, material: "drawer"}, {verb: "light", sfx: "sizzle", glow: "lamp", hold: 450, tone: "none", delay: 200}],
};
