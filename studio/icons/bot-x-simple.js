// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bot-x-simple",
  label: "Bot x simple",
  group: "Basic tools",
  story: "Head tilts, x shakes no",
  color: "#2FA8F0",
  accent: "#FF5263",
  body: "metal",
  size: 0.8,
  simple: "bot-x",
  line: `<g data-part="bot"><path class="s n" d="M27.17 37.24 L10.39 37.22 L9.44 37.04 L8.53 36.69 L7.7 36.17 L6.98 35.52 L6.39 34.74 L5.96 33.87 L5.69 32.93 L5.6 31.96 L5.62 18.27 L5.96 16.85 L6.67 15.58 L7.7 14.55 L8.53 14.03 L9.44 13.68 L10.88 13.48 L31.61 13.5 L32.56 13.68 L33.47 14.03 L34.3 14.55 L35.02 15.2 L35.61 15.98 L36.04 16.85 L36.38 18.27 L36.4 27.07 L35.76 26.8 L35.01 26.19 L34.21 25.74 L32.49 25.21 L31.61 25.14 L29.87 25.37 L29.05 25.66 L28.24 26.02 L27.51 26.5 L26.88 27.11 L25.9 28.56 L25.56 29.37 L25.29 30.19 L25.17 31.07 L25.2 31.96 L25.3 32.84 L25.88 34.52 L26.35 35.29 L27.65 36.64 Z"/><path d="M27.12 37.24 L10.39 37.22 L9.44 37.04 L8.53 36.69 L7.7 36.17 L6.98 35.52 L6.39 34.74 L5.96 33.87 L5.69 32.93 L5.6 31.96 L5.62 18.27 L5.74 17.55 L6.05 16.63 L6.52 15.78 L6.98 15.2 L7.7 14.55 L8.53 14.03 L9.2 13.75 L9.67 13.62 L10.64 13.49 L31.12 13.48 L32.09 13.57 L33.03 13.84 L33.69 14.15 L34.1 14.4 L34.49 14.7 L35.02 15.2 L35.33 15.58 L35.73 16.19 L36.04 16.85 L36.26 17.55 L36.38 18.27 L36.4 18.76 L36.4 27.23"/><path d="M21 13.48 V7.76"/><circle class="pt" cx="21" cy="6" r="2.8"/><path d="M15.28 21.4 L15.28 23.6 M26.72 21.4 L26.72 23.6 M16.6 30.2 L25.16 30.2"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="bot"><path class="b" d="M10.88 13.48 H31.12 A5.28 5.28 0 0 1 36.4 18.76 V31.96 A5.28 5.28 0 0 1 31.12 37.24 H10.88 A5.28 5.28 0 0 1 5.6 31.96 V18.76 A5.28 5.28 0 0 1 10.88 13.48 Z"/><path class="i" d="M21 13.48 V7.76"/><circle class="pt" cx="21" cy="6" r="2.8"/><path class="ko i" d="M15.28 21.4 V23.6"/><path class="ko i" d="M26.72 21.4 V23.6"/><path class="ko i" d="M16.6 30.2 H25.4"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bot"><path d="M10.88 13.48 H31.12 A5.28 5.28 0 0 1 36.4 18.76 V31.96 A5.28 5.28 0 0 1 31.12 37.24 H10.88 A5.28 5.28 0 0 1 5.6 31.96 V18.76 A5.28 5.28 0 0 1 10.88 13.48 Z" fill="#2FA8F0" stroke="#2FA8F0"/><path d="M21 13.48 V7.76" fill="none" stroke="#2FA8F0"/><circle cx="21" cy="6" r="2.8" fill="#2FA8F0"/><path d="M15.28 21.4 V23.6" fill="none" stroke="#fff"/><path d="M26.72 21.4 V23.6" fill="none" stroke="#fff"/><path d="M16.6 30.2 H25.4" fill="none" stroke="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {bot: null, mark: null},
  motion: [{verb: "ring", part: "bot", pivot: [21, 37.2], amp: 6, cycles: 1, tone: "none", sfx: "touch"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
