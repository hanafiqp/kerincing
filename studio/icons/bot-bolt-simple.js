// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bot-bolt-simple",
  label: "Bot bolt simple",
  group: "Calls & robots",
  story: "Head tilts, bolt zaps",
  color: "#2FA8F0",
  accent: "#FFC83D",
  body: "metal",
  size: 0.8,
  simple: "bot-bolt",
  line: `<g data-part="bot"><path class="s n" d="M25.2 37.24 L10.39 37.22 L8.97 36.88 L8.1 36.45 L7.32 35.86 L6.67 35.14 L6.15 34.31 L5.8 33.4 L5.62 32.45 L5.6 18.76 L5.69 17.79 L6.15 16.41 L6.67 15.58 L7.32 14.86 L8.53 14.03 L9.44 13.68 L10.39 13.5 L31.61 13.5 L32.56 13.68 L33.47 14.03 L34.68 14.86 L35.61 15.98 L36.2 17.32 L36.4 18.76 L36.4 21.69 L33.92 23.96 L29.78 28.93 L28.58 30.5 L28.12 30.97 L27.77 31.52 L27.28 32.01 L26.91 32.58 L26.39 33.11 L25.73 34.39 L25.33 35.78 L25.3 36.51 Z"/><path d="M25.12 37.24 L10.39 37.22 L9.44 37.04 L8.53 36.69 L8.1 36.45 L7.51 36.02 L6.82 35.33 L6.27 34.53 L5.96 33.87 L5.69 32.93 L5.6 31.96 L5.61 18.52 L5.69 17.79 L5.87 17.08 L6.15 16.41 L6.67 15.58 L7.15 15.03 L7.51 14.7 L8.31 14.15 L9.2 13.75 L9.67 13.62 L10.39 13.5 L31.12 13.48 L31.85 13.53 L32.33 13.62 L32.8 13.75 L33.47 14.03 L34.1 14.4 L34.49 14.7 L35.02 15.2 L35.33 15.58 L35.85 16.41 L36.2 17.32 L36.38 18.27 L36.4 22"/><path d="M21 13.48 V7.76"/><circle class="pt" cx="21" cy="6" r="2.8"/><path d="M15.28 21.4 V23.6 M26.72 21.4 V23.6 M16.6 30.2 H25.4"/></g><g data-part="mark"><path class="liq" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  glyph: `<g data-part="bot"><path class="b" d="M10.88 13.48 H31.12 A5.28 5.28 0 0 1 36.4 18.76 V31.96 A5.28 5.28 0 0 1 31.12 37.24 H10.88 A5.28 5.28 0 0 1 5.6 31.96 V18.76 A5.28 5.28 0 0 1 10.88 13.48 Z"/><path class="i" d="M21 13.48 V7.76"/><circle class="pt" cx="21" cy="6" r="2.8"/><path class="ko i" d="M15.28 21.4 V23.6"/><path class="ko i" d="M26.72 21.4 V23.6"/><path class="ko i" d="M16.6 30.2 H25.4"/></g><path class="gap i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/><g data-part="mark"><path class="i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bot"><path d="M10.88 13.48 H31.12 A5.28 5.28 0 0 1 36.4 18.76 V31.96 A5.28 5.28 0 0 1 31.12 37.24 H10.88 A5.28 5.28 0 0 1 5.6 31.96 V18.76 A5.28 5.28 0 0 1 10.88 13.48 Z" fill="#2FA8F0" stroke="#2FA8F0"/><path d="M21 13.48 V7.76" fill="none" stroke="#2FA8F0"/><circle cx="21" cy="6" r="2.8" fill="#2FA8F0"/><path d="M15.28 21.4 V23.6" fill="none" stroke="#fff"/><path d="M26.72 21.4 V23.6" fill="none" stroke="#fff"/><path d="M16.6 30.2 H25.4" fill="none" stroke="#fff"/></g><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {bot: null, mark: null},
  motion: [{verb: "ring", part: "bot", pivot: [21, 37.2], amp: 6, cycles: 1, tone: "none", sfx: "motor"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "zap", delay: 150}],
};
