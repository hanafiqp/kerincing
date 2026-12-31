// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cat-simple",
  label: "Cat simple",
  group: "Animals",
  story: "Tail swishes, head tilts, meow",
  color: "#FF9F43",
  body: "creature",
  size: 0.8,
  simple: "cat",
  line: `<g data-part="head"><path class="s" d="M8.5 7 L17.5 12.5 C21 11.4 27 11.4 30.5 12.5 L39.5 7 V26 C39.5 35.5 33 41.5 24 41.5 S8.5 35.5 8.5 26 Z"/><circle class="pt" cx="17.5" cy="22" r="2.4"/><circle class="pt" cx="30.5" cy="22" r="2.4"/><circle class="pt" cx="24" cy="30" r="3"/><path d="M3.5 28.5 L14 30.5 M44.5 28.5 L34 30.5"/></g>`,
  glyph: `<g data-part="head"><path class="b" d="M8.5 7 L17.5 12.5 C21 11.4 27 11.4 30.5 12.5 L39.5 7 V26 C39.5 35.5 33 41.5 24 41.5 S8.5 35.5 8.5 26 Z"/><path class="i" d="M3.5 28.5 L9.23 29.59"/><path class="i" d="M44.5 28.5 L38.77 29.59"/><circle class="ko pt" cx="17.5" cy="22" r="2.4"/><circle class="ko pt" cx="30.5" cy="22" r="2.4"/><circle class="ko pt" cx="24" cy="30" r="3"/><path class="ko i" d="M9.23 29.59 L14 30.5"/><path class="ko i" d="M38.77 29.59 L34 30.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="head"><path d="M8.5 7 L17.5 12.5 C21 11.4 27 11.4 30.5 12.5 L39.5 7 V26 C39.5 35.5 33 41.5 24 41.5 S8.5 35.5 8.5 26 Z" fill="#FF9F43" stroke="#FF9F43"/><path d="M3.5 28.5 L9.23 29.59" fill="none" stroke="#FF9F43"/><path d="M44.5 28.5 L38.77 29.59" fill="none" stroke="#FF9F43"/><circle cx="17.5" cy="22" r="2.4" fill="#fff"/><circle cx="30.5" cy="22" r="2.4" fill="#fff"/><circle cx="24" cy="30" r="3" fill="#fff"/><path d="M9.23 29.59 L14 30.5" fill="none" stroke="#fff"/><path d="M38.77 29.59 L34 30.5" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {head: null},
  motion: [{verb: "ring", sfx: "meow", part: "head", pivot: [24, 25], style: "swing", amp: 8, cycles: 1, delay: 80}],
};
