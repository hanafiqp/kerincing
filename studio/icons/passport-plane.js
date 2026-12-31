// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "passport-plane", label: "Passport plane", group: "Flights & bags", story: "Passport opens, plane takes off", color: "#D9456E", accent: "#3F9BFF",
  body: "paper", size: 0.3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M15.5 5.5 H33 A3 3 0 0 1 36 8.5 V39.5 A3 3 0 0 1 33 42.5 H15.5 A3 3 0 0 1 12.5 39.5 V8.5 A3 3 0 0 1 15.5 5.5 Z" fill="#DCD3C1" transform="translate(0 2)"/>
    <path d="M15.5 5.5 H33 A3 3 0 0 1 36 8.5 V39.5 A3 3 0 0 1 33 42.5 H15.5 A3 3 0 0 1 12.5 39.5 V8.5 A3 3 0 0 1 15.5 5.5 Z" fill="#FBF6EC"/>
    <rect x="16" y="10" width="7.5" height="9.5" rx="1.2" fill="#F8CCD8"/>
    <rect class="dt" x="26" y="11" width="7" height="2" rx="1" fill="#F8CCD8"/>
    <rect class="dt" x="26" y="15" width="5" height="2" rx="1" fill="#F8CCD8"/>
    <rect class="dt" x="16" y="24" width="17" height="2" rx="1" fill="#F8CCD8"/>
    <rect class="dt" x="16" y="28" width="13" height="2" rx="1" fill="#F8CCD8"/>
    <rect class="dt" x="16" y="35" width="17" height="1.8" rx=".9" fill="#DCD3C1"/>
    <rect class="dt" x="16" y="38.2" width="17" height="1.8" rx=".9" fill="#DCD3C1"/>
    <g data-part="cover">
    <path class="sh" d="M14 5 H33 A3.5 3.5 0 0 1 36.5 8.5 V39.5 A3.5 3.5 0 0 1 33 43 H15 A3 3 0 0 1 12 40 V8 A3 3 0 0 1 15 5 Z" fill="#A82D52" transform="translate(0 2)"/>
    <path d="M14 5 H33 A3.5 3.5 0 0 1 36.5 8.5 V39.5 A3.5 3.5 0 0 1 33 43 H15 A3 3 0 0 1 12 40 V8 A3 3 0 0 1 15 5 Z" fill="#D9456E"/>
    <circle cx="24.25" cy="19" r="6" fill="#F4C752"/>
    <g class="dt" fill="none" stroke="#D9456E" stroke-width="1.6">
    <ellipse cx="24.25" cy="19" rx="2.4" ry="5.2"/>
    <path d="M19.5 19 H29"/>
    </g>
    <rect class="dt" x="17.5" y="29" width="13.5" height="2.2" rx="1.1" fill="#F4C752"/>
    <rect class="dt" x="19.5" y="32.8" width="9.5" height="2" rx="1" fill="#F4C752" opacity=".7"/>
    <rect class="dt" x="21.75" y="37" width="5" height="3.2" rx="1" fill="none" stroke="#F4C752" stroke-width="1.6"/>
    <rect class="hl" x="15.5" y="8" width="8" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <g data-part="coverIn" opacity="0">
    <path d="M14 5 H33 A3.5 3.5 0 0 1 36.5 8.5 V39.5 A3.5 3.5 0 0 1 33 43 H15 A3 3 0 0 1 12 40 V8 A3 3 0 0 1 15 5 Z" fill="#A82D52"/>
    <rect class="dt" x="15" y="8" width="18.5" height="32" rx="2" fill="#D9456E"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#3378c9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#3F9BFF"/>
    <path d="M35.21 30.41 Q35.6 29.6 35.99 30.41 L36.34 31.15 Q36.55 31.6 36.55 32.1 L36.55 33 Q36.55 33.3 36.8 33.47 L39.88 35.52 Q40.3 35.8 40.3 36.3 L40.3 36.7 Q40.3 37.1 39.92 36.98 L36.84 35.99 Q36.55 35.9 36.51 36.2 L36.39 37.3 Q36.35 37.6 36.58 37.79 L37.29 38.35 Q37.6 38.6 37.6 39 L37.6 39.1 Q37.6 39.4 37.31 39.34 L35.8 39.04 Q35.6 39 35.4 39.04 L33.89 39.34 Q33.6 39.4 33.6 39.1 L33.6 39 Q33.6 38.6 33.91 38.35 L34.62 37.79 Q34.85 37.6 34.81 37.3 L34.69 36.2 Q34.65 35.9 34.36 35.99 L31.28 36.98 Q30.9 37.1 30.9 36.7 L30.9 36.3 Q30.9 35.8 31.32 35.52 L34.4 33.47 Q34.65 33.3 34.65 33 L34.65 32.1 Q34.65 31.6 34.86 31.15 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M15.5 5.5 H33 A3 3 0 0 1 36 8.5 V39.5 A3 3 0 0 1 33 42.5 H15.5 A3 3 0 0 1 12.5 39.5 V8.5 A3 3 0 0 1 15.5 5.5 Z"/>
    <rect class="ko" x="16" y="10" width="7.5" height="9.5" rx="2.2"/>
    <rect class="ko dt" x="16" y="24" width="17" height="2" rx="1"/>
    <rect class="ko dt" x="16" y="28" width="13" height="2" rx="1"/>
    <g data-part="cover">
    <path class="gap" d="M14 5 H33 A3.5 3.5 0 0 1 36.5 8.5 V39.5 A3.5 3.5 0 0 1 33 43 H15 A3 3 0 0 1 12 40 V8 A3 3 0 0 1 15 5 Z"/>
    <path d="M14 5 H33 A3.5 3.5 0 0 1 36.5 8.5 V39.5 A3.5 3.5 0 0 1 33 43 H15 A3 3 0 0 1 12 40 V8 A3 3 0 0 1 15 5 Z"/>
    <circle class="ko" cx="24.25" cy="19" r="6.2"/>
    <circle cx="24.25" cy="19" r="3"/>
    <rect class="ko dt" x="17.5" y="29" width="13.5" height="2.2" rx="1.1"/>
    </g>
    <g data-part="coverIn" opacity="0">
    <path class="gap" d="M14 5 H33 A3.5 3.5 0 0 1 36.5 8.5 V39.5 A3.5 3.5 0 0 1 33 43 H15 A3 3 0 0 1 12 40 V8 A3 3 0 0 1 15 5 Z"/>
    <path d="M14 5 H33 A3.5 3.5 0 0 1 36.5 8.5 V39.5 A3.5 3.5 0 0 1 33 43 H15 A3 3 0 0 1 12 40 V8 A3 3 0 0 1 15 5 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M35.21 30.41 Q35.6 29.6 35.99 30.41 L36.34 31.15 Q36.55 31.6 36.55 32.1 L36.55 33 Q36.55 33.3 36.8 33.47 L39.88 35.52 Q40.3 35.8 40.3 36.3 L40.3 36.7 Q40.3 37.1 39.92 36.98 L36.84 35.99 Q36.55 35.9 36.51 36.2 L36.39 37.3 Q36.35 37.6 36.58 37.79 L37.29 38.35 Q37.6 38.6 37.6 39 L37.6 39.1 Q37.6 39.4 37.31 39.34 L35.8 39.04 Q35.6 39 35.4 39.04 L33.89 39.34 Q33.6 39.4 33.6 39.1 L33.6 39 Q33.6 38.6 33.91 38.35 L34.62 37.79 Q34.85 37.6 34.81 37.3 L34.69 36.2 Q34.65 35.9 34.36 35.99 L31.28 36.98 Q30.9 37.1 30.9 36.7 L30.9 36.3 Q30.9 35.8 31.32 35.52 L34.4 33.47 Q34.65 33.3 34.65 33 L34.65 32.1 Q34.65 31.6 34.86 31.15 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s lt" d="M15.5 5.5 H33 A3 3 0 0 1 36 8.5 V39.5 A3 3 0 0 1 33 42.5 H15.5 A3 3 0 0 1 12.5 39.5 V8.5 A3 3 0 0 1 15.5 5.5 Z"/>
    <rect class="s" x="16.5" y="10.5" width="7" height="8.5" rx="2"/>
    <path class="dt" d="M16.5 25 H32 M16.5 29.5 H28"/>
    <g data-part="cover">
    <path class="s" d="M14 5 H33 A3.5 3.5 0 0 1 36.5 8.5 V39.5 A3.5 3.5 0 0 1 33 43 H15 A3 3 0 0 1 12 40 V8 A3 3 0 0 1 15 5 Z"/>
    <circle class="s lt" cx="24.25" cy="19" r="5.2"/>
    <path class="dt" d="M18.5 31 H30"/>
    </g>
    <g data-part="coverIn" opacity="0">
    <path class="s" d="M14 5 H33 A3.5 3.5 0 0 1 36.5 8.5 V39.5 A3.5 3.5 0 0 1 33 43 H15 A3 3 0 0 1 12 40 V8 A3 3 0 0 1 15 5 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path class="s lt" d="M35.21 30.41 Q35.6 29.6 35.99 30.41 L36.34 31.15 Q36.55 31.6 36.55 32.1 L36.55 33 Q36.55 33.3 36.8 33.47 L39.88 35.52 Q40.3 35.8 40.3 36.3 L40.3 36.7 Q40.3 37.1 39.92 36.98 L36.84 35.99 Q36.55 35.9 36.51 36.2 L36.39 37.3 Q36.35 37.6 36.58 37.79 L37.29 38.35 Q37.6 38.6 37.6 39 L37.6 39.1 Q37.6 39.4 37.31 39.34 L35.8 39.04 Q35.6 39 35.4 39.04 L33.89 39.34 Q33.6 39.4 33.6 39.1 L33.6 39 Q33.6 38.6 33.91 38.35 L34.62 37.79 Q34.85 37.6 34.81 37.3 L34.69 36.2 Q34.65 35.9 34.36 35.99 L31.28 36.98 Q30.9 37.1 30.9 36.7 L30.9 36.3 Q30.9 35.8 31.32 35.52 L34.4 33.47 Q34.65 33.3 34.65 33 L34.65 32.1 Q34.65 31.6 34.86 31.15 Z"/>
    </g>`,
  pen: { 7: [47.6, 6.2] },
  parts: { base: null, cover: "base", coverIn: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "rustle", part: "base" },
    { part: "mark", verb: "slide", by: [0, -2.8], hold: 70, sfx: "jet", delay: 150 },
  ],
};
