// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "webcam-heart", label: "Webcam heart", group: "Device states", story: "Camera looks up, heart beats", color: "#06B6D4", accent: "#FF5C93",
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
    <path class="sh" d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z" fill="#c14979" transform="translate(0 1.1)"/>
    <path d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z" fill="#FF5C93"/>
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
    <path class="gap" d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z"/>
    <path d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z"/>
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
    <path class="s ac" d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z"/>
    </g>`,
  pen: { 1: "M34.7 39 L13.3 39", 2: [21.2, 6.7] },
  parts: { base: null, head: "base", led: "head", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "rec", part: "base" },
    { verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150 },
  ],
};
