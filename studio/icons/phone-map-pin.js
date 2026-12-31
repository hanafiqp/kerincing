// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "phone-map-pin", label: "Phone map pin", group: "Calls & robots", story: "Handset rattles, pin lands", color: "#22C55E", accent: "#FF5263",
  body: "plastic", size: 0.7,
  glass: { front: ["mark"], back: ["handset"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="handset">
    <path class="sh" d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z" fill="#1d9752" transform="translate(0 1.6)"/>
    <path d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z" fill="#22C55E"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 13 A8.7 8.7 0 1 0 44.3 13 A8.7 8.7 0 1 0 26.9 13 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M26.9 13 A8.7 8.7 0 1 0 44.3 13 A8.7 8.7 0 1 0 26.9 13 Z" fill="#FF5263"/>
    <path d="M35.6 17.8 C34 15.8 31.9 13.9 31.9 11.8 A3.7 3.7 0 0 1 39.3 11.8 C39.3 13.9 37.2 15.8 35.6 17.8 Z M34.25 11.8 A1.35 1.35 0 1 0 36.95 11.8 A1.35 1.35 0 1 0 34.25 11.8 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="handset">
    <path class="gap" d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z"/>
    <path d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 13 A8.7 8.7 0 1 0 44.3 13 A8.7 8.7 0 1 0 26.9 13 Z"/>
    <path d="M26.9 13 A8.7 8.7 0 1 0 44.3 13 A8.7 8.7 0 1 0 26.9 13 Z"/>
    <path class="ko" d="M35.6 17.8 C34 15.8 31.9 13.9 31.9 11.8 A3.7 3.7 0 0 1 39.3 11.8 C39.3 13.9 37.2 15.8 35.6 17.8 Z M34.25 11.8 A1.35 1.35 0 1 0 36.95 11.8 A1.35 1.35 0 1 0 34.25 11.8 Z"/>
    </g>`,
  line: `
    <g data-part="handset">
    <path class="s" d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="13" r="8.7"/>
    <path class="s lt" d="M35.6 17.8 C34 15.8 31.9 13.9 31.9 11.8 A3.7 3.7 0 0 1 39.3 11.8 C39.3 13.9 37.2 15.8 35.6 17.8 Z"/>
    <path class="s" d="M34.25 11.8 A1.35 1.35 0 1 0 36.95 11.8 A1.35 1.35 0 1 0 34.25 11.8 Z"/>
    </g>`,
  pen: { 0: [50, 7.4] },
  parts: { handset: null, mark: null },
  motion: [
    { verb: "ring", part: "handset", pivot: [20, 28], style: "rattle", amp: 7, cycles: 3, tone: "none", sfx: "phone-ring" },
    { part: "mark", verb: "slide", by: [0, -2.8], hold: 70, sfx: "drop", delay: 150 },
  ],
};
