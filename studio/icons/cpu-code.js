// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cpu-code", label: "Cpu code", group: "Hardware", story: "Chip clicks, brackets type", color: "#22B07D", accent: "#B98CFF",
  body: "metal", size: 0.3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="chip">
    <g fill="#F2B33D">
    <rect x="14.4" y="4" width="3.2" height="40" rx="1.6"/>
    <rect x="4" y="14.4" width="40" height="3.2" rx="1.6"/>
    <rect x="22.4" y="4" width="3.2" height="40" rx="1.6"/>
    <rect x="4" y="22.4" width="40" height="3.2" rx="1.6"/>
    <rect x="30.4" y="4" width="3.2" height="40" rx="1.6"/>
    <rect x="4" y="30.4" width="40" height="3.2" rx="1.6"/>
    </g>
    <path class="sh" d="M14 9 H34 A5 5 0 0 1 39 14 V34 A5 5 0 0 1 34 39 H14 A5 5 0 0 1 9 34 V14 A5 5 0 0 1 14 9 Z" fill="#14805A" transform="translate(0 1.6)"/>
    <path d="M14 9 H34 A5 5 0 0 1 39 14 V34 A5 5 0 0 1 34 39 H14 A5 5 0 0 1 9 34 V14 A5 5 0 0 1 14 9 Z" fill="#22B07D"/>
    <rect x="16" y="16" width="16" height="16" rx="2.5" fill="#D8F7EA"/>
    <rect data-part="glow" x="16" y="16" width="16" height="16" rx="2.5" fill="#FFD65C" opacity="0"/>
    <circle class="dt" cx="13.6" cy="34.4" r="1.4" fill="#D8F7EA"/>
    <rect class="hl" x="14" y="11.2" width="9" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#B98CFF"/>
    <path d="M32.66 30.69 A1.45 1.45 0 0 1 34.74 32.71 L31.94 35.61 A1.45 1.45 0 0 1 29.86 33.59 Z" fill="#fff"/>
    <path d="M29.86 35.61 A1.45 1.45 0 0 1 31.94 33.59 L34.74 36.49 A1.45 1.45 0 0 1 32.66 38.51 Z" fill="#fff"/>
    <path d="M36.46 32.71 A1.45 1.45 0 0 1 38.54 30.69 L41.34 33.59 A1.45 1.45 0 0 1 39.26 35.61 Z" fill="#fff"/>
    <path d="M39.26 33.59 A1.45 1.45 0 0 1 41.34 35.61 L38.54 38.51 A1.45 1.45 0 0 1 36.46 36.49 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="chip">
    <g>
    <rect x="14.4" y="4" width="3.2" height="40" rx="1.6"/>
    <rect x="4" y="14.4" width="40" height="3.2" rx="1.6"/>
    <rect x="22.4" y="4" width="3.2" height="40" rx="1.6"/>
    <rect x="4" y="22.4" width="40" height="3.2" rx="1.6"/>
    <rect x="30.4" y="4" width="3.2" height="40" rx="1.6"/>
    <rect x="4" y="30.4" width="40" height="3.2" rx="1.6"/>
    </g>
    <path d="M14 9 H34 A5 5 0 0 1 39 14 V34 A5 5 0 0 1 34 39 H14 A5 5 0 0 1 9 34 V14 A5 5 0 0 1 14 9 Z"/>
    <rect class="ko" x="16" y="16" width="16" height="16" rx="2.5"/>
    <rect data-part="glow" x="19" y="19" width="10" height="10" rx="2" opacity="0"/>
    <circle class="ko dt" cx="13.6" cy="34.4" r="1.4"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M32.66 30.69 A1.45 1.45 0 0 1 34.74 32.71 L31.94 35.61 A1.45 1.45 0 0 1 29.86 33.59 Z"/>
    <path class="ko" d="M29.86 35.61 A1.45 1.45 0 0 1 31.94 33.59 L34.74 36.49 A1.45 1.45 0 0 1 32.66 38.51 Z"/>
    <path class="ko" d="M36.46 32.71 A1.45 1.45 0 0 1 38.54 30.69 L41.34 33.59 A1.45 1.45 0 0 1 39.26 35.61 Z"/>
    <path class="ko" d="M39.26 33.59 A1.45 1.45 0 0 1 41.34 35.61 L38.54 38.51 A1.45 1.45 0 0 1 36.46 36.49 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="chip">
    <path d="M16 4.5 V9 M16 39 V43.5 M4.5 16 H9 M39 16 H43.5 M24 4.5 V9 M24 39 V43.5 M4.5 24 H9 M39 24 H43.5 M32 4.5 V9 M32 39 V43.5 M4.5 32 H9 M39 32 H43.5"/>
    <path class="s" d="M14 9 H34 A5 5 0 0 1 39 14 V34 A5 5 0 0 1 34 39 H14 A5 5 0 0 1 9 34 V14 A5 5 0 0 1 14 9 Z"/>
    <rect class="s lt" x="16" y="16" width="16" height="16" rx="2.5"/>
    <rect data-part="glow" class="lit" x="17" y="17" width="14" height="14" rx="1.8" opacity="0"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M33.7 31.7 L30.9 34.6 L33.7 37.5 M37.5 31.7 L40.3 34.6 L37.5 37.5"/>
    </g>`,
  pen: { 2: [3.2, 6.2], 4: [2.6, 6.2] },
  parts: { base: null, chip: "base", glow: "chip", mark: null },
  motion: [
    { verb: "press", depth: 1.4, sfx: "click", part: "base" },
    { verb: "pop", part: "mark", scale: 1.18, sfx: "pair", beats: 2, gap: 190, delay: 150 },
  ],
};
