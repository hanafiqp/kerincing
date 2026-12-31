// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "music-note-search", label: "Music note search", group: "Sound actions", story: "Note swings, lens looks round", color: "#12B8A6", accent: "#FFC83D",
  body: "ui", size: 0.3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="notes">
    <path class="sh" d="M15.6 36 V11.6 A2 2 0 0 1 17.1 9.7 L36.1 4.7 A2 2 0 0 1 38.6 6.6 V32.5 H35.6 V12.1 L18.6 16.5 V36 Z" fill="#0B8A7C" transform="translate(0 1.4)"/>
    <path d="M15.6 36 V11.6 A2 2 0 0 1 17.1 9.7 L36.1 4.7 A2 2 0 0 1 38.6 6.6 V32.5 H35.6 V12.1 L18.6 16.5 V36 Z" fill="#12B8A6"/>
    <ellipse class="sh" cx="13" cy="38.4" rx="5.8" ry="4.4" transform="rotate(-20 13 37)" fill="#0B8A7C"/>
    <ellipse cx="13" cy="37" rx="5.8" ry="4.4" transform="rotate(-20 13 37)" fill="#12B8A6"/>
    <ellipse class="sh" cx="33" cy="34.4" rx="5.8" ry="4.4" transform="rotate(-20 33 33)" fill="#0B8A7C"/>
    <ellipse cx="33" cy="33" rx="5.8" ry="4.4" transform="rotate(-20 33 33)" fill="#12B8A6"/>
    <path class="hl" d="M10 35.5 A4 3 -20 0 1 13.5 33.6 M30 31.5 A4 3 -20 0 1 33.5 29.6" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.8" stroke-linecap="round"/>
    <rect class="hl" x="20.5" y="13.2" width="12" height="1.6" rx=".8" fill="#fff" opacity=".35" transform="rotate(-14.7 20.5 13.2)"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#FFC83D"/>
    <path class="sh" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#FFC83D"/>
    <path d="M30.17 33 A3.83 3.83 0 1 0 37.83 33 A3.83 3.83 0 1 0 30.17 33 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="notes">
    <path d="M15.6 36 V11.6 A2 2 0 0 1 17.1 9.7 L36.1 4.7 A2 2 0 0 1 38.6 6.6 V32.5 H35.6 V12.1 L18.6 16.5 V36 Z"/>
    <ellipse cx="13" cy="37" rx="5.8" ry="4.4" transform="rotate(-20 13 37)"/>
    <ellipse cx="33" cy="33" rx="5.8" ry="4.4" transform="rotate(-20 33 33)"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path class="gap" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path class="ko" d="M30.37 33 A3.63 3.63 0 1 0 37.63 33 A3.63 3.63 0 1 0 30.37 33 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="notes">
    <path class="s" d="M15.6 36 V11.6 A2 2 0 0 1 17.1 9.7 L36.1 4.7 A2 2 0 0 1 38.6 6.6 V32.5 H35.6 V12.1 L18.6 16.5 V36 Z"/>
    <ellipse class="s" cx="13" cy="37" rx="5.8" ry="4.4" transform="rotate(-20 13 37)"/>
    <ellipse class="s" cx="33" cy="33" rx="5.8" ry="4.4" transform="rotate(-20 33 33)"/>
    <path class="dt" d="M10.2 35.6 A4 3 -20 0 1 13.4 33.8"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 0: [101.6, 7.4], 1: "M17.31 35.96 L15.15 36.48 Q13 37 10.85 36.48 L8.69 35.96", 2: "M37.31 31.96 L35.15 32.48 Q33 33 30.85 32.48 L28.69 31.96", 4: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, notes: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 6], amp: 8, cycles: 1, tone: "none", sfx: "music", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
