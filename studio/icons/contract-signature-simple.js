// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "contract-signature-simple",
  label: "Signed contract simple",
  group: "Files & documents",
  story: "Seal pops on with a stamp thud",
  color: "#0CA678",
  accent: "#E5484D",
  simple: "contract-signature",
  line: `<path class="s" d="M12 4.5 H36 A5 5 0 0 1 41 9.5 V38.5 A5 5 0 0 1 36 43.5 H12 A5 5 0 0 1 7 38.5 V9.5 A5 5 0 0 1 12 4.5 Z"/><path d="M15 13.5 H33 M15 21.5 H33 M14 35.5 C16 29.5 19.5 28 19 31.5 C18.5 35 20 36.5 23.5 32"/><g data-part="seal"><circle class="pt" cx="32" cy="33" r="3.6"/></g>`,
  glyph: `<path class="b" d="M12 4.5 H36 A5 5 0 0 1 41 9.5 V38.5 A5 5 0 0 1 36 43.5 H12 A5 5 0 0 1 7 38.5 V9.5 A5 5 0 0 1 12 4.5 Z"/><g data-part="seal"><circle class="ko pt" cx="32" cy="33" r="3.6"/></g><path class="ko i" d="M15 13.5 H33"/><path class="ko i" d="M15 21.5 H33"/><path class="ko i" d="M14 35.5 C16 29.5 19.5 28 19 31.5 C18.5 35 20 36.5 23.5 32"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4.5 H36 A5 5 0 0 1 41 9.5 V38.5 A5 5 0 0 1 36 43.5 H12 A5 5 0 0 1 7 38.5 V9.5 A5 5 0 0 1 12 4.5 Z" fill="#0CA678" stroke="#0CA678"/><g data-part="seal"><circle cx="32" cy="33" r="3.6" fill="#fff"/></g><path d="M15 13.5 H33" fill="none" stroke="#fff"/><path d="M15 21.5 H33" fill="none" stroke="#fff"/><path d="M14 35.5 C16 29.5 19.5 28 19 31.5 C18.5 35 20 36.5 23.5 32" fill="none" stroke="#fff"/></g></svg>`,
  parts: {seal: null},
  motion: [{verb: "pop", part: "seal", scale: 1.3, tone: "beat"}],
};
