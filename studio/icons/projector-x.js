// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "projector-x", label: "Projector x", group: "Device states", story: "Lamp warms up, x shakes no", color: "#6366F1", accent: "#FF5263",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FF5263"/>
    <path d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z" fill="#fff"/>
    <path d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z" fill="#fff"/>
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
    <path class="ko" d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z"/>
    <path class="ko" d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z"/>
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
    <path d="M32.7 31.7 L38.5 37.5 M38.5 31.7 L32.7 37.5"/>
    </g>`,
  pen: { 1: [67.4, 7.2], 6: [0.2, 6.2] },
  parts: { base: null, knob: "base", beam: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.6, sfx: "hum", part: "base" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
