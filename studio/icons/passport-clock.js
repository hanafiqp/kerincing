// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "passport-clock", label: "Passport clock", group: "Travel actions", story: "Passport opens, hands tick", color: "#D9456E", accent: "#B98CFF",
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
    <path class="gap" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <g data-part="hands">
    <path class="ko" d="M36.9 34.6 A1.3 1.3 0 0 1 34.3 34.6 L34.3 29.92 A1.3 1.3 0 0 1 36.9 29.92 Z"/>
    <path class="ko" d="M34.99 35.75 A1.3 1.3 0 0 1 36.21 33.45 L39.63 35.25 A1.3 1.3 0 0 1 38.41 37.55 Z"/>
    </g>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 7: [50.6, 5.6] },
  parts: { base: null, cover: "base", coverIn: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "rustle", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 150 },
  ],
};
