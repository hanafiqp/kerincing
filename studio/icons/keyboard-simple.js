// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "keyboard-simple",
  label: "Keyboard simple",
  group: "Devices",
  story: "Keys tap out a quick rhythm",
  color: "#F472B6",
  simple: "keyboard",
  line: `<path class="s" d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z"/><g data-part="keyA"><circle class="pt" cx="13" cy="16.5" r="2.4"/></g><circle class="pt" cx="20.3" cy="16.5" r="2.4"/><g data-part="keyB"><circle class="pt" cx="27.7" cy="16.5" r="2.4"/></g><g data-part="keyC"><circle class="pt" cx="35" cy="16.5" r="2.4"/></g><circle class="pt" cx="16.6" cy="24" r="2.4"/><circle class="pt" cx="24" cy="24" r="2.4"/><circle class="pt" cx="31.4" cy="24" r="2.4"/><g data-part="space"><path d="M17 31.8 H31"/></g>`,
  glyph: `<path class="b" d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z"/><g data-part="keyA"><circle class="ko pt" cx="13" cy="16.5" r="2.4"/></g><g data-part="keyB"><circle class="ko pt" cx="27.7" cy="16.5" r="2.4"/></g><g data-part="keyC"><circle class="ko pt" cx="35" cy="16.5" r="2.4"/></g><g data-part="space"><path class="ko i" d="M17 31.8 H31"/></g><circle class="ko pt" cx="20.3" cy="16.5" r="2.4"/><circle class="ko pt" cx="16.6" cy="24" r="2.4"/><circle class="ko pt" cx="24" cy="24" r="2.4"/><circle class="ko pt" cx="31.4" cy="24" r="2.4"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z" fill="#F472B6" stroke="#F472B6"/><g data-part="keyA"><circle cx="13" cy="16.5" r="2.4" fill="#fff"/></g><g data-part="keyB"><circle cx="27.7" cy="16.5" r="2.4" fill="#fff"/></g><g data-part="keyC"><circle cx="35" cy="16.5" r="2.4" fill="#fff"/></g><g data-part="space"><path d="M17 31.8 H31" fill="none" stroke="#fff"/></g><circle cx="20.3" cy="16.5" r="2.4" fill="#fff"/><circle cx="16.6" cy="24" r="2.4" fill="#fff"/><circle cx="24" cy="24" r="2.4" fill="#fff"/><circle cx="31.4" cy="24" r="2.4" fill="#fff"/></g></svg>`,
  parts: {keyA: null, keyB: null, keyC: null, space: null},
  motion: [{verb: "press", sfx: "typing", part: "keyA", depth: 1.2}, {verb: "press", sfx: "none", part: "keyC", depth: 1.2, delay: 140}, {verb: "press", sfx: "none", part: "keyB", depth: 1.2, delay: 280}, {verb: "press", sfx: "none", part: "space", depth: 1.2, delay: 420}],
};
