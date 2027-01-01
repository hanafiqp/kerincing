// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "webcam-warning", label: "Webcam warning", group: "Device states", story: "Camera looks up, warning wobbles", color: "#06B6D4", accent: "#FFC83D",
  body: "plastic", size: 0.3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <rect x="21" y="25" width="6" height="12" fill="#0890A8"/>
    <path class="sh" d="M15 36 H33 A3 3 0 0 1 33 42 H15 A3 3 0 0 1 15 36 Z" fill="#0890A8" transform="translate(0 1.2)"/>
    <path d="M15 36 H33 A3 3 0 0 1 33 42 H15 A3 3 0 0 1 15 36 Z" fill="#06B6D4"/>
    <g data-part="head">
    <path class="sh" d="M16 8 H32 A10 10 0 0 1 32 28 H16 A10 10 0 0 1 16 8 Z" fill="#0890A8" transform="translate(0 1.6)"/>
    <path d="M16 8 H32 A10 10 0 0 1 32 28 H16 A10 10 0 0 1 16 8 Z" fill="#06B6D4"/>
    <circle cx="24" cy="18" r="6.5" fill="#D3F6FC"/>
    <circle cx="24" cy="18" r="2.8" fill="#0890A8"/>
    <circle class="dt" cx="12.5" cy="18" r="1.2" fill="#0890A8"/>
    <circle cx="35.5" cy="18" r="1.6" fill="#0890A8"/>
    <circle data-part="led" cx="35.5" cy="18" r="2.2" fill="#7CFF8A" opacity="0"/>
    <rect class="hl" x="15" y="10" width="6" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FFC83D"/>
    <path d="M34.15 30.4 A1.45 1.45 0 0 1 37.05 30.4 L37.05 35.3 A1.45 1.45 0 0 1 34.15 35.3 Z" fill="#fff"/>
    <path d="M33.92 38.6 A1.68 1.68 0 1 0 37.28 38.6 A1.68 1.68 0 1 0 33.92 38.6 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <rect x="21" y="25" width="6" height="12"/>
    <rect x="12" y="36" width="24" height="6" rx="3"/>
    <g data-part="head">
    <path class="gap" d="M16 8 H32 A10 10 0 0 1 32 28 H16 A10 10 0 0 1 16 8 Z"/>
    <path d="M16 8 H32 A10 10 0 0 1 32 28 H16 A10 10 0 0 1 16 8 Z"/>
    <circle class="ko" cx="24" cy="18" r="6.5"/>
    <circle cx="24" cy="18" r="2.8"/>
    <circle class="ko dt" cx="12.5" cy="18" r="1.2"/>
    <circle class="ko" cx="35.5" cy="18" r="1.6"/>
    <circle data-part="led" cx="35.5" cy="18" r="2.4" opacity="0"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M34.15 30.4 A1.45 1.45 0 0 1 37.05 30.4 L37.05 35.3 A1.45 1.45 0 0 1 34.15 35.3 Z"/>
    <path class="ko" d="M33.92 38.6 A1.68 1.68 0 1 0 37.28 38.6 A1.68 1.68 0 1 0 33.92 38.6 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <rect class="s" x="21" y="25" width="6" height="12"/>
    <rect class="s" x="12" y="36" width="24" height="6" rx="3"/>
    <g data-part="head">
    <path class="s" d="M16 8 H32 A10 10 0 0 1 32 28 H16 A10 10 0 0 1 16 8 Z"/>
    <circle class="s lt" cx="24" cy="18" r="6.5"/>
    <circle class="s" cx="24" cy="18" r="2.8"/>
    <circle class="dot" cx="35.5" cy="18" r="1.4"/>
    <circle data-part="led" class="lit" cx="35.5" cy="18" r="2.4" opacity="0"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M35.6 30.4 L35.6 35.3"/>
    <circle class="dot" cx="35.6" cy="38.6" r="1.4"/>
    </g>`,
  pen: { 1: "M34.7 39 L13.3 39", 2: [21.2, 6.7], 7: [0.2, 6.2] },
  parts: { base: null, head: "base", led: "head", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "rec", part: "base" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150 },
  ],
};
