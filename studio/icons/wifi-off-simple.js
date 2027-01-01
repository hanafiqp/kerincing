// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "wifi-off-simple",
  label: "Wi-Fi off simple",
  group: "AI & hardware",
  story: "Signal shudders, slash strikes it out",
  color: "#1E9BF0",
  body: "ui",
  size: 0.8,
  simple: "wifi-off",
  line: `<g data-part="signal"><path class="liq" d="M5 19 L6.63 17.55 L8.32 16.25 M19.23 11.57 L20.74 11.33 L22.26 11.18 L23.78 11.13 L25.52 11.17 L27.26 11.33 L28.77 11.57 L30.28 11.89 L31.77 12.31 L33.45 12.89 L34.9 13.49 L36.33 14.19 L37.73 14.97 L39.1 15.85 L40.44 16.81 L41.74 17.86 L43 19 M10.5 29.5 L11.83 28.09 L13.42 26.72 L15.09 25.55 L16.83 24.61 M33.85 26.17 L34.95 27 L35.83 27.77 L36.68 28.6 L37.5 29.5"/><circle class="pt" cx="24" cy="38" r="2.8"/><g data-part="slash"><path class="liq" d="M7 7 L41 41"/></g></g>`,
  glyph: `<g data-part="signal"><path class="i o" d="M5 19 C16 8.5 32 8.5 43 19"/><path class="i o" d="M10.5 29.5 C18 20.8 30 20.8 37.5 29.5"/><circle class="pt" cx="24" cy="38" r="2.8"/><path class="gap i" d="M7 7 L41 41"/><g data-part="slash"><path class="i o" d="M7 7 L41 41"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="signal"><path d="M5 19 C16 8.5 32 8.5 43 19" fill="none" stroke="#1E9BF0" stroke-width="4.8"/><path d="M10.5 29.5 C18 20.8 30 20.8 37.5 29.5" fill="none" stroke="#1E9BF0" stroke-width="4.8"/><circle cx="24" cy="38" r="2.8" fill="#1E9BF0"/><path d="M7 7 L41 41" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="slash"><path d="M7 7 L41 41" fill="none" stroke="#1E9BF0" stroke-width="4.8"/></g></g></g></svg>`,
  parts: {signal: null, slash: "signal"},
  motion: [{verb: "ring", sfx: "none", part: "signal", pivot: [24, 37.5], style: "swing", amp: 7, cycles: 2, tone: "none"}, {verb: "pop", part: "slash", scale: 1.18, delay: 60, tone: "none", sfx: "deny"}],
};
