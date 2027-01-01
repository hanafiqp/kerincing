// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cat-clock", label: "Cat clock", group: "Plant & pet actions", story: "Cat answers, hands tick", color: "#FF9F43", accent: "#B98CFF",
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
    <path class="sh" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#B98CFF"/>
    <g data-part="hands">
    <path d="M36.7 34.6 A1.1 1.1 0 0 1 34.5 34.6 L34.5 29.92 A1.1 1.1 0 0 1 36.7 29.92 Z" fill="#fff"/>
    <path d="M35.09 35.57 A1.1 1.1 0 0 1 36.11 33.63 L39.53 35.43 A1.1 1.1 0 0 1 38.51 37.37 Z" fill="#fff"/>
    </g>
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
    <path class="gap" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <g data-part="hands">
    <path class="ko" d="M36.9 34.6 A1.3 1.3 0 0 1 34.3 34.6 L34.3 29.92 A1.3 1.3 0 0 1 36.9 29.92 Z"/>
    <path class="ko" d="M34.99 35.75 A1.3 1.3 0 0 1 36.21 33.45 L39.63 35.25 A1.3 1.3 0 0 1 38.41 37.55 Z"/>
    </g>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 0: "M40.17 23.78 L40.93 25.32 Q41.7 26.86 41.98 28.56 Q42.26 30.26 42.16 31.96 L42.16 32.08 Q42.06 33.67 41.56 35.18 L41.49 35.39 Q41.06 36.69 40.26 37.81 Q39.46 38.93 38.36 39.77 Q37.23 40.63 35.93 41.13 Q34.62 41.64 33.23 41.82 L31.13 42.09", 1: [7.4, 6.2], 3: [30.8, 6.2] },
  parts: { base: null, tail: "base", head: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "meow", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
