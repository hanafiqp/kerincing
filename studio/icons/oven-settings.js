// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "oven-settings", label: "Oven settings", group: "Kitchen & dining actions", story: "Oven is ready, gear turns", color: "#7F97D8", accent: "#B98CFF",
  body: "metal", size: 2.2,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <rect class="dt" x="9" y="42" width="5" height="2.5" rx="1" fill="#3D4B67"/>
    <rect class="dt" x="34" y="42" width="5" height="2.5" rx="1" fill="#3D4B67"/>
    <path class="sh" d="M9 5 H39 A3 3 0 0 1 42 8 V40 A2 2 0 0 1 40 42 H8 A2 2 0 0 1 6 40 V8 A3 3 0 0 1 9 5 Z" fill="#3D4B67" transform="translate(0 1.8)"/>
    <path d="M9 5 H39 A3 3 0 0 1 42 8 V40 A2 2 0 0 1 40 42 H8 A2 2 0 0 1 6 40 V8 A3 3 0 0 1 9 5 Z" fill="#5A6B8C"/>
    <circle class="dt" cx="22" cy="11.5" r="2.4" fill="#DCE4F2"/>
    <circle class="dt" cx="28.5" cy="11.5" r="2.4" fill="#DCE4F2"/>
    <rect class="dt" x="32.5" y="9.5" width="6" height="4" rx="1" fill="#262D3D"/>
    <rect class="dt" x="6" y="15.6" width="36" height="1.2" fill="#3D4B67"/>
    <path data-part="knob" d="M14 6.9 L16.3 9.2 A3.2 3.2 0 1 1 11.7 9.2 Z" fill="#DCE4F2"/>
    <rect x="12" y="18" width="24" height="3" rx="1.5" fill="#DCE4F2"/>
    <rect x="11" y="25" width="26" height="12" rx="2.5" fill="#262D3D"/>
    <rect data-part="heat" x="11" y="25" width="26" height="12" rx="2.5" fill="#FF8A3D" opacity="0"/>
    <rect class="dt" x="13.5" y="32" width="21" height="1.6" rx=".8" fill="#DCE4F2" opacity=".5"/>
    <rect class="hl" x="14" y="27.5" width="7" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z" fill="#B98CFF"/>
    <path d="M32.53 34.6 A3.07 3.07 0 1 0 38.67 34.6 A3.07 3.07 0 1 0 32.53 34.6 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <rect class="dt" x="9" y="42" width="5" height="2.5" rx="1"/>
    <rect class="dt" x="34" y="42" width="5" height="2.5" rx="1"/>
    <path d="M9 5 H39 A3 3 0 0 1 42 8 V40 A2 2 0 0 1 40 42 H8 A2 2 0 0 1 6 40 V8 A3 3 0 0 1 9 5 Z"/>
    <rect class="ko dt" x="6" y="15.2" width="36" height="1.6"/>
    <circle class="ko dt" cx="22" cy="11.5" r="2.4"/>
    <circle class="ko dt" cx="28.5" cy="11.5" r="2.4"/>
    <rect class="ko dt" x="32.5" y="9.5" width="6" height="4" rx="1"/>
    <path data-part="knob" class="ko" d="M14 6.9 L16.3 9.2 A3.2 3.2 0 1 1 11.7 9.2 Z"/>
    <rect class="ko" x="12" y="18" width="24" height="3" rx="1.5"/>
    <rect class="ko" x="11" y="25" width="26" height="12" rx="2.5"/>
    <rect data-part="heat" x="13.5" y="27.5" width="21" height="7" rx="1.5" opacity="0"/>
    <rect class="dt" x="13.5" y="31.5" width="21" height="1.6" rx=".8"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <path d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <path class="ko" d="M32.53 34.6 A3.07 3.07 0 1 0 38.67 34.6 A3.07 3.07 0 1 0 32.53 34.6 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s" d="M9 5 H39 A3 3 0 0 1 42 8 V40 A2 2 0 0 1 40 42 H8 A2 2 0 0 1 6 40 V8 A3 3 0 0 1 9 5 Z"/>
    <circle class="dot dt" cx="22" cy="11.5" r="1"/>
    <circle class="dot dt" cx="28.5" cy="11.5" r="1"/>
    <path class="dt" d="M33 11.5 H38"/>
    <path data-part="knob" class="s" d="M14 6.9 L16.3 9.2 A3.2 3.2 0 1 1 11.7 9.2 Z"/>
    <path d="M13 19.5 H35"/>
    <rect class="s lt" x="11" y="25" width="26" height="12" rx="3"/>
    <rect data-part="heat" class="lit" x="14" y="28" width="20" height="6" rx="1" opacity="0"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <circle class="s lt" cx="35.6" cy="34.6" r="2.88"/>
    </g>`,
  pen: { 0: [36.2, 7.4] },
  parts: { base: null, knob: "base", heat: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.6, sfx: "ping", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 900, sfx: "cog", delay: 150 },
  ],
};
