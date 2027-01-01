// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "aircon-settings", label: "Air conditioner settings", group: "Room & key actions", story: "Cool air blows, gear turns", color: "#2FB4D6", accent: "#B98CFF",
  body: "plastic", size: 1.4,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="air" opacity="0" fill="none" stroke="#2FB4D6" stroke-width="2.4" stroke-linecap="round">
    <path d="M14 36.5 C12 39 16 41 14 44"/>
    <path d="M24 36.5 C22 39 26 41 24 44"/>
    <path d="M34 36.5 C32 39 36 41 34 44"/>
    </g>
    <path class="sh" d="M8 8 H40 A4 4 0 0 1 44 12 V26 A4 4 0 0 1 40 30 H8 A4 4 0 0 1 4 26 V12 A4 4 0 0 1 8 8 Z" fill="#9FC3D3" transform="translate(0 1.5)"/>
    <path d="M8 8 H40 A4 4 0 0 1 44 12 V26 A4 4 0 0 1 40 30 H8 A4 4 0 0 1 4 26 V12 A4 4 0 0 1 8 8 Z" fill="#DDEFF6"/>
    <rect class="hl" x="9" y="10.5" width="14" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <path d="M11 24 H37 A2 2 0 0 1 39 26 V30 H9 V26 A2 2 0 0 1 11 24 Z" fill="#4F6577"/>
    <rect class="dt" x="9" y="16" width="10" height="1.6" rx=".8" fill="#9FC3D3"/>
    <circle cx="36" cy="16.8" r="1.8" fill="#9FC3D3"/>
    <circle data-part="ledOn" cx="36" cy="16.8" r="1.8" fill="#3DDC84" opacity="0"/>
    <path data-part="flap" d="M11 24 H37 A2 2 0 0 1 39 26 V30 H9 V26 A2 2 0 0 1 11 24 Z" fill="#C3DCE8"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z" fill="#B98CFF"/>
    <path d="M32.53 34.6 A3.07 3.07 0 1 0 38.67 34.6 A3.07 3.07 0 1 0 32.53 34.6 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="air" opacity="0">
    <rect x="12.8" y="35.3" width="8.9" height="2.4" rx="1.2" transform="rotate(90 14 36.5)"/>
    <rect x="22.8" y="35.3" width="8.9" height="2.4" rx="1.2" transform="rotate(90 24 36.5)"/>
    <rect x="32.8" y="35.3" width="8.9" height="2.4" rx="1.2" transform="rotate(90 34 36.5)"/>
    </g>
    <path d="M8 8 H40 A4 4 0 0 1 44 12 V26 A4 4 0 0 1 40 30 H8 A4 4 0 0 1 4 26 V12 A4 4 0 0 1 8 8 Z"/>
    <path class="ko" d="M11 24 H37 A2 2 0 0 1 39 26 V30 H9 V26 A2 2 0 0 1 11 24 Z"/>
    <circle class="ko" cx="36" cy="16.8" r="1.8"/>
    <circle data-part="ledOn" cx="36" cy="16.8" r="1.8" opacity="0"/>
    <g data-part="flap">
    <path class="gap" d="M11 24 H37 A2 2 0 0 1 39 26 V30 H9 V26 A2 2 0 0 1 11 24 Z"/>
    <path d="M11 24 H37 A2 2 0 0 1 39 26 V30 H9 V26 A2 2 0 0 1 11 24 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <path d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <path class="ko" d="M32.53 34.6 A3.07 3.07 0 1 0 38.67 34.6 A3.07 3.07 0 1 0 32.53 34.6 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="air" opacity="0">
    <path d="M14 36.5 C12 39 16 41 14 44"/>
    <path d="M24 36.5 C22 39 26 41 24 44"/>
    <path d="M34 36.5 C32 39 36 41 34 44"/>
    </g>
    <path class="s" d="M8 8 H40 A4 4 0 0 1 44 12 V26 A4 4 0 0 1 40 30 H8 A4 4 0 0 1 4 26 V12 A4 4 0 0 1 8 8 Z"/>
    <path d="M11 24 H37 A2 2 0 0 1 39 26 V30 H9 V26 A2 2 0 0 1 11 24 Z"/>
    <circle class="dot" cx="36" cy="16.8" r="1.6"/>
    <circle data-part="ledOn" class="s lt" cx="36" cy="16.8" r="2.4" opacity="0"/>
    <path data-part="flap" class="s" d="M11 24 H37 A2 2 0 0 1 39 26 V30 H9 V26 A2 2 0 0 1 11 24 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <circle class="s lt" cx="35.6" cy="34.6" r="2.88"/>
    </g>`,
  pen: { 3: [23, 7.4], 7: "M37.7 27 L10.3 27" },
  parts: { base: null, air: "base", ledOn: "base", flap: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, 1.6], hold: 50, sfx: "wind", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 900, sfx: "cog", delay: 150 },
  ],
};
