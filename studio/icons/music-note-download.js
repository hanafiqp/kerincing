// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "music-note-download", label: "Music note download", group: "Sound actions", story: "Note swings, arrow drops in", color: "#12B8A6", accent: "#FFC83D",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FFC83D"/>
    <path d="M34.15 30.4 A1.45 1.45 0 0 1 37.05 30.4 L37.05 38.2 A1.45 1.45 0 0 1 34.15 38.2 Z" fill="#fff"/>
    <path d="M31.39 36.34 A1.45 1.45 0 0 1 33.41 34.26 L36.61 37.36 A1.45 1.45 0 0 1 34.59 39.44 Z" fill="#fff"/>
    <path d="M37.79 34.26 A1.45 1.45 0 0 1 39.81 36.34 L36.61 39.44 A1.45 1.45 0 0 1 34.59 37.36 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M34.15 30.4 A1.45 1.45 0 0 1 37.05 30.4 L37.05 38.2 A1.45 1.45 0 0 1 34.15 38.2 Z"/>
    <path class="ko" d="M31.39 36.34 A1.45 1.45 0 0 1 33.41 34.26 L36.61 37.36 A1.45 1.45 0 0 1 34.59 39.44 Z"/>
    <path class="ko" d="M37.79 34.26 A1.45 1.45 0 0 1 39.81 36.34 L36.61 39.44 A1.45 1.45 0 0 1 34.59 37.36 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M35.6 30.4 L35.6 38.2 M32.4 35.3 L35.6 38.4 M38.8 35.3 L35.6 38.4"/>
    </g>`,
  pen: { 0: [101.6, 7.4], 1: "M17.31 35.96 L15.15 36.48 Q13 37 10.85 36.48 L8.69 35.96", 2: "M37.31 31.96 L35.15 32.48 Q33 33 30.85 32.48 L28.69 31.96", 4: [0.2, 6.2] },
  parts: { base: null, notes: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 6], amp: 8, cycles: 1, tone: "none", sfx: "music", part: "base" },
    { verb: "slide", part: "mark", by: [0, 3.5], hold: 80, sfx: "drop", delay: 150 },
  ],
};
