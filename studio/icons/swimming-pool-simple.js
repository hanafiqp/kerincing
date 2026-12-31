// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "swimming-pool-simple",
  label: "Swimming pool simple",
  group: "Parks & fairs",
  story: "Someone jumps in",
  color: "#16B8C4",
  body: "water",
  size: 4,
  simple: "swimming-pool",
  line: `<g data-part="ladder"><path class="liq" d="M14 26 V10.5 A5.5 5.5 0 0 1 19.5 5 H21 M31 26 V10.5 A5.5 5.5 0 0 1 36.5 5 H38 M14 12 H31 M14 19.7 H31"/></g><g data-part="water"><path class="liq" d="M4.5 34 C8.01 31.2 10.74 31.2 14.25 34 C17.76 36.8 20.49 36.8 24 34 C27.51 31.2 30.24 31.2 33.75 34 C37.26 36.8 39.99 36.8 43.5 34"/><path class="liq" d="M4.5 42 C8.01 39.2 10.74 39.2 14.25 42 C17.76 44.8 20.49 44.8 24 42 C27.51 39.2 30.24 39.2 33.75 42 C37.26 44.8 39.99 44.8 43.5 42"/></g>`,
  glyph: `<g data-part="ladder"><path class="i o" d="M14 26 V10.5 A5.5 5.5 0 0 1 19.5 5 H21"/><path class="i o" d="M31 26 V10.5 A5.5 5.5 0 0 1 36.5 5 H38"/><path class="i o" d="M14 12 H31"/><path class="i o" d="M14 19.7 H31"/></g><g data-part="water"><path class="i o" d="M4.5 34 C8.01 31.2 10.74 31.2 14.25 34 C17.76 36.8 20.49 36.8 24 34 C27.51 31.2 30.24 31.2 33.75 34 C37.26 36.8 39.99 36.8 43.5 34"/><path class="i o" d="M4.5 42 C8.01 39.2 10.74 39.2 14.25 42 C17.76 44.8 20.49 44.8 24 42 C27.51 39.2 30.24 39.2 33.75 42 C37.26 44.8 39.99 44.8 43.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="ladder"><path d="M14 26 V10.5 A5.5 5.5 0 0 1 19.5 5 H21" fill="none" stroke="#16B8C4" stroke-width="4.8"/><path d="M31 26 V10.5 A5.5 5.5 0 0 1 36.5 5 H38" fill="none" stroke="#16B8C4" stroke-width="4.8"/><path d="M14 12 H31" fill="none" stroke="#16B8C4" stroke-width="4.8"/><path d="M14 19.7 H31" fill="none" stroke="#16B8C4" stroke-width="4.8"/></g><g data-part="water"><path d="M4.5 34 C8.01 31.2 10.74 31.2 14.25 34 C17.76 36.8 20.49 36.8 24 34 C27.51 31.2 30.24 31.2 33.75 34 C37.26 36.8 39.99 36.8 43.5 34" fill="none" stroke="#16B8C4" stroke-width="4.8"/><path d="M4.5 42 C8.01 39.2 10.74 39.2 14.25 42 C17.76 44.8 20.49 44.8 24 42 C27.51 39.2 30.24 39.2 33.75 42 C37.26 44.8 39.99 44.8 43.5 42" fill="none" stroke="#16B8C4" stroke-width="4.8"/></g></g></svg>`,
  parts: {ladder: null, water: null},
  motion: [{verb: "slide", part: "water", by: [3, 0], hold: 50, sfx: "water"}],
};
