// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cutlery-clock", label: "Cutlery clock", group: "Everyday actions", story: "Fork taps, hands tick", color: "#4C9BF5", accent: "#B98CFF",
  body: "metal", size: 0.3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="fork">
    <path class="sh" d="M11 7 A2 2 0 0 1 13 5 H21 A2 2 0 0 1 23 7 V14 C23 17.5 21.5 19.2 20 20.2 V40.5 A3 3 0 0 1 14 40.5 V20.2 C12.5 19.2 11 17.5 11 14 Z" fill="#2F74C9" transform="translate(0 1.4)"/>
    <path d="M11 7 A2 2 0 0 1 13 5 H21 A2 2 0 0 1 23 7 V14 C23 17.5 21.5 19.2 20 20.2 V40.5 A3 3 0 0 1 14 40.5 V20.2 C12.5 19.2 11 17.5 11 14 Z" fill="#4C9BF5"/>
    <rect class="dt" x="14.2" y="5" width="1.6" height="8" rx=".8" fill="#2F74C9"/>
    <rect class="dt" x="18.2" y="5" width="1.6" height="8" rx=".8" fill="#2F74C9"/>
    <rect class="hl" x="15.6" y="23" width="1.6" height="14" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <g data-part="knife">
    <path class="sh" d="M29.5 5 C33.8 5 36.5 10.5 36.5 18 V23.5 A2 2 0 0 1 35 25.4 V40.5 A3 3 0 0 1 29 40.5 V25.4 A2 2 0 0 1 27.5 23.5 V7 A2 2 0 0 1 29.5 5 Z" fill="#2F74C9" transform="translate(0 1.4)"/>
    <path d="M29.5 5 C33.8 5 36.5 10.5 36.5 18 V23.5 A2 2 0 0 1 35 25.4 V40.5 A3 3 0 0 1 29 40.5 V25.4 A2 2 0 0 1 27.5 23.5 V7 A2 2 0 0 1 29.5 5 Z" fill="#4C9BF5"/>
    <rect class="dt" x="30.5" y="8" width="1.6" height="13" rx=".8" fill="#D8E9FF" opacity=".7"/>
    <rect class="dt" x="27.5" y="23.4" width="9" height="2" rx="1" fill="#2F74C9"/>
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
    <g data-part="fork">
    <path d="M11 7 A2 2 0 0 1 13 5 H21 A2 2 0 0 1 23 7 V14 C23 17.5 21.5 19.2 20 20.2 V40.5 A3 3 0 0 1 14 40.5 V20.2 C12.5 19.2 11 17.5 11 14 Z"/>
    <rect class="ko dt" x="14.2" y="4" width="1.8" height="9" rx=".9"/>
    <rect class="ko dt" x="18" y="4" width="1.8" height="9" rx=".9"/>
    </g>
    <g data-part="knife">
    <path d="M29.5 5 C33.8 5 36.5 10.5 36.5 18 V23.5 A2 2 0 0 1 35 25.4 V40.5 A3 3 0 0 1 29 40.5 V25.4 A2 2 0 0 1 27.5 23.5 V7 A2 2 0 0 1 29.5 5 Z"/>
    <rect class="ko dt" x="29" y="23.6" width="5" height="1.6" rx=".8"/>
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
    <g data-part="fork">
    <path class="s" d="M11 7 A2 2 0 0 1 13 5 H21 A2 2 0 0 1 23 7 V14 C23 17.5 21.5 19.2 20 20.2 V40.5 A3 3 0 0 1 14 40.5 V20.2 C12.5 19.2 11 17.5 11 14 Z"/>
    <path d="M15 5.5 V12 M19 5.5 V12"/>
    </g>
    <g data-part="knife">
    <path class="s" d="M29.5 5 C33.8 5 36.5 10.5 36.5 18 V23.5 A2 2 0 0 1 35 25.4 V40.5 A3 3 0 0 1 29 40.5 V25.4 A2 2 0 0 1 27.5 23.5 V7 A2 2 0 0 1 29.5 5 Z"/>
    <path class="dt" d="M29 25.4 H35"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 0: [15.8, 6.6], 2: "M32 6.5 L32 42.2 M36.23 19.89 L32 6.5 L27.77 19.89", 4: [48.2, 6.2] },
  parts: { base: null, fork: "base", knife: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "clink", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
