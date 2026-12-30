// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tag-check", label: "Tag check", group: "Basic shopping", story: "Tag swings, check lands", color: "#FFB020", accent: "#2FC274",
  body: "paper", size: 0.5,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="tag">
    <path class="sh" d="M22 10.3 Q24 8.6 26 10.3 L35 17.6 Q36 18.4 36 19.8 V39 A3 3 0 0 1 33 42 H15 A3 3 0 0 1 12 39 V19.8 Q12 18.4 13 17.6 Z" fill="#D98A00" transform="translate(0 1.5)"/>
    <path d="M22 10.3 Q24 8.6 26 10.3 L35 17.6 Q36 18.4 36 19.8 V39 A3 3 0 0 1 33 42 H15 A3 3 0 0 1 12 39 V19.8 Q12 18.4 13 17.6 Z" fill="#FFB020"/>
    <circle cx="24" cy="16.5" r="2.4" fill="#D98A00"/>
    <rect x="16" y="26" width="16" height="9" rx="2.5" fill="#FFE6A8"/>
    <rect class="dt" x="19" y="29" width="10" height="1.6" rx=".8" fill="#D98A00"/>
    <rect class="dt" x="19" y="31.6" width="6" height="1.6" rx=".8" fill="#D98A00"/>
    <path d="M24 16.5 C21.6 12.5 22 7.5 24 4.5" fill="none" stroke="#E5484D" stroke-width="2" stroke-linecap="round"/>
    <rect class="hl" x="15" y="21" width="5" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <circle cx="24" cy="4.5" r="2.2" fill="#8A94A8"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#279562" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#2FC274"/>
    <path d="M30.67 35.93 A1.45 1.45 0 0 1 32.73 33.87 L35.33 36.47 A1.45 1.45 0 0 1 33.27 38.53 Z" fill="#fff"/>
    <path d="M35.37 38.48 A1.45 1.45 0 0 1 33.23 36.52 L38.43 30.82 A1.45 1.45 0 0 1 40.57 32.78 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="tag">
    <path d="M22 10.3 Q24 8.6 26 10.3 L35 17.6 Q36 18.4 36 19.8 V39 A3 3 0 0 1 33 42 H15 A3 3 0 0 1 12 39 V19.8 Q12 18.4 13 17.6 Z"/>
    <circle class="ko" cx="24" cy="16.5" r="2.4"/>
    <rect class="ko" x="16" y="26" width="16" height="9" rx="2.5"/>
    <rect x="23" y="4.5" width="2" height="10" rx="1"/>
    </g>
    <circle cx="24" cy="4.5" r="2.2"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M30.67 35.93 A1.45 1.45 0 0 1 32.73 33.87 L35.33 36.47 A1.45 1.45 0 0 1 33.27 38.53 Z"/>
    <path class="ko" d="M35.37 38.48 A1.45 1.45 0 0 1 33.23 36.52 L38.43 30.82 A1.45 1.45 0 0 1 40.57 32.78 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="tag">
    <path class="s" d="M22 10.3 Q24 8.6 26 10.3 L35 17.6 Q36 18.4 36 19.8 V39 A3 3 0 0 1 33 42 H15 A3 3 0 0 1 12 39 V19.8 Q12 18.4 13 17.6 Z"/>
    <circle cx="24" cy="16.5" r="2.2"/>
    <rect class="s lt" x="16" y="26" width="16" height="9" rx="2.5"/>
    <path d="M24 14.3 C22.4 11.5 22.6 8 24 5.5"/>
    <path class="dt" d="M19.5 30.5 H28.5"/>
    </g>
    <circle class="dot" cx="24" cy="4.5" r="1.6"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M31.7 34.9 L34.3 37.5 L39.5 31.8"/>
    </g>`,
  pen: { 0: [7.4, 6.9] },
  parts: { base: null, tag: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 4.5], amp: 11, cycles: 1, tone: "none", sfx: "touch", part: "base" },
    { verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150 },
  ],
};
