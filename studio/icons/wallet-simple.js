// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "wallet-simple",
  label: "Wallet simple",
  group: "Front desk",
  story: "Snap pops, flap flops open, card peeks",
  color: "#2FA36B",
  simple: "wallet",
  line: `<g data-part="body"><path class="s" d="M6 13.5v22A5.5 5.5 0 0 0 11.5 41h26a4.5 4.5 0 0 0 4.5-4.5v-17a4.5 4.5 0 0 0-4.5-4.5h-26"/></g><g data-part="flap"><path d="M36 15v-2.5A4.5 4.5 0 0 0 31.5 8h-20A5.5 5.5 0 0 0 6 13.5"/></g><g data-part="snap"><circle class="pt" cx="33" cy="28" r="2.8"/></g>`,
  glyph: `<g data-part="body"><path class="b" d="M6 13.5v22A5.5 5.5 0 0 0 11.5 41h26a4.5 4.5 0 0 0 4.5-4.5v-17a4.5 4.5 0 0 0-4.5-4.5h-26"/></g><g data-part="flap"><path class="i" d="M36 15v-2.5A4.5 4.5 0 0 0 31.5 8h-20A5.5 5.5 0 0 0 6 13.5"/></g><g data-part="snap"><circle class="ko pt" cx="33" cy="28" r="2.8"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="body"><path d="M6 13.5v22A5.5 5.5 0 0 0 11.5 41h26a4.5 4.5 0 0 0 4.5-4.5v-17a4.5 4.5 0 0 0-4.5-4.5h-26" fill="#2FA36B" stroke="#2FA36B"/></g><g data-part="flap"><path d="M36 15v-2.5A4.5 4.5 0 0 0 31.5 8h-20A5.5 5.5 0 0 0 6 13.5" fill="none" stroke="#2FA36B"/></g><g data-part="snap"><circle cx="33" cy="28" r="2.8" fill="#fff"/></g></g></svg>`,
  parts: {body: null, flap: null, snap: null},
  motion: [{verb: "open", part: "flap", hinge: [24, 15], mode: "fold", fold: 1.6, pop: "snap", hold: 260, material: "leather"}],
};
