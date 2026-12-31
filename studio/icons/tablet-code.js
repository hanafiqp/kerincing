// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tablet-code", label: "Tablet code", group: "Screens", story: "Tablet tilts, brackets type", color: "#14B8A6", accent: "#B98CFF", accent2: "#FFC940",
  body: "glass", size: 0.8,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M8 9 H40 A4 4 0 0 1 44 13 V35 A4 4 0 0 1 40 39 H8 A4 4 0 0 1 4 35 V13 A4 4 0 0 1 8 9 Z" fill="#0E8C7E" transform="translate(0 1.6)"/>
    <path d="M8 9 H40 A4 4 0 0 1 44 13 V35 A4 4 0 0 1 40 39 H8 A4 4 0 0 1 4 35 V13 A4 4 0 0 1 8 9 Z" fill="#14B8A6"/>
    <rect x="8" y="13" width="32" height="22" rx="2.5" fill="#D2F5EF"/>
    <circle class="dt" cx="6" cy="24" r=".9" fill="#0E8C7E"/>
    <rect data-part="app1" fill="#FFC940" x="10.5" y="20.5" width="7" height="7" rx="2" opacity="0"/>
    <rect data-part="app2" fill="#FFC940" x="20.5" y="20.5" width="7" height="7" rx="2" opacity="0"/>
    <rect data-part="app3" fill="#FFC940" x="30.5" y="20.5" width="7" height="7" rx="2" opacity="0"/>
    <rect class="hl" x="10" y="15" width="8" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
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
    <path d="M8 9 H40 A4 4 0 0 1 44 13 V35 A4 4 0 0 1 40 39 H8 A4 4 0 0 1 4 35 V13 A4 4 0 0 1 8 9 Z"/>
    <rect class="ko" x="8" y="13" width="32" height="22" rx="2.5"/>
    <circle class="ko dt" cx="6" cy="24" r=".9"/>
    <rect data-part="app1" x="10.5" y="20.5" width="7" height="7" rx="2" opacity="0"/>
    <rect data-part="app2" x="20.5" y="20.5" width="7" height="7" rx="2" opacity="0"/>
    <rect data-part="app3" x="30.5" y="20.5" width="7" height="7" rx="2" opacity="0"/>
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
    <path class="s" d="M8 9 H40 A4 4 0 0 1 44 13 V35 A4 4 0 0 1 40 39 H8 A4 4 0 0 1 4 35 V13 A4 4 0 0 1 8 9 Z"/>
    <rect class="s lt" x="8" y="13" width="32" height="22" rx="2.5"/>
    <rect data-part="app1" class="s a2" x="10.5" y="20.5" width="7" height="7" rx="2" opacity="0"/>
    <rect data-part="app2" class="s a2" x="20.5" y="20.5" width="7" height="7" rx="2" opacity="0"/>
    <rect data-part="app3" class="s a2" x="30.5" y="20.5" width="7" height="7" rx="2" opacity="0"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M33.7 31.7 L30.9 34.6 L33.7 37.5 M37.5 31.7 L40.3 34.6 L37.5 37.5"/>
    </g>`,
  pen: { 0: [39.8, 7.4], 1: 0 },
  parts: { base: null, app1: "base", app2: "base", app3: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "click", part: "base" },
    { verb: "pop", part: "mark", scale: 1.18, sfx: "pair", beats: 2, gap: 190, delay: 150 },
  ],
};
