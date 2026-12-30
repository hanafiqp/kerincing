// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mouse-bluetooth", label: "Mouse bluetooth", group: "Device actions", story: "Mouse clicks, rune pulses", color: "#4ADBA6", accent: "#3F9BFF",
  body: "plastic", size: 0.5,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M24 5 C31.5 5 36 10.5 36 19 V31 C36 39 31 44 24 44 C17 44 12 39 12 31 V19 C12 10.5 16.5 5 24 5 Z" fill="#22B07E" transform="translate(0 2)"/>
    <path d="M24 5 C31.5 5 36 10.5 36 19 V31 C36 39 31 44 24 44 C17 44 12 39 12 31 V19 C12 10.5 16.5 5 24 5 Z" fill="#4ADBA6"/>
    <path class="dt" d="M24 5 V10 M24 19 V23.5 M13 23.5 H35" fill="none" stroke="#22B07E" stroke-width="1.6" stroke-linecap="round"/>
    <g data-part="left">
    <path d="M21 7 C16.5 7.6 13.8 11.5 13.8 19 V20 A2 2 0 0 0 15.8 22 H19 A2 2 0 0 0 21 20 Z" fill="#4ADBA6"/>
    <path data-part="leftGlow" d="M21 7 C16.5 7.6 13.8 11.5 13.8 19 V20 A2 2 0 0 0 15.8 22 H19 A2 2 0 0 0 21 20 Z" fill="#38BDF8" opacity="0"/>
    </g>
    <rect class="sh" x="21.5" y="10" width="5" height="9.5" rx="2.5" fill="#22B07E"/>
    <rect data-part="wheel" x="22" y="10.5" width="4" height="8" rx="2" fill="#38BDF8"/>
    <rect class="hl" x="27.5" y="9" width="5" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#3378c9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#3F9BFF"/>
    <path d="M33.2 32.3 Q32.44 33.1 33.23 33.86 L36.11 36.61 Q36.31 36.8 36.5 36.61 L36.5 36.61 Q36.7 36.42 36.7 36.15 L36.7 33.05 Q36.7 32.78 36.5 32.59 L36.5 32.59 Q36.31 32.4 36.11 32.59 L33.23 35.34 Q32.44 36.1 33.2 36.9 L33.2 36.9 Q33.96 37.7 34.76 36.93 L38.92 32.95 Q39.49 32.4 38.92 31.85 L35.08 28.17 Q34.5 27.62 34.5 28.42 L34.5 40.78 Q34.5 41.58 35.08 41.03 L38.92 37.35 Q39.49 36.8 38.92 36.25 L34.76 32.27 Q33.96 31.5 33.2 32.3 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M24 5 C31.5 5 36 10.5 36 19 V31 C36 39 31 44 24 44 C17 44 12 39 12 31 V19 C12 10.5 16.5 5 24 5 Z"/>
    <rect class="ko dt" x="24" y="21.8" width="12" height="1.4" rx=".7"/>
    <g data-part="left">
    <path class="gap" d="M23 5 C16.5 5.3 12 10.5 12 19 V22.5 H23 Z"/>
    <path d="M23 5 C16.5 5.3 12 10.5 12 19 V22.5 H23 Z"/>
    <path data-part="leftGlow" class="lit" d="M21 7 C16.5 7.6 13.8 11.5 13.8 19 V20 A2 2 0 0 0 15.8 22 H19 A2 2 0 0 0 21 20 Z" opacity="0"/>
    </g>
    <g data-part="wheel">
    <rect class="gap" x="22" y="10.5" width="4" height="8" rx="2"/>
    <rect x="22" y="10.5" width="4" height="8" rx="2"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M33.2 32.3 Q32.44 33.1 33.23 33.86 L36.11 36.61 Q36.31 36.8 36.5 36.61 L36.5 36.61 Q36.7 36.42 36.7 36.15 L36.7 33.05 Q36.7 32.78 36.5 32.59 L36.5 32.59 Q36.31 32.4 36.11 32.59 L33.23 35.34 Q32.44 36.1 33.2 36.9 L33.2 36.9 Q33.96 37.7 34.76 36.93 L38.92 32.95 Q39.49 32.4 38.92 31.85 L35.08 28.17 Q34.5 27.62 34.5 28.42 L34.5 40.78 Q34.5 41.58 35.08 41.03 L38.92 37.35 Q39.49 36.8 38.92 36.25 L34.76 32.27 Q33.96 31.5 33.2 32.3 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s" d="M24 5 C31.5 5 36 10.5 36 19 V31 C36 39 31 44 24 44 C17 44 12 39 12 31 V19 C12 10.5 16.5 5 24 5 Z"/>
    <path d="M24 23 H35.6"/>
    <g data-part="left">
    <path d="M24 20.5 V23 H12.4"/>
    <path data-part="leftGlow" class="lit" d="M21 7 C16.5 7.6 13.8 11.5 13.8 19 V20 A2 2 0 0 0 15.8 22 H19 A2 2 0 0 0 21 20 Z" opacity="0"/>
    </g>
    <rect data-part="wheel" class="s lt" x="22" y="10.5" width="4" height="8" rx="2"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M33.2 32.3 L37.9 36.8 L35.6 39 L35.6 30.2 L37.9 32.4 L33.2 36.9"/>
    </g>`,
  pen: { 0: [10.4, 7.3], 4: "M24 11.8 L24 17.2" },
  parts: { base: null, left: "base", leftGlow: "left", wheel: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.6, sfx: "click", part: "base" },
    { part: "mark", verb: "pop", scale: 1.3, beats: 2, gap: 160, sfx: "connect", delay: 150 },
  ],
};
