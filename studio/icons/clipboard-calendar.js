// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "clipboard-calendar", label: "Clipboard calendar", group: "Reading actions", story: "Paper is clipped, page flips", color: "#1FA5A5", accent: "#FF5263",
  body: "wood", size: 0.4,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M12.5 7 H35.5 A3.5 3.5 0 0 1 39 10.5 V40.5 A3.5 3.5 0 0 1 35.5 44 H12.5 A3.5 3.5 0 0 1 9 40.5 V10.5 A3.5 3.5 0 0 1 12.5 7 Z" fill="#157878" transform="translate(0 2)"/>
    <path d="M12.5 7 H35.5 A3.5 3.5 0 0 1 39 10.5 V40.5 A3.5 3.5 0 0 1 35.5 44 H12.5 A3.5 3.5 0 0 1 9 40.5 V10.5 A3.5 3.5 0 0 1 12.5 7 Z" fill="#1FA5A5"/>
    <g data-part="sheet">
    <rect x="13" y="10" width="22" height="30" rx="1.5" fill="#FFFEFA"/>
    <rect class="dt" x="16" y="17" width="3.6" height="3.6" rx="1" fill="#CDEDED"/>
    <rect class="dt" x="22" y="17.7" width="10" height="2.2" rx="1.1" fill="#CDEDED"/>
    <rect class="dt" x="16" y="24" width="3.6" height="3.6" rx="1" fill="#CDEDED"/>
    <rect class="dt" x="22" y="24.7" width="8" height="2.2" rx="1.1" fill="#CDEDED"/>
    <rect class="dt" x="16" y="31" width="3.6" height="3.6" rx="1" fill="#CDEDED"/>
    <rect class="dt" x="22" y="31.7" width="10" height="2.2" rx="1.1" fill="#CDEDED"/>
    <path d="M15.8 26 L17.8 28 L21.6 23.6" fill="none" stroke="#F28C28" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="clip">
    <path class="sh" d="M20 4 H28 A3 3 0 0 1 31 7 V9 A3 3 0 0 1 28 12 H20 A3 3 0 0 1 17 9 V7 A3 3 0 0 1 20 4 Z" fill="#8E98A8" transform="translate(0 1.4)"/>
    <path d="M20 4 H28 A3 3 0 0 1 31 7 V9 A3 3 0 0 1 28 12 H20 A3 3 0 0 1 17 9 V7 A3 3 0 0 1 20 4 Z" fill="#C3CBD6"/>
    <circle class="dt" cx="24" cy="7" r="1.4" fill="#8E98A8"/>
    </g>
    <rect class="hl" x="11.5" y="41" width="6" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FF5263"/>
    <path d="M32.9 31.2 H38.3 A1.4 1.4 0 0 1 39.7 32.6 V37.6 A1.4 1.4 0 0 1 38.3 39 H32.9 A1.4 1.4 0 0 1 31.5 37.6 V32.6 A1.4 1.4 0 0 1 32.9 31.2 Z M33.3 29.8 H33.6 A.6 .6 0 0 1 34.2 30.4 V31.2 A.6 .6 0 0 1 33.6 31.8 H33.3 A.6 .6 0 0 1 32.7 31.2 V30.4 A.6 .6 0 0 1 33.3 29.8 Z M37.6 29.8 H37.9 A.6 .6 0 0 1 38.5 30.4 V31.2 A.6 .6 0 0 1 37.9 31.8 H37.6 A.6 .6 0 0 1 37 31.2 V30.4 A.6 .6 0 0 1 37.6 29.8 Z M33.4 33.9 Q32.8 33.9 32.8 34.5 L32.8 37 Q32.8 37.6 33.4 37.6 L37.8 37.6 Q38.4 37.6 38.4 37 L38.4 34.5 Q38.4 33.9 37.8 33.9 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M12.5 7 H35.5 A3.5 3.5 0 0 1 39 10.5 V40.5 A3.5 3.5 0 0 1 35.5 44 H12.5 A3.5 3.5 0 0 1 9 40.5 V10.5 A3.5 3.5 0 0 1 12.5 7 Z"/>
    <g data-part="sheet">
    <rect class="ko" x="13" y="10" width="22" height="30" rx="3"/>
    <path d="M15.1 25.4 L16.6 23.9 L17.9 25.2 L21.1 21.6 L22.7 23 L17.9 28.3 Z"/>
    <rect class="dt" x="24" y="18" width="8" height="2.2" rx="1.1"/>
    <rect class="dt" x="24" y="25" width="7" height="2.2" rx="1.1"/>
    <rect class="dt" x="24" y="32" width="8" height="2.2" rx="1.1"/>
    </g>
    <g data-part="clip">
    <path class="gap" d="M20 4 H28 A3 3 0 0 1 31 7 V9 A3 3 0 0 1 28 12 H20 A3 3 0 0 1 17 9 V7 A3 3 0 0 1 20 4 Z"/>
    <path d="M20 4 H28 A3 3 0 0 1 31 7 V9 A3 3 0 0 1 28 12 H20 A3 3 0 0 1 17 9 V7 A3 3 0 0 1 20 4 Z"/>
    <circle class="ko dt" cx="24" cy="7" r="1.4"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M32.9 31.2 H38.3 A1.4 1.4 0 0 1 39.7 32.6 V37.6 A1.4 1.4 0 0 1 38.3 39 H32.9 A1.4 1.4 0 0 1 31.5 37.6 V32.6 A1.4 1.4 0 0 1 32.9 31.2 Z M33.3 29.8 H33.6 A.6 .6 0 0 1 34.2 30.4 V31.2 A.6 .6 0 0 1 33.6 31.8 H33.3 A.6 .6 0 0 1 32.7 31.2 V30.4 A.6 .6 0 0 1 33.3 29.8 Z M37.6 29.8 H37.9 A.6 .6 0 0 1 38.5 30.4 V31.2 A.6 .6 0 0 1 37.9 31.8 H37.6 A.6 .6 0 0 1 37 31.2 V30.4 A.6 .6 0 0 1 37.6 29.8 Z M33.4 33.9 Q32.8 33.9 32.8 34.5 L32.8 37 Q32.8 37.6 33.4 37.6 L37.8 37.6 Q38.4 37.6 38.4 37 L38.4 34.5 Q38.4 33.9 37.8 33.9 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s" d="M12.5 7 H35.5 A3.5 3.5 0 0 1 39 10.5 V40.5 A3.5 3.5 0 0 1 35.5 44 H12.5 A3.5 3.5 0 0 1 9 40.5 V10.5 A3.5 3.5 0 0 1 12.5 7 Z"/>
    <g data-part="sheet">
    <rect class="s lt" x="13" y="10" width="22" height="30" rx="3"/>
    <path d="M15.8 26 L17.8 28 L21.6 23.6"/>
    <path class="dt" d="M24.5 19 H31.5 M24.5 33 H31.5"/>
    </g>
    <g data-part="clip">
    <path class="s" d="M20 4 H28 A3 3 0 0 1 31 7 V9 A3 3 0 0 1 28 12 H20 A3 3 0 0 1 17 9 V7 A3 3 0 0 1 20 4 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path class="s lt" d="M32.9 31.2 H38.3 A1.4 1.4 0 0 1 39.7 32.6 V37.6 A1.4 1.4 0 0 1 38.3 39 H32.9 A1.4 1.4 0 0 1 31.5 37.6 V32.6 A1.4 1.4 0 0 1 32.9 31.2 Z"/>
    <path class="s lt" d="M33.3 29.8 H33.6 A.6 .6 0 0 1 34.2 30.4 V31.2 A.6 .6 0 0 1 33.6 31.8 H33.3 A.6 .6 0 0 1 32.7 31.2 V30.4 A.6 .6 0 0 1 33.3 29.8 Z"/>
    <path class="s lt" d="M37.6 29.8 H37.9 A.6 .6 0 0 1 38.5 30.4 V31.2 A.6 .6 0 0 1 37.9 31.8 H37.6 A.6 .6 0 0 1 37 31.2 V30.4 A.6 .6 0 0 1 37.6 29.8 Z"/>
    <path class="s" d="M33.4 33.9 Q32.8 33.9 32.8 34.5 L32.8 37 Q32.8 37.6 33.4 37.6 L37.8 37.6 Q38.4 37.6 38.4 37 L38.4 34.5 Q38.4 33.9 37.8 33.9 Z"/>
    </g>`,
  pen: { 0: [29.6, 7.4], 1: 0 },
  parts: { base: null, sheet: "base", clip: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, 2], hold: 50, sfx: "rustle", part: "base" },
    { part: "mark", verb: "slide", by: [0, -2.0999999999999996], hold: 70, sfx: "card", delay: 150 },
  ],
};
