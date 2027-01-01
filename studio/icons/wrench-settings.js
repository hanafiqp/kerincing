// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "wrench-settings", label: "Wrench settings", group: "Tool actions", story: "Wrench turns, gear turns", color: "#3D8BFF", accent: "#B98CFF", accent2: "#F5C451",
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
    <path class="sh" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z" fill="#B98CFF"/>
    <path d="M32.53 34.6 A3.07 3.07 0 1 0 38.67 34.6 A3.07 3.07 0 1 0 32.53 34.6 Z" fill="#fff"/>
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
    <path class="gap" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <path d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <path class="ko" d="M32.53 34.6 A3.07 3.07 0 1 0 38.67 34.6 A3.07 3.07 0 1 0 32.53 34.6 Z"/>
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
    <path class="s ac" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <circle class="s lt" cx="35.6" cy="34.6" r="2.88"/>
    </g>`,
  pen: { 0: [39.8, 6.2], 1: "M2.37 16.82 L11.49 16.83 Q12.47 16.83 13.34 17.29 Q14.21 17.75 14.7 18.6 L16.7 22.09 Q17.21 22.98 17.21 24 Q17.21 25.02 16.7 25.91 L14.7 29.4 Q14.21 30.25 13.34 30.71 Q12.47 31.17 11.49 31.17 L2.37 31.18" },
  parts: { base: null, wrench: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 9, cycles: 1, tone: "none", sfx: "clink", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 900, sfx: "cog", delay: 150 },
  ],
};
