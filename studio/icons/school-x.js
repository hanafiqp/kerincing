// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "school-x", label: "School x", group: "Work & school", story: "Bell rings, x shakes no", color: "#FFB627", accent: "#FF5263",
  body: "stone", size: 5,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M18 27 V11 L24 4.5 L30 11 V27 Z" fill="#D98E00" transform="translate(0 1.2)"/>
    <path d="M18 27 V11 L24 4.5 L30 11 V27 Z" fill="#F28B2C"/>
    <path d="M20.5 19.5 V14 A3.5 3.5 0 0 1 27.5 14 V19.5 Z" fill="#FFF1CC"/>
    <g data-part="bell">
    <path d="M21.4 18.6 V16.2 A2.6 2.6 0 0 1 26.6 16.2 V18.6 L27.4 19.5 H20.6 Z" fill="#C9771A" stroke="#C9771A" stroke-width=".8" stroke-linejoin="round"/>
    </g>
    <path class="sh" d="M8 25.5 H17.5 L24 19 L30.5 25.5 H40 A2 2 0 0 1 42 27.5 V44 H6 V27.5 A2 2 0 0 1 8 25.5 Z" fill="#D98E00" transform="translate(0 1.4)"/>
    <path d="M8 25.5 H17.5 L24 19 L30.5 25.5 H40 A2 2 0 0 1 42 27.5 V44 H6 V27.5 A2 2 0 0 1 8 25.5 Z" fill="#FFB627"/>
    <rect x="9.5" y="29.5" width="7" height="7" rx="1.6" fill="#FFF1CC"/>
    <rect x="31.5" y="29.5" width="7" height="7" rx="1.6" fill="#FFF1CC"/>
    <path class="dt" d="M13 29.5 V36.5 M35 29.5 V36.5" stroke="#FFB627" stroke-width="1.4"/>
    <path d="M20 44 V34.5 A4 4 0 0 1 28 34.5 V44 Z" fill="#FFF1CC"/>
    <rect class="hl" x="9" y="27.4" width="6" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FF5263"/>
    <path d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z" fill="#fff"/>
    <path d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M18 27 V11 L24 4.5 L30 11 V27 Z"/>
    <path class="ko" d="M20.5 19.5 V14 A3.5 3.5 0 0 1 27.5 14 V19.5 Z"/>
    <g data-part="bell">
    <path d="M21.4 18.6 V16.2 A2.6 2.6 0 0 1 26.6 16.2 V18.6 L27.4 19.5 H20.6 Z"/>
    </g>
    <path class="gap" d="M8 25.5 H17.5 L24 19 L30.5 25.5 H40 A2 2 0 0 1 42 27.5 V44 H6 V27.5 A2 2 0 0 1 8 25.5 Z"/>
    <path d="M8 25.5 H17.5 L24 19 L30.5 25.5 H40 A2 2 0 0 1 42 27.5 V44 H6 V27.5 A2 2 0 0 1 8 25.5 Z"/>
    <rect x="9.5" y="29.5" width="7" height="7" rx="1.6" class="ko"/>
    <rect x="31.5" y="29.5" width="7" height="7" rx="1.6" class="ko"/>
    <path class="ko" d="M20 44 V34.5 A4 4 0 0 1 28 34.5 V44 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z"/>
    <path class="ko" d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s" d="M18 27 V11 L24 4.5 L30 11 V27 Z"/>
    <path class="s lt" d="M20.5 19.5 V14 A3.5 3.5 0 0 1 27.5 14 V19.5 Z"/>
    <g data-part="bell">
    <path class="s" d="M21.4 18.6 V16.2 A2.6 2.6 0 0 1 26.6 16.2 V18.6 L27.4 19.5 H20.6 Z"/>
    </g>
    <path class="s" d="M8 25.5 H17.5 L24 19 L30.5 25.5 H40 A2 2 0 0 1 42 27.5 V44 H6 V27.5 A2 2 0 0 1 8 25.5 Z"/>
    <rect x="9.5" y="29.5" width="7" height="7" rx="1.6" class="s lt"/>
    <rect x="31.5" y="29.5" width="7" height="7" rx="1.6" class="s lt"/>
    <path class="s lt" d="M20 44 V34.5 A4 4 0 0 1 28 34.5 V44 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M32.7 31.7 L38.5 37.5 M38.5 31.7 L32.7 37.5"/>
    </g>`,
  pen: { 3: [100.4, 7.4] },
  parts: { base: null, bell: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.4, sfx: "tram-bell", part: "base" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
