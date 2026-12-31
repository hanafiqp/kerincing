// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "wifi-router-simple",
  label: "Wi-Fi router simple",
  group: "Office & tech",
  story: "Pops",
  color: "#DB2777",
  simple: "wifi-router",
  line: `<path class="s" d="M9 28 H39 A4 4 0 0 1 43 32 V38 A4 4 0 0 1 39 42 H9 A4 4 0 0 1 5 38 V32 A4 4 0 0 1 9 28 Z"/><g data-part="sig1"><path d="M24 28 V21.5"/></g><circle class="pt" cx="14" cy="35" r="2.4"/><circle class="pt" cx="22" cy="35" r="2.4"/><g data-part="sig2"><path d="M18 15.2 A8.5 8.5 0 0 1 30 15.2"/></g><g data-part="sig3"><path d="M12.3 8.3 A16.5 16.5 0 0 1 35.7 8.3"/></g>`,
  glyph: `<path class="b" d="M9 28 H39 A4 4 0 0 1 43 32 V38 A4 4 0 0 1 39 42 H9 A4 4 0 0 1 5 38 V32 A4 4 0 0 1 9 28 Z"/><g data-part="sig1"><path class="i" d="M24 28 V21.5"/></g><g data-part="sig2"><path class="i" d="M18 15.2 A8.5 8.5 0 0 1 30 15.2"/></g><g data-part="sig3"><path class="i" d="M12.3 8.3 A16.5 16.5 0 0 1 35.7 8.3"/></g><circle class="ko pt" cx="14" cy="35" r="2.4"/><circle class="ko pt" cx="22" cy="35" r="2.4"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 28 H39 A4 4 0 0 1 43 32 V38 A4 4 0 0 1 39 42 H9 A4 4 0 0 1 5 38 V32 A4 4 0 0 1 9 28 Z" fill="#DB2777" stroke="#DB2777"/><g data-part="sig1"><path d="M24 28 V21.5" fill="none" stroke="#DB2777"/></g><g data-part="sig2"><path d="M18 15.2 A8.5 8.5 0 0 1 30 15.2" fill="none" stroke="#DB2777"/></g><g data-part="sig3"><path d="M12.3 8.3 A16.5 16.5 0 0 1 35.7 8.3" fill="none" stroke="#DB2777"/></g><circle cx="14" cy="35" r="2.4" fill="#fff"/><circle cx="22" cy="35" r="2.4" fill="#fff"/></g></svg>`,
  parts: {sig1: null, sig2: null, sig3: null},
  motion: [{verb: "pop", part: "sig2", scale: 1.16, origin: "50% 100%", delay: 0, tone: "none", sfx: "beep"}, {verb: "pop", part: "sig3", scale: 1.16, origin: "50% 100%", delay: 170, tone: "none", sfx: "none"}],
};
