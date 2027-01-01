// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "safe-box-x", label: "Safe box x", group: "Money states", story: "Dial clicks, x shakes no", color: "#E0453F", accent: "#FFC83D",
  body: "metal", size: 3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path d="M10 36 H16 V40.5 A2.5 2.5 0 0 1 13.5 43 H12.5 A2.5 2.5 0 0 1 10 40.5 Z M32 36 H38 V40.5 A2.5 2.5 0 0 1 35.5 43 H34.5 A2.5 2.5 0 0 1 32 40.5 Z" fill="#B02E2A"/>
    <path class="sh" d="M10 5 H38 A4 4 0 0 1 42 9 V34 A4 4 0 0 1 38 38 H10 A4 4 0 0 1 6 34 V9 A4 4 0 0 1 10 5 Z" fill="#B02E2A" transform="translate(0 1.5)"/>
    <path d="M10 5 H38 A4 4 0 0 1 42 9 V34 A4 4 0 0 1 38 38 H10 A4 4 0 0 1 6 34 V9 A4 4 0 0 1 10 5 Z" fill="#E0453F"/>
    <rect x="10.5" y="9.5" width="27" height="24" rx="2.5" fill="#B02E2A" opacity=".35"/>
    <rect class="dt" x="8" y="14" width="2" height="4" rx="1" fill="#B02E2A"/>
    <rect class="dt" x="8" y="25" width="2" height="4" rx="1" fill="#B02E2A"/>
    <g data-part="dial">
    <path d="M12.5 21.5 A6 6 0 1 0 24.5 21.5 A6 6 0 1 0 12.5 21.5 Z" fill="#F4F1EA"/>
    <rect x="17.5" y="16.3" width="2" height="4.2" rx="1" fill="#B02E2A"/>
    <circle class="dt" cx="18.5" cy="21.5" r="1.6" fill="#FFD9D5" stroke="#B02E2A" stroke-width=".8"/>
    </g>
    <g data-part="handle">
    <path d="M29.8 16 H32.2 V27 H29.8 Z M25.5 20.3 H36.5 V22.7 H25.5 Z" fill="#FFC94D"/>
    <path d="M28.6 21.5 A2.4 2.4 0 1 0 33.4 21.5 A2.4 2.4 0 1 0 28.6 21.5 Z" fill="#D99A1A"/>
    </g>
    <rect class="hl" x="11" y="6.6" width="8" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FFC83D"/>
    <path d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z" fill="#fff"/>
    <path d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M10 36 H16 V40.5 A2.5 2.5 0 0 1 13.5 43 H12.5 A2.5 2.5 0 0 1 10 40.5 Z M32 36 H38 V40.5 A2.5 2.5 0 0 1 35.5 43 H34.5 A2.5 2.5 0 0 1 32 40.5 Z"/>
    <path d="M10 5 H38 A4 4 0 0 1 42 9 V34 A4 4 0 0 1 38 38 H10 A4 4 0 0 1 6 34 V9 A4 4 0 0 1 10 5 Z"/>
    <rect class="ko dt" x="8" y="14" width="2" height="4" rx="1"/>
    <rect class="ko dt" x="8" y="25" width="2" height="4" rx="1"/>
    <g data-part="dial">
    <path class="ko" d="M12.5 21.5 A6 6 0 1 0 24.5 21.5 A6 6 0 1 0 12.5 21.5 Z"/>
    <rect x="17.4" y="16.5" width="2.2" height="4.6" rx="1.1"/>
    </g>
    <g data-part="handle">
    <path class="ko" d="M29.8 16 H32.2 V27 H29.8 Z M25.5 20.3 H36.5 V22.7 H25.5 Z"/>
    <path d="M29.8 21.5 A1.2 1.2 0 1 0 32.2 21.5 A1.2 1.2 0 1 0 29.8 21.5 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z"/>
    <path class="ko" d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s" d="M10 36 H16 V40.5 A2.5 2.5 0 0 1 13.5 43 H12.5 A2.5 2.5 0 0 1 10 40.5 Z M32 36 H38 V40.5 A2.5 2.5 0 0 1 35.5 43 H34.5 A2.5 2.5 0 0 1 32 40.5 Z"/>
    <path class="s" d="M10 5 H38 A4 4 0 0 1 42 9 V34 A4 4 0 0 1 38 38 H10 A4 4 0 0 1 6 34 V9 A4 4 0 0 1 10 5 Z"/>
    <rect class="dt" x="10.5" y="9.5" width="27" height="24" rx="2.5"/>
    <g data-part="dial">
    <path class="s lt" d="M12.9 21.5 A5.6 5.6 0 1 0 24.1 21.5 A5.6 5.6 0 1 0 12.9 21.5 Z"/>
    <path d="M18.5 18.3 V20.9"/>
    </g>
    <g data-part="handle">
    <path d="M31 16.5 V26.5 M26 21.5 H36"/>
    <path class="s lt" d="M29 21.5 A2 2 0 1 0 33 21.5 A2 2 0 1 0 29 21.5 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M32.7 31.7 L38.5 37.5 M38.5 31.7 L32.7 37.5"/>
    </g>`,
  pen: { 1: [35.6, 7.4] },
  parts: { base: null, dial: "base", handle: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.6, sfx: "latch", part: "base" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
