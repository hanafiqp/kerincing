// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "dog-simple",
  label: "Dog simple",
  group: "Animals",
  story: "Tail wags, head bobs, woof woof",
  color: "#F2A65A",
  accent: "#B8682E",
  simple: "dog",
  line: `<path class="s n" d="M15.5 9.5 H32.5 C35.4 12 35.4 15 35.4 18.5 L35 30.5 C35 37.5 30.2 42 24 42 S13 37.5 13 30.5 L12.6 18.5 C12.6 15 12.6 12 15.5 9.5 Z"/><g data-part="head"><path d="M15.5 9.5 H32.5 M13 26 V30.5 C13 37.5 17.8 42 24 42 S35 37.5 35 30.5 V26"/><path d="M15.5 9.5 C9.5 6 4 9.5 4.5 17 C4.8 23 6.5 27.5 9 28 C11.8 28.4 12.6 23.5 12.6 18.5"/><path d="M32.5 9.5 C38.5 6 44 9.5 43.5 17 C43.2 23 41.5 27.5 39 28 C36.2 28.4 35.4 23.5 35.4 18.5"/><circle class="pt" cx="19.5" cy="22" r="2.4"/><circle class="pt" cx="28.5" cy="22" r="2.4"/><circle class="pt" cx="24" cy="31.5" r="3.2"/></g>`,
  glyph: `<g data-part="head"><path class="b" d="M15.5 9.5 H32.5 C35.4 12 35.4 15 35.4 18.5 L35 30.5 C35 37.5 30.2 42 24 42 S13 37.5 13 30.5 L12.6 18.5 C12.6 15 12.6 12 15.5 9.5 Z"/><path class="i" d="M15.5 9.5 H32.5"/><path class="i" d="M13 26 V30.5 C13 37.5 17.8 42 24 42 S35 37.5 35 30.5 V26"/><path class="i" d="M15.5 9.5 C9.5 6 4 9.5 4.5 17 C4.8 23 6.5 27.5 9 28 C11.8 28.4 12.6 23.5 12.6 18.5"/><path class="i" d="M32.5 9.5 C38.5 6 44 9.5 43.5 17 C43.2 23 41.5 27.5 39 28 C36.2 28.4 35.4 23.5 35.4 18.5"/><circle class="ko pt" cx="19.5" cy="22" r="2.4"/><circle class="ko pt" cx="28.5" cy="22" r="2.4"/><circle class="ko pt" cx="24" cy="31.5" r="3.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="head"><path d="M15.5 9.5 H32.5 C35.4 12 35.4 15 35.4 18.5 L35 30.5 C35 37.5 30.2 42 24 42 S13 37.5 13 30.5 L12.6 18.5 C12.6 15 12.6 12 15.5 9.5 Z" fill="#F2A65A" stroke="#F2A65A"/><path d="M15.5 9.5 H32.5" fill="none" stroke="#F2A65A"/><path d="M13 26 V30.5 C13 37.5 17.8 42 24 42 S35 37.5 35 30.5 V26" fill="none" stroke="#F2A65A"/><path d="M15.5 9.5 C9.5 6 4 9.5 4.5 17 C4.8 23 6.5 27.5 9 28 C11.8 28.4 12.6 23.5 12.6 18.5" fill="none" stroke="#F2A65A"/><path d="M32.5 9.5 C38.5 6 44 9.5 43.5 17 C43.2 23 41.5 27.5 39 28 C36.2 28.4 35.4 23.5 35.4 18.5" fill="none" stroke="#F2A65A"/><circle cx="19.5" cy="22" r="2.4" fill="#fff"/><circle cx="28.5" cy="22" r="2.4" fill="#fff"/><circle cx="24" cy="31.5" r="3.2" fill="#fff"/></g></g></svg>`,
  parts: {head: null},
  motion: [{verb: "ring", sfx: "woof", part: "head", pivot: [28, 24], style: "swing", amp: 6, cycles: 1}],
};
