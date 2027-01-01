// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cat-search", label: "Cat search", group: "Plant & pet actions", story: "Cat answers, lens looks round", color: "#FF9F43", accent: "#46C8FF",
  body: "creature", size: 0.4,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="tail">
    <path class="sh" d="M30 40.5 C37 41 41 37 40.5 30 C40.3 27.5 40 26 39 24.5 C38.3 23.3 39.5 22 40.8 22.8 C43.5 25 44.2 29 44 32 C43.6 39.5 38 44 30 43.5 Z" fill="#E07B1F" transform="translate(0 1.2)"/>
    <path d="M30 40.5 C37 41 41 37 40.5 30 C40.3 27.5 40 26 39 24.5 C38.3 23.3 39.5 22 40.8 22.8 C43.5 25 44.2 29 44 32 C43.6 39.5 38 44 30 43.5 Z" fill="#FF9F43"/>
    </g>
    <path class="sh" d="M15.5 42.5 C13.5 35 14.5 24 24 23 C33.5 24 34.5 35 32.5 42.5 Q32.3 43.5 31 43.5 H17 Q15.7 43.5 15.5 42.5 Z" fill="#E07B1F" transform="translate(0 1.4)"/>
    <path d="M15.5 42.5 C13.5 35 14.5 24 24 23 C33.5 24 34.5 35 32.5 42.5 Q32.3 43.5 31 43.5 H17 Q15.7 43.5 15.5 42.5 Z" fill="#FF9F43"/>
    <path d="M19 36 A5 6 0 1 1 29 36 A5 6 0 1 1 19 36 Z" fill="#FFE3C7"/>
    <rect class="dt" x="18" y="41" width="4.5" height="2.5" rx="1.25" fill="#FFE3C7"/>
    <rect class="dt" x="25.5" y="41" width="4.5" height="2.5" rx="1.25" fill="#FFE3C7"/>
    <g data-part="head">
    <path class="sh" d="M15 14 L15.6 5.6 Q15.8 4.2 17 5 L22 8.8 Q24 8.4 26 8.8 L31 5 Q32.2 4.2 32.4 5.6 L33 14 A9.5 8.5 0 0 1 24 25.5 A9.5 8.5 0 0 1 15 14 Z" fill="#E07B1F" transform="translate(0 1.2)"/>
    <path d="M15 14 L15.6 5.6 Q15.8 4.2 17 5 L22 8.8 Q24 8.4 26 8.8 L31 5 Q32.2 4.2 32.4 5.6 L33 14 A9.5 8.5 0 0 1 24 25.5 A9.5 8.5 0 0 1 15 14 Z" fill="#FF9F43"/>
    <path class="dt" d="M17 10 L17.3 6.8 L20.2 9 Z M31 10 L30.7 6.8 L27.8 9 Z" fill="#FF8FA3"/>
    <circle cx="20.5" cy="17" r="1.7" fill="#3B2A3F"/>
    <circle cx="27.5" cy="17" r="1.7" fill="#3B2A3F"/>
    <path class="dt" d="M22.6 20.2 H25.4 L24 21.8 Z" fill="#FF8FA3"/>
    <rect class="hl" x="18" y="11" width="5" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#46C8FF"/>
    <path class="sh" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#46C8FF"/>
    <path d="M30.17 33 A3.83 3.83 0 1 0 37.83 33 A3.83 3.83 0 1 0 30.17 33 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="tail">
    <path d="M30 40.5 C37 41 41 37 40.5 30 C40.3 27.5 40 26 39 24.5 C38.3 23.3 39.5 22 40.8 22.8 C43.5 25 44.2 29 44 32 C43.6 39.5 38 44 30 43.5 Z"/>
    </g>
    <path class="gap" d="M15.5 42.5 C13.5 35 14.5 24 24 23 C33.5 24 34.5 35 32.5 42.5 Q32.3 43.5 31 43.5 H17 Q15.7 43.5 15.5 42.5 Z"/>
    <path d="M15.5 42.5 C13.5 35 14.5 24 24 23 C33.5 24 34.5 35 32.5 42.5 Q32.3 43.5 31 43.5 H17 Q15.7 43.5 15.5 42.5 Z"/>
    <g data-part="head">
    <path class="gap" d="M15 14 L15.6 5.6 Q15.8 4.2 17 5 L22 8.8 Q24 8.4 26 8.8 L31 5 Q32.2 4.2 32.4 5.6 L33 14 A9.5 8.5 0 0 1 24 25.5 A9.5 8.5 0 0 1 15 14 Z"/>
    <path d="M15 14 L15.6 5.6 Q15.8 4.2 17 5 L22 8.8 Q24 8.4 26 8.8 L31 5 Q32.2 4.2 32.4 5.6 L33 14 A9.5 8.5 0 0 1 24 25.5 A9.5 8.5 0 0 1 15 14 Z"/>
    <circle class="ko" cx="20.5" cy="17" r="1.8"/>
    <circle class="ko" cx="27.5" cy="17" r="1.8"/>
    <path class="ko dt" d="M22.4 20 H25.6 L24 22 Z"/>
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
    <g data-part="tail">
    <path class="s" d="M30 40.5 C37 41 41 37 40.5 30 C40.3 27.5 40 26 39 24.5 C38.3 23.3 39.5 22 40.8 22.8 C43.5 25 44.2 29 44 32 C43.6 39.5 38 44 30 43.5 Z"/>
    </g>
    <path class="s" d="M15.5 42.5 C13.5 35 14.5 24 24 23 C33.5 24 34.5 35 32.5 42.5 Q32.3 43.5 31 43.5 H17 Q15.7 43.5 15.5 42.5 Z"/>
    <path class="s lt" d="M19 36 A5 6 0 1 1 29 36 A5 6 0 1 1 19 36 Z"/>
    <g data-part="head">
    <path class="s" d="M15 14 L15.6 5.6 Q15.8 4.2 17 5 L22 8.8 Q24 8.4 26 8.8 L31 5 Q32.2 4.2 32.4 5.6 L33 14 A9.5 8.5 0 0 1 24 25.5 A9.5 8.5 0 0 1 15 14 Z"/>
    <circle class="dot" cx="20.5" cy="17" r="1.2"/>
    <circle class="dot" cx="27.5" cy="17" r="1.2"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 0: "M40.17 23.78 L40.93 25.32 Q41.7 26.86 41.98 28.56 Q42.26 30.26 42.16 31.96 L42.16 32.08 Q42.06 33.67 41.56 35.18 L41.49 35.39 Q41.06 36.69 40.26 37.81 Q39.46 38.93 38.36 39.77 Q37.23 40.63 35.93 41.13 Q34.62 41.64 33.23 41.82 L31.13 42.09", 1: [7.4, 6.2], 3: [30.8, 6.2], 6: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, tail: "base", head: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "meow", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
