// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "webcam-settings", label: "Webcam settings", group: "Device states", story: "Camera looks up, gear turns", color: "#06B6D4", accent: "#B98CFF",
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
    <path class="sh" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z" fill="#B98CFF"/>
    <path d="M32.53 34.6 A3.07 3.07 0 1 0 38.67 34.6 A3.07 3.07 0 1 0 32.53 34.6 Z" fill="#fff"/>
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
    <path class="gap" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <path d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <path class="ko" d="M32.53 34.6 A3.07 3.07 0 1 0 38.67 34.6 A3.07 3.07 0 1 0 32.53 34.6 Z"/>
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
    <path class="s ac" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <circle class="s lt" cx="35.6" cy="34.6" r="2.88"/>
    </g>`,
  pen: { 1: "M34.7 39 L13.3 39", 2: [21.2, 6.7] },
  parts: { base: null, head: "base", led: "head", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "rec", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 900, sfx: "cog", delay: 150 },
  ],
};
