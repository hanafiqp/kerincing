// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "map-route", label: "Map route", group: "Trips", story: "Draws the way", color: "#2FC274", accent: "#FF5263",
  body: "paper", size: 0.2,
  glass: { front: ["map"], back: [], top: ["pin"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="map">
    <path class="sh" d="M4 11 L17 5 L31 11 L42.4 6 A1.6 1.6 0 0 1 44.4 7.6 V36 L31 42.6 L17 36.6 L5.8 41.6 A1.6 1.6 0 0 1 3.6 40 V11.6 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M4 11 L17 5 L31 11 L42.4 6 A1.6 1.6 0 0 1 44.4 7.6 V36 L31 42.6 L17 36.6 L5.8 41.6 A1.6 1.6 0 0 1 3.6 40 V11.6 Z" fill="#2FC274"/>
    <path d="M11 31 L16 24 L23 27 L29 18" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="pin">
    <path class="sh" d="M34.6 8.2 A6.3 6.3 0 0 1 40.9 14.5 C40.9 19.12 37.54 21.64 34.6 25 C31.66 21.64 28.3 19.12 28.3 14.5 A6.3 6.3 0 0 1 34.6 8.2 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M34.6 8.2 A6.3 6.3 0 0 1 40.9 14.5 C40.9 19.12 37.54 21.64 34.6 25 C31.66 21.64 28.3 19.12 28.3 14.5 A6.3 6.3 0 0 1 34.6 8.2 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="map">
    <path class="gap" d="M4 11 L17 5 L31 11 L42.4 6 A1.6 1.6 0 0 1 44.4 7.6 V36 L31 42.6 L17 36.6 L5.8 41.6 A1.6 1.6 0 0 1 3.6 40 V11.6 Z"/>
    <path d="M4 11 L17 5 L31 11 L42.4 6 A1.6 1.6 0 0 1 44.4 7.6 V36 L31 42.6 L17 36.6 L5.8 41.6 A1.6 1.6 0 0 1 3.6 40 V11.6 Z"/>
    <path class="ko" d="M11.11 31.08 Q12.49 32.07 13.48 30.68 L16.17 26.92 Q16.64 26.27 17.37 26.58 L22.95 28.97 Q23.68 29.29 24.12 28.62 L29.58 20.43 Q30.53 19.02 29.11 18.08 L28.89 17.92 Q27.47 16.98 26.53 18.4 L22.76 24.05 Q22.32 24.71 21.58 24.4 L16.1 22.05 Q15.36 21.73 14.9 22.38 L10.49 28.55 Q9.51 29.93 10.89 30.92 Z"/>
    </g>
    <g data-part="pin">
    <path class="gap" d="M34.6 8.2 A6.3 6.3 0 0 1 40.9 14.5 C40.9 19.12 37.54 21.64 34.6 25 C31.66 21.64 28.3 19.12 28.3 14.5 A6.3 6.3 0 0 1 34.6 8.2 Z"/>
    <path d="M34.6 8.2 A6.3 6.3 0 0 1 40.9 14.5 C40.9 19.12 37.54 21.64 34.6 25 C31.66 21.64 28.3 19.12 28.3 14.5 A6.3 6.3 0 0 1 34.6 8.2 Z"/>
    </g>`,
  line: `
    <g data-part="map">
    <path class="s" d="M4 11 L17 5 L31 11 L42.4 6 A1.6 1.6 0 0 1 44.4 7.6 V36 L31 42.6 L17 36.6 L5.8 41.6 A1.6 1.6 0 0 1 3.6 40 V11.6 Z"/>
    <path d="M11 31 L16 24 L23 27 L29 18"/>
    </g>
    <g data-part="pin">
    <path class="s ac" d="M34.6 8.2 A6.3 6.3 0 0 1 40.9 14.5 C40.9 19.12 37.54 21.64 34.6 25 C31.66 21.64 28.3 19.12 28.3 14.5 A6.3 6.3 0 0 1 34.6 8.2 Z"/>
    </g>`,
  pen: { 0: [47, 7.4] },
  parts: { map: null, pin: null },
  motion: [
    { verb: "slide", part: "pin", by: [0, -4], hold: 50, sfx: "drop" },
    { verb: "press", part: "map", depth: 1.4, sfx: "none", delay: 180 },
  ],
};
