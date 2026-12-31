// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "spray-bottle-simple",
  label: "Spray bottle simple",
  group: "Housekeeping",
  story: "Gets pressed, then lights up",
  color: "#40C057",
  simple: "spray-bottle",
  line: `<path class="s" d="M22.5 14 V20 L17 27 V39 A4 4 0 0 0 21 43 H35 A4 4 0 0 0 39 39 V27 L34 20 V14"/><path class="s" d="M14 5.5 H29 A5 5 0 0 1 34 10.5 V14 H14 Z"/><g data-part="trigger"><path d="M15 14 L12.5 21.5"/></g><g data-part="mist"><circle class="pt" cx="6" cy="5" r="2.4"/><circle class="pt" cx="6" cy="13" r="2.4"/></g>`,
  glyph: `<path class="b" d="M22.5 14 V20 L17 27 V39 A4 4 0 0 0 21 43 H35 A4 4 0 0 0 39 39 V27 L34 20 V14"/><path class="gap b" d="M14 5.5 H29 A5 5 0 0 1 34 10.5 V14 H14 Z"/><path class="b" d="M14 5.5 H29 A5 5 0 0 1 34 10.5 V14 H14 Z"/><g data-part="trigger"><path class="i" d="M15 14 L12.5 21.5"/></g><g data-part="mist"><circle class="pt" cx="6" cy="5" r="2.4"/><circle class="pt" cx="6" cy="13" r="2.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 14 V20 L17 27 V39 A4 4 0 0 0 21 43 H35 A4 4 0 0 0 39 39 V27 L34 20 V14" fill="#40C057" stroke="#40C057"/><path d="M14 5.5 H29 A5 5 0 0 1 34 10.5 V14 H14 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M14 5.5 H29 A5 5 0 0 1 34 10.5 V14 H14 Z" fill="#40C057" stroke="#40C057"/><g data-part="trigger"><path d="M15 14 L12.5 21.5" fill="none" stroke="#40C057"/></g><g data-part="mist"><circle cx="6" cy="5" r="2.4" fill="#40C057"/><circle cx="6" cy="13" r="2.4" fill="#40C057"/></g></g></svg>`,
  parts: {trigger: null, mist: null},
  motion: [{verb: "press", part: "trigger", hinge: [15, 14], angle: -16, hold: 160}, {verb: "light", glow: "mist", hold: 350, tone: "none", sfx: "steam", delay: 70}],
};
