// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bot-plus-simple",
  label: "Bot plus simple",
  group: "Basic tools",
  story: "Head tilts, plus spins in",
  color: "#2FA8F0",
  accent: "#FFC83D",
  body: "metal",
  size: 0.8,
  simple: "bot-plus",
  line: `<g data-part="bot"><path class="s n" d="M22.73 37.24 L10.39 37.22 L8.97 36.88 L8.1 36.45 L7.32 35.86 L6.67 35.14 L5.96 33.87 L5.69 32.93 L5.6 31.96 L5.6 18.76 L5.69 17.79 L6.15 16.41 L6.98 15.2 L8.1 14.27 L9.44 13.68 L10.88 13.48 L31.61 13.5 L32.56 13.68 L33.47 14.03 L34.3 14.55 L35.02 15.2 L35.85 16.41 L36.31 17.79 L36.4 18.76 L36.4 22.67 L35.54 23.23 L33.88 23.66 L32.41 24.58 L31.8 25.24 L30.79 26.63 L30.23 28.33 L30.11 29.2 L30.15 30.12 L28.43 30.26 L27.55 30.46 L25.95 31.22 L25.26 31.76 L24.16 33.09 L23.77 33.85 L23.43 34.65 L23.24 35.49 L23.2 36.35 Z"/><path d="M23.12 37.24 L10.88 37.24 L10.15 37.19 L9.67 37.1 L8.97 36.88 L8.1 36.45 L7.32 35.86 L6.67 35.14 L6.27 34.53 L5.96 33.87 L5.74 33.17 L5.61 32.2 L5.6 18.76 L5.69 17.79 L5.96 16.85 L6.39 15.98 L6.98 15.2 L7.7 14.55 L8.53 14.03 L9.2 13.75 L9.67 13.62 L10.64 13.49 L31.12 13.48 L31.85 13.53 L32.56 13.68 L33.25 13.93 L33.69 14.15 L34.1 14.4 L34.68 14.86 L35.02 15.2 L35.48 15.78 L35.73 16.19 L36.04 16.85 L36.26 17.55 L36.39 18.52 L36.4 22.99"/><path d="M21 13.48 V7.76"/><circle class="pt" cx="21" cy="6" r="2.8"/><path d="M15.28 21.4 V23.6 M26.72 21.4 V23.6 M16.6 30.2 H25.4"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="bot"><path class="b" d="M10.88 13.48 H31.12 A5.28 5.28 0 0 1 36.4 18.76 V31.96 A5.28 5.28 0 0 1 31.12 37.24 H10.88 A5.28 5.28 0 0 1 5.6 31.96 V18.76 A5.28 5.28 0 0 1 10.88 13.48 Z"/><path class="i" d="M21 13.48 V7.76"/><circle class="pt" cx="21" cy="6" r="2.8"/><path class="ko i" d="M15.28 21.4 V23.6"/><path class="ko i" d="M26.72 21.4 V23.6"/><path class="ko i" d="M16.6 30.2 H25.4"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bot"><path d="M10.88 13.48 H31.12 A5.28 5.28 0 0 1 36.4 18.76 V31.96 A5.28 5.28 0 0 1 31.12 37.24 H10.88 A5.28 5.28 0 0 1 5.6 31.96 V18.76 A5.28 5.28 0 0 1 10.88 13.48 Z" fill="#2FA8F0" stroke="#2FA8F0"/><path d="M21 13.48 V7.76" fill="none" stroke="#2FA8F0"/><circle cx="21" cy="6" r="2.8" fill="#2FA8F0"/><path d="M15.28 21.4 V23.6" fill="none" stroke="#fff"/><path d="M26.72 21.4 V23.6" fill="none" stroke="#fff"/><path d="M16.6 30.2 H25.4" fill="none" stroke="#fff"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#FFC83D"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {bot: null, mark: null},
  motion: [{verb: "ring", part: "bot", pivot: [21, 37.2], amp: 6, cycles: 1, tone: "none", sfx: "touch"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
