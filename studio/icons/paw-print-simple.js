// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "paw-print-simple",
  label: "Pet friendly simple",
  group: "Concierge",
  story: "Toes press in one by one, then woof",
  color: "#F59E42",
  simple: "paw-print",
  line: `<g data-part="pad"><path class="s" d="M24 22 C18 22 11.5 30 11.5 36 C11.5 40 14 42.5 17.5 42.5 C20 42.5 21.5 41.3 24 41.3 S28 42.5 30.5 42.5 C34 42.5 36.5 40 36.5 36 C36.5 30 30 22 24 22 Z"/></g><g data-part="toe1"><circle class="pt" cx="8" cy="22" r="4"/></g><g data-part="toe2"><circle class="pt" cx="17" cy="10" r="4.4"/></g><g data-part="toe3"><circle class="pt" cx="31" cy="10" r="4.4"/></g><g data-part="toe4"><circle class="pt" cx="40" cy="22" r="4"/></g>`,
  glyph: `<g data-part="pad"><path class="b" d="M24 22 C18 22 11.5 30 11.5 36 C11.5 40 14 42.5 17.5 42.5 C20 42.5 21.5 41.3 24 41.3 S28 42.5 30.5 42.5 C34 42.5 36.5 40 36.5 36 C36.5 30 30 22 24 22 Z"/></g><g data-part="toe1"><circle class="pt" cx="8" cy="22" r="4"/></g><g data-part="toe2"><circle class="pt" cx="17" cy="10" r="4.4"/></g><g data-part="toe3"><circle class="pt" cx="31" cy="10" r="4.4"/></g><g data-part="toe4"><circle class="pt" cx="40" cy="22" r="4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="pad"><path d="M24 22 C18 22 11.5 30 11.5 36 C11.5 40 14 42.5 17.5 42.5 C20 42.5 21.5 41.3 24 41.3 S28 42.5 30.5 42.5 C34 42.5 36.5 40 36.5 36 C36.5 30 30 22 24 22 Z" fill="#F59E42" stroke="#F59E42"/></g><g data-part="toe1"><circle cx="8" cy="22" r="4" fill="#F59E42"/></g><g data-part="toe2"><circle cx="17" cy="10" r="4.4" fill="#F59E42"/></g><g data-part="toe3"><circle cx="31" cy="10" r="4.4" fill="#F59E42"/></g><g data-part="toe4"><circle cx="40" cy="22" r="4" fill="#F59E42"/></g></g></svg>`,
  parts: {pad: null, toe1: null, toe2: null, toe3: null, toe4: null},
  motion: [{verb: "pop", part: "toe1", scale: 1.22, tone: "none"}, {verb: "pop", part: "toe2", scale: 1.22, tone: "none", delay: 90}, {verb: "pop", part: "toe3", scale: 1.22, tone: "none", delay: 180}, {verb: "pop", part: "toe4", scale: 1.22, tone: "none", delay: 270}, {verb: "pop", sfx: "woof", part: "pad", scale: 1.12, delay: 380}],
};
