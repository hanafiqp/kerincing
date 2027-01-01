// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bot-edit-simple",
  label: "Bot edit simple",
  group: "Calls & robots",
  story: "Head tilts, pencil scribbles",
  color: "#2FA8F0",
  accent: "#FF8F4A",
  body: "metal",
  size: 0.8,
  simple: "bot-edit",
  line: `<g data-part="bot"><path class="s n" d="M22.73 37.24 L10.39 37.22 L8.97 36.88 L8.1 36.45 L7.32 35.86 L6.67 35.14 L5.96 33.87 L5.62 32.45 L5.6 18.76 L5.69 17.79 L5.96 16.85 L6.39 15.98 L6.98 15.2 L7.7 14.55 L8.53 14.03 L9.44 13.68 L10.39 13.5 L31.12 13.48 L32.56 13.68 L33.47 14.03 L34.68 14.86 L35.33 15.58 L36.04 16.85 L36.31 17.79 L36.4 18.76 L36.4 23.16 L34.8 24.48 L32.95 26.42 L31.88 27.38 L30.07 29.27 L28.26 31 L26.37 33 L25.13 34.14 L23.93 35.54 L23.5 36.35 Z"/><path d="M23.12 37.24 L10.88 37.24 L10.15 37.19 L9.67 37.1 L8.97 36.88 L8.1 36.45 L7.32 35.86 L6.67 35.14 L6.27 34.53 L5.96 33.87 L5.74 33.17 L5.61 32.2 L5.6 18.76 L5.69 17.79 L5.96 16.85 L6.39 15.98 L6.98 15.2 L7.7 14.55 L8.53 14.03 L9.2 13.75 L9.67 13.62 L10.64 13.49 L31.12 13.48 L31.85 13.53 L32.56 13.68 L33.25 13.93 L33.69 14.15 L34.1 14.4 L34.68 14.86 L35.02 15.2 L35.48 15.78 L35.73 16.19 L36.04 16.85 L36.26 17.55 L36.39 18.52 L36.4 22.99"/><path d="M21 13.48 V7.76"/><circle class="pt" cx="21" cy="6" r="2.8"/><path d="M15.28 21.4 V23.6 M26.72 21.4 V23.6 M16.6 30.2 H25.4"/></g><g data-part="mark"><path class="s ac" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  glyph: `<g data-part="bot"><path class="b" d="M10.88 13.48 H31.12 A5.28 5.28 0 0 1 36.4 18.76 V31.96 A5.28 5.28 0 0 1 31.12 37.24 H10.88 A5.28 5.28 0 0 1 5.6 31.96 V18.76 A5.28 5.28 0 0 1 10.88 13.48 Z"/><path class="i" d="M21 13.48 V7.76"/><circle class="pt" cx="21" cy="6" r="2.8"/><path class="ko i" d="M15.28 21.4 V23.6"/><path class="ko i" d="M26.72 21.4 V23.6"/><path class="ko i" d="M16.6 30.2 H25.4"/></g><path class="gap b" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/><g data-part="mark"><path class="i" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bot"><path d="M10.88 13.48 H31.12 A5.28 5.28 0 0 1 36.4 18.76 V31.96 A5.28 5.28 0 0 1 31.12 37.24 H10.88 A5.28 5.28 0 0 1 5.6 31.96 V18.76 A5.28 5.28 0 0 1 10.88 13.48 Z" fill="#2FA8F0" stroke="#2FA8F0"/><path d="M21 13.48 V7.76" fill="none" stroke="#2FA8F0"/><circle cx="21" cy="6" r="2.8" fill="#2FA8F0"/><path d="M15.28 21.4 V23.6" fill="none" stroke="#fff"/><path d="M26.72 21.4 V23.6" fill="none" stroke="#fff"/><path d="M16.6 30.2 H25.4" fill="none" stroke="#fff"/></g><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {bot: null, mark: null},
  motion: [{verb: "ring", part: "bot", pivot: [21, 37.2], amp: 6, cycles: 1, tone: "none", sfx: "motor"}, {verb: "ring", part: "mark", pivot: [42.5, 30.5], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150}],
};
