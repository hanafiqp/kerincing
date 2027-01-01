// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "layout-calendar-simple",
  label: "Layout calendar simple",
  group: "Page layouts",
  story: "Today lights up",
  color: "#FF8F4A",
  accent: "#FFB52E",
  body: "ui",
  size: 1,
  simple: "layout-calendar",
  line: `<g data-part="frame"><path class="s" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/><path d="M5 16.5 H43"/></g><g data-part="main"><circle class="pt" cx="34" cy="33.5" r="3.6"/></g><circle class="pt" cx="14" cy="25" r="2.4"/><circle class="pt" cx="24" cy="25" r="2.4"/><circle class="pt" cx="34" cy="25" r="2.4"/><circle class="pt" cx="14" cy="33.5" r="2.4"/><circle class="pt" cx="24" cy="33.5" r="2.4"/>`,
  glyph: `<g data-part="frame"><path class="b" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/><path class="ko i" d="M5 16.5 H43"/></g><g data-part="main"><circle class="ko pt" cx="34" cy="33.5" r="3.6"/></g><circle class="ko pt" cx="14" cy="25" r="2.4"/><circle class="ko pt" cx="24" cy="25" r="2.4"/><circle class="ko pt" cx="34" cy="25" r="2.4"/><circle class="ko pt" cx="14" cy="33.5" r="2.4"/><circle class="ko pt" cx="24" cy="33.5" r="2.4"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="frame"><path d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z" fill="#FF8F4A" stroke="#FF8F4A"/><path d="M5 16.5 H43" fill="none" stroke="#fff"/></g><g data-part="main"><circle cx="34" cy="33.5" r="3.6" fill="#fff"/></g><circle cx="14" cy="25" r="2.4" fill="#fff"/><circle cx="24" cy="25" r="2.4" fill="#fff"/><circle cx="34" cy="25" r="2.4" fill="#fff"/><circle cx="14" cy="33.5" r="2.4" fill="#fff"/><circle cx="24" cy="33.5" r="2.4" fill="#fff"/></g></svg>`,
  parts: {frame: null, main: null},
  motion: [{verb: "pop", part: "main", scale: 1.24, sfx: "ping"}],
};
