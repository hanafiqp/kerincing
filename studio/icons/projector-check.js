// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "projector-check", label: "Projector check", group: "Device states", story: "Lamp warms up, check lands", color: "#6366F1", accent: "#2FC274",
  body: "plastic", size: 0.9,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <rect data-part="knob" x="9" y="12.5" width="7" height="5" rx="1.6" fill="#4447C9"/>
    <rect class="dt" x="8" y="35" width="4" height="3" rx="1" fill="#4447C9"/>
    <rect class="dt" x="32" y="35" width="4" height="3" rx="1" fill="#4447C9"/>
    <path class="sh" d="M9 16 H35 A5 5 0 0 1 40 21 V31 A5 5 0 0 1 35 36 H9 A5 5 0 0 1 4 31 V21 A5 5 0 0 1 9 16 Z" fill="#4447C9" transform="translate(0 1.6)"/>
    <path d="M9 16 H35 A5 5 0 0 1 40 21 V31 A5 5 0 0 1 35 36 H9 A5 5 0 0 1 4 31 V21 A5 5 0 0 1 9 16 Z" fill="#6366F1"/>
    <rect class="dt" x="9" y="22" width="1.8" height="8" rx=".9" fill="#4447C9"/>
    <rect class="dt" x="13" y="22" width="1.8" height="8" rx=".9" fill="#4447C9"/>
    <path data-part="beam" d="M30 22 L46 15 V37 L30 30 Z" fill="#FFF1A8" opacity="0"/>
    <circle cx="29" cy="26" r="7" fill="#E0E1FF"/>
    <circle cx="29" cy="26" r="3" fill="#4447C9"/>
    <rect class="hl" x="8" y="18" width="8" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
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
    <rect data-part="knob" x="9" y="12.5" width="7" height="5" rx="1.6"/>
    <path d="M9 16 H35 A5 5 0 0 1 40 21 V31 A5 5 0 0 1 35 36 H9 A5 5 0 0 1 4 31 V21 A5 5 0 0 1 9 16 Z"/>
    <rect class="ko dt" x="9" y="22" width="1.8" height="8" rx=".9"/>
    <rect class="ko dt" x="13" y="22" width="1.8" height="8" rx=".9"/>
    <g data-part="beam" opacity="0">
    <rect x="37.426889002637544" y="18.15" width="9.146221994724904" height="2.2" rx="1.1" transform="rotate(-30.26 42 19.25)"/>
    <rect x="38.4" y="24.9" width="8.7" height="2.2" rx="1.1" transform="rotate(0.00 42.75 26)"/>
    <rect x="37.426889002637544" y="31.65" width="9.146221994724904" height="2.2" rx="1.1" transform="rotate(30.26 42 32.75)"/>
    </g>
    <circle class="ko" cx="29" cy="26" r="7"/>
    <circle cx="29" cy="26" r="3"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M30.67 35.93 A1.45 1.45 0 0 1 32.73 33.87 L35.33 36.47 A1.45 1.45 0 0 1 33.27 38.53 Z"/>
    <path class="ko" d="M35.37 38.48 A1.45 1.45 0 0 1 33.23 36.52 L38.43 30.82 A1.45 1.45 0 0 1 40.57 32.78 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <rect data-part="knob" class="s" x="9" y="12.5" width="7" height="5" rx="1.6"/>
    <path class="s" d="M9 16 H35 A5 5 0 0 1 40 21 V31 A5 5 0 0 1 35 36 H9 A5 5 0 0 1 4 31 V21 A5 5 0 0 1 9 16 Z"/>
    <path class="dt" d="M10 23 V29 M14 23 V29"/>
    <path data-part="beam" class="lit" d="M30 22 L46 15 V37 L30 30 Z" opacity="0"/>
    <circle class="s lt" cx="29" cy="26" r="7"/>
    <circle class="s" cx="29" cy="26" r="3"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M31.7 34.9 L34.3 37.5 L39.5 31.8"/>
    </g>`,
  pen: { 1: [67.4, 7.2], 6: [0.2, 6.2] },
  parts: { base: null, knob: "base", beam: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.6, sfx: "hum", part: "base" },
    { verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150 },
  ],
};
