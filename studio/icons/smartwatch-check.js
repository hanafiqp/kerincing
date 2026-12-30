// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "smartwatch-check", label: "Smartwatch check", group: "Device actions", story: "Watch taps the wrist, check lands", color: "#FF8A3D", accent: "#2FC274", accent2: "#5B6CFF",
  body: "glass", size: 0.3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="watch">
    <rect x="15" y="4" width="18" height="11" rx="3" fill="#5B6CFF"/>
    <rect x="15" y="33" width="18" height="11" rx="3" fill="#5B6CFF"/>
    <rect class="dt" x="22.5" y="39" width="3" height="3" rx="1.5" fill="#3D4CD1"/>
    <rect x="35" y="20" width="5" height="8" rx="1.8" fill="#D9661C"/>
    <path class="sh" d="M18 11 H30 A7 7 0 0 1 37 18 V30 A7 7 0 0 1 30 37 H18 A7 7 0 0 1 11 30 V18 A7 7 0 0 1 18 11 Z" fill="#D9661C" transform="translate(0 1.4)"/>
    <path d="M18 11 H30 A7 7 0 0 1 37 18 V30 A7 7 0 0 1 30 37 H18 A7 7 0 0 1 11 30 V18 A7 7 0 0 1 18 11 Z" fill="#FF8A3D"/>
    <rect x="14.5" y="14.5" width="19" height="19" rx="4" fill="#FFE6D2"/>
    <path data-part="heart" d="M24 29 C20 26.2 18.5 24 18.5 22 A2.75 2.75 0 0 1 24 21 A2.75 2.75 0 0 1 29.5 22 C29.5 24 28 26.2 24 29 Z" fill="#FF8A3D"/>
    <rect class="hl" x="16.5" y="16" width="6" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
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
    <g data-part="watch">
    <rect x="15" y="4" width="18" height="11" rx="3"/>
    <rect x="15" y="33" width="18" height="11" rx="3"/>
    <rect class="ko dt" x="22.5" y="39" width="3" height="3" rx="1.5"/>
    <rect x="35" y="20" width="5" height="8" rx="1.8"/>
    <path class="gap" d="M18 11 H30 A7 7 0 0 1 37 18 V30 A7 7 0 0 1 30 37 H18 A7 7 0 0 1 11 30 V18 A7 7 0 0 1 18 11 Z"/>
    <path d="M18 11 H30 A7 7 0 0 1 37 18 V30 A7 7 0 0 1 30 37 H18 A7 7 0 0 1 11 30 V18 A7 7 0 0 1 18 11 Z"/>
    <rect class="ko" x="14.5" y="14.5" width="19" height="19" rx="4"/>
    <path data-part="heart" d="M24 29 C20 26.2 18.5 24 18.5 22 A2.75 2.75 0 0 1 24 21 A2.75 2.75 0 0 1 29.5 22 C29.5 24 28 26.2 24 29 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M30.67 35.93 A1.45 1.45 0 0 1 32.73 33.87 L35.33 36.47 A1.45 1.45 0 0 1 33.27 38.53 Z"/>
    <path class="ko" d="M35.37 38.48 A1.45 1.45 0 0 1 33.23 36.52 L38.43 30.82 A1.45 1.45 0 0 1 40.57 32.78 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="watch">
    <rect class="s a2" x="15" y="4" width="18" height="11" rx="3"/>
    <rect class="s a2" x="15" y="33" width="18" height="11" rx="3"/>
    <rect class="s" x="35" y="20" width="5" height="8" rx="1.8"/>
    <path class="s" d="M18 11 H30 A7 7 0 0 1 37 18 V30 A7 7 0 0 1 30 37 H18 A7 7 0 0 1 11 30 V18 A7 7 0 0 1 18 11 Z"/>
    <rect class="s lt" x="14.5" y="14.5" width="19" height="19" rx="4"/>
    <path data-part="heart" class="s" d="M24 29 C20 26.2 18.5 24 18.5 22 A2.75 2.75 0 0 1 24 21 A2.75 2.75 0 0 1 29.5 22 C29.5 24 28 26.2 24 29 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M31.7 34.9 L34.3 37.5 L39.5 31.8"/>
    </g>`,
  pen: { 3: [3.2, 6.6], 4: 0, 6: [0.2, 6.2] },
  parts: { base: null, watch: "base", heart: "watch", mark: null },
  motion: [
    { verb: "press", depth: 1.8, sfx: "beep", part: "base" },
    { verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150 },
  ],
};
