// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "wrench-star", label: "Wrench star", group: "Tool actions", story: "Wrench turns, star twirls", color: "#3D8BFF", accent: "#FFC83D", accent2: "#F5C451",
  body: "metal", size: 0.6,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="wrench">
    <g transform="rotate(45 24 24)">
    <path class="sh" d="M17 20 H38 V28 H17 Z" fill="#2A66CC" transform="translate(0 1)"/>
    <path d="M17 20 H38 V28 H17 Z" fill="#3D8BFF"/>
    <rect class="hl" x="20" y="21.6" width="12" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <path class="sh" d="M1.07 19 A9.8 9.8 0 1 1 1.07 29 H12.39 L15.27 24 L12.39 19 Z" fill="#2A66CC" transform="translate(0 1)"/>
    <path d="M1.07 19 A9.8 9.8 0 1 1 1.07 29 H12.39 L15.27 24 L12.39 19 Z" fill="#3D8BFF"/>
    <path class="sh" d="M34.3 24 A7.2 7.2 0 1 0 48.7 24 A7.2 7.2 0 1 0 34.3 24 Z" fill="#2A66CC" transform="translate(0 1)"/>
    <path d="M34.3 24 A7.2 7.2 0 1 0 48.7 24 A7.2 7.2 0 1 0 34.3 24 Z" fill="#3D8BFF"/>
    <circle cx="41.5" cy="24" r="3" fill="#DCE9FF"/>
    <path class="sh" d="M15.27 24 L12.39 29 H6.61 L3.73 24 L6.61 19 H12.39 Z" fill="#C9952A" transform="translate(0 0)"/>
    <path d="M15.27 24 L12.39 29 H6.61 L3.73 24 L6.61 19 H12.39 Z" fill="#F5C451"/>
    <circle class="dt" cx="9.5" cy="24" r="1.9" fill="#C9952A"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z" fill="#FFC83D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="wrench">
    <g transform="rotate(45 24 24)">
    <path d="M17 20 H38 V28 H17 Z"/>
    <path d="M1.07 19 A9.8 9.8 0 1 1 1.07 29 H12.39 L15.27 24 L12.39 19 Z"/>
    <path d="M34.3 24 A7.2 7.2 0 1 0 48.7 24 A7.2 7.2 0 1 0 34.3 24 Z"/>
    <circle class="ko" cx="41.5" cy="24" r="3"/>
    <path class="gap" d="M15.27 24 L12.39 29 H6.61 L3.73 24 L6.61 19 H12.39 Z"/>
    <path d="M15.27 24 L12.39 29 H6.61 L3.73 24 L6.61 19 H12.39 Z"/>
    <circle class="ko dt" cx="9.5" cy="24" r="1.7"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z"/>
    <path d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="wrench">
    <g transform="rotate(45 24 24)">
    <path class="s" d="M17 20 H38 V28 H17 Z"/>
    <path class="s" d="M1.07 19 A9.8 9.8 0 1 1 1.07 29 H12.39 L15.27 24 L12.39 19 Z"/>
    <path class="s" d="M34.3 24 A7.2 7.2 0 1 0 48.7 24 A7.2 7.2 0 1 0 34.3 24 Z"/>
    <circle class="s lt" cx="41.5" cy="24" r="2.8"/>
    <path class="s a2" d="M15.27 24 L12.39 29 H6.61 L3.73 24 L6.61 19 H12.39 Z"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z"/>
    </g>`,
  pen: { 0: [5.6, 6.2], 1: "M2.37 16.82 L11.49 16.83 Q12.47 16.83 13.34 17.29 Q14.21 17.75 14.7 18.6 L16.7 22.09 Q17.21 22.98 17.21 24 Q17.21 25.02 16.7 25.91 L14.7 29.4 Q14.21 30.25 13.34 30.71 Q12.47 31.17 11.49 31.17 L2.37 31.18" },
  parts: { base: null, wrench: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 9, cycles: 1, tone: "none", sfx: "clink", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 35.2], turns: 1, duration: 700, sfx: "sparkle", delay: 150 },
  ],
};
