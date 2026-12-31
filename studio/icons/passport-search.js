// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "passport-search", label: "Passport search", group: "Flights & bags", story: "Passport opens, lens looks round", color: "#D9456E", accent: "#46C8FF",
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
    <path class="sh" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#46C8FF"/>
    <path class="sh" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#46C8FF"/>
    <path d="M30.17 33 A3.83 3.83 0 1 0 37.83 33 A3.83 3.83 0 1 0 30.17 33 Z" fill="#fff"/>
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
    <path class="gap" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path class="gap" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path class="ko" d="M30.37 33 A3.63 3.63 0 1 0 37.63 33 A3.63 3.63 0 1 0 30.37 33 Z"/>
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
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 7: "M39.2 38.2 L43.15 42.15", 8: [20.6, 6.2] },
  parts: { base: null, cover: "base", coverIn: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "rustle", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
