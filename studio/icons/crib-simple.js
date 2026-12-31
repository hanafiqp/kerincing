// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "crib-simple",
  label: "Crib simple",
  group: "Hotel room",
  story: "Mobile sways, lullaby plays",
  color: "#FF7EB6",
  simple: "crib",
  line: `<path class="liq" d="M6 14 V43.5 M42 14 V43.5 M6 20 H42 M6 37 H42 M15 20 V37 M24 20 V37 M33 20 V37"/><g data-part="mobile"><path class="liq" d="M24 4.5 V8"/><circle class="pt" cx="24" cy="11" r="2.8"/></g>`,
  glyph: `<path class="i o" d="M6 14 V43.5"/><path class="i o" d="M42 14 V43.5"/><path class="i o" d="M6 20 H42"/><path class="i o" d="M6 37 H42"/><path class="i o" d="M15 20 V37"/><path class="i o" d="M24 20 V37"/><path class="i o" d="M33 20 V37"/><g data-part="mobile"><path class="i o" d="M24 4.5 V8"/><circle class="pt" cx="24" cy="11" r="2.8"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 14 V43.5" fill="none" stroke="#FF7EB6" stroke-width="4.8"/><path d="M42 14 V43.5" fill="none" stroke="#FF7EB6" stroke-width="4.8"/><path d="M6 20 H42" fill="none" stroke="#FF7EB6" stroke-width="4.8"/><path d="M6 37 H42" fill="none" stroke="#FF7EB6" stroke-width="4.8"/><path d="M15 20 V37" fill="none" stroke="#FF7EB6" stroke-width="4.8"/><path d="M24 20 V37" fill="none" stroke="#FF7EB6" stroke-width="4.8"/><path d="M33 20 V37" fill="none" stroke="#FF7EB6" stroke-width="4.8"/><g data-part="mobile"><path d="M24 4.5 V8" fill="none" stroke="#FF7EB6" stroke-width="4.8"/><circle cx="24" cy="11" r="2.8" fill="#FF7EB6"/></g></g></svg>`,
  parts: {mobile: null},
  motion: [{verb: "ring", part: "mobile", pivot: [25, 5.3], style: "swing", amp: 10, cycles: 3, tone: "none", sfx: "music"}],
};
