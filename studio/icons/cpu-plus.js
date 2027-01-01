// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cpu-plus", label: "CPU plus", group: "Hardware", story: "Chip clicks, plus spins in", color: "#22B07D", accent: "#5B7CFF",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#5B7CFF"/>
    <path d="M31.7 36.05 A1.45 1.45 0 0 1 31.7 33.15 L39.5 33.15 A1.45 1.45 0 0 1 39.5 36.05 Z" fill="#fff"/>
    <path d="M34.15 30.7 A1.45 1.45 0 0 1 37.05 30.7 L37.05 38.5 A1.45 1.45 0 0 1 34.15 38.5 Z" fill="#fff"/>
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
    <path class="ko" d="M31.7 36.05 A1.45 1.45 0 0 1 31.7 33.15 L39.5 33.15 A1.45 1.45 0 0 1 39.5 36.05 Z"/>
    <path class="ko" d="M34.15 30.7 A1.45 1.45 0 0 1 37.05 30.7 L37.05 38.5 A1.45 1.45 0 0 1 34.15 38.5 Z"/>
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
    <path d="M31.7 34.6 L39.5 34.6 M35.6 30.7 L35.6 38.5"/>
    </g>`,
  pen: { 2: [3.2, 6.2], 4: [3.8, 6.2] },
  parts: { base: null, chip: "base", glow: "chip", mark: null },
  motion: [
    { verb: "press", depth: 1.4, sfx: "click", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 520, sfx: "add", delay: 150 },
  ],
};
