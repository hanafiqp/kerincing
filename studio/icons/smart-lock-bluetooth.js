// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "smart-lock-bluetooth", label: "Smart lock bluetooth", group: "Room & key actions", story: "Bolt turns, rune pulses", color: "#10B981", accent: "#3F9BFF", accent2: "#C9D2DE",
  body: "metal", size: 0.5,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M15 4 H27 A4 4 0 0 1 31 8 V40 A4 4 0 0 1 27 44 H15 A4 4 0 0 1 11 40 V8 A4 4 0 0 1 15 4 Z" fill="#0A8C61" transform="translate(0 1.8)"/>
    <path d="M15 4 H27 A4 4 0 0 1 31 8 V40 A4 4 0 0 1 27 44 H15 A4 4 0 0 1 11 40 V8 A4 4 0 0 1 15 4 Z" fill="#10B981"/>
    <g data-part="pad">
    <rect x="14.5" y="8.5" width="13" height="15" rx="2.5" fill="#DDF8EC"/>
    <rect data-part="padGlow" x="14.5" y="8.5" width="13" height="15" rx="2.5" fill="#FFE066" opacity="0"/>
    <circle class="dt" cx="18" cy="13" r="1.7" fill="#0A8C61"/>
    <circle class="dt" cx="24" cy="13" r="1.7" fill="#0A8C61"/>
    <circle class="dt" cx="18" cy="19" r="1.7" fill="#0A8C61"/>
    <circle class="dt" cx="24" cy="19" r="1.7" fill="#0A8C61"/>
    </g>
    <g data-part="lever">
    <path class="sh" d="M21 31 H40 A3.5 3.5 0 0 1 43.5 34.5 V37.5 A2.5 2.5 0 0 1 38.5 37.5 V37 H21 Z" fill="#93A0B3" transform="translate(0 1.2)"/>
    <path d="M21 31 H40 A3.5 3.5 0 0 1 43.5 34.5 V37.5 A2.5 2.5 0 0 1 38.5 37.5 V37 H21 Z" fill="#C9D2DE"/>
    <path class="sh" d="M19 28.5 H23 A3.5 3.5 0 0 1 26.5 32 V36 A3.5 3.5 0 0 1 23 39.5 H19 A3.5 3.5 0 0 1 15.5 36 V32 A3.5 3.5 0 0 1 19 28.5 Z" fill="#93A0B3" transform="translate(0 1.2)"/>
    <path d="M19 28.5 H23 A3.5 3.5 0 0 1 26.5 32 V36 A3.5 3.5 0 0 1 23 39.5 H19 A3.5 3.5 0 0 1 15.5 36 V32 A3.5 3.5 0 0 1 19 28.5 Z" fill="#C9D2DE"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#3378c9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#3F9BFF"/>
    <path d="M33.2 32.3 Q32.44 33.1 33.23 33.86 L36.11 36.61 Q36.31 36.8 36.5 36.61 L36.5 36.61 Q36.7 36.42 36.7 36.15 L36.7 33.05 Q36.7 32.78 36.5 32.59 L36.5 32.59 Q36.31 32.4 36.11 32.59 L33.23 35.34 Q32.44 36.1 33.2 36.9 L33.2 36.9 Q33.96 37.7 34.76 36.93 L38.92 32.95 Q39.49 32.4 38.92 31.85 L35.08 28.17 Q34.5 27.62 34.5 28.42 L34.5 40.78 Q34.5 41.58 35.08 41.03 L38.92 37.35 Q39.49 36.8 38.92 36.25 L34.76 32.27 Q33.96 31.5 33.2 32.3 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M15 4 H27 A4 4 0 0 1 31 8 V40 A4 4 0 0 1 27 44 H15 A4 4 0 0 1 11 40 V8 A4 4 0 0 1 15 4 Z"/>
    <g data-part="pad">
    <rect class="ko" x="14.5" y="8.5" width="13" height="15" rx="2.5"/>
    <rect data-part="padGlow" x="14.5" y="8.5" width="13" height="15" rx="2.5" opacity="0"/>
    <circle class="dt" cx="18" cy="13" r="1.7"/>
    <circle class="dt" cx="24" cy="13" r="1.7"/>
    <circle class="dt" cx="18" cy="19" r="1.7"/>
    <circle class="dt" cx="24" cy="19" r="1.7"/>
    </g>
    <g data-part="lever">
    <path class="gap" d="M21 31 H40 A3.5 3.5 0 0 1 43.5 34.5 V37.5 A2.5 2.5 0 0 1 38.5 37.5 V37 H21 Z"/>
    <path class="gap" d="M19 28.5 H23 A3.5 3.5 0 0 1 26.5 32 V36 A3.5 3.5 0 0 1 23 39.5 H19 A3.5 3.5 0 0 1 15.5 36 V32 A3.5 3.5 0 0 1 19 28.5 Z"/>
    <path d="M21 31 H40 A3.5 3.5 0 0 1 43.5 34.5 V37.5 A2.5 2.5 0 0 1 38.5 37.5 V37 H21 Z"/>
    <path d="M19 28.5 H23 A3.5 3.5 0 0 1 26.5 32 V36 A3.5 3.5 0 0 1 23 39.5 H19 A3.5 3.5 0 0 1 15.5 36 V32 A3.5 3.5 0 0 1 19 28.5 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M33.2 32.3 Q32.44 33.1 33.23 33.86 L36.11 36.61 Q36.31 36.8 36.5 36.61 L36.5 36.61 Q36.7 36.42 36.7 36.15 L36.7 33.05 Q36.7 32.78 36.5 32.59 L36.5 32.59 Q36.31 32.4 36.11 32.59 L33.23 35.34 Q32.44 36.1 33.2 36.9 L33.2 36.9 Q33.96 37.7 34.76 36.93 L38.92 32.95 Q39.49 32.4 38.92 31.85 L35.08 28.17 Q34.5 27.62 34.5 28.42 L34.5 40.78 Q34.5 41.58 35.08 41.03 L38.92 37.35 Q39.49 36.8 38.92 36.25 L34.76 32.27 Q33.96 31.5 33.2 32.3 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s" d="M15 4 H27 A4 4 0 0 1 31 8 V40 A4 4 0 0 1 27 44 H15 A4 4 0 0 1 11 40 V8 A4 4 0 0 1 15 4 Z"/>
    <g data-part="pad">
    <rect class="s lt" x="14.5" y="8.5" width="13" height="15" rx="2.5"/>
    <rect data-part="padGlow" class="lit" x="14.5" y="8.5" width="13" height="15" rx="2.5" opacity="0"/>
    <circle class="dot dt" cx="18" cy="13" r="1.4"/>
    <circle class="dot dt" cx="24" cy="13" r="1.4"/>
    <circle class="dot dt" cx="18" cy="19" r="1.4"/>
    <circle class="dot dt" cx="24" cy="19" r="1.4"/>
    </g>
    <g data-part="lever">
    <path class="s a2" d="M21 31 H40 A3.5 3.5 0 0 1 43.5 34.5 V37.5 A2.5 2.5 0 0 1 38.5 37.5 V37 H21 Z"/>
    <path class="s a2" d="M19 28.5 H23 A3.5 3.5 0 0 1 26.5 32 V36 A3.5 3.5 0 0 1 23 39.5 H19 A3.5 3.5 0 0 1 15.5 36 V32 A3.5 3.5 0 0 1 19 28.5 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M33.2 32.3 L37.9 36.8 L35.6 39 L35.6 30.2 L37.9 32.4 L33.2 36.9"/>
    </g>`,
  pen: { 0: [20, 7.4] },
  parts: { base: null, pad: "base", padGlow: "pad", lever: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.8, sfx: "latch", part: "base" },
    { part: "mark", verb: "pop", scale: 1.3, beats: 2, gap: 160, sfx: "connect", delay: 150 },
  ],
};
