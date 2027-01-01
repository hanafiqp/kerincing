// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "balcony", label: "Balcony", group: "Beds & views", story: "Coffee outside today", color: "#FF8A3D", accent: "#7CCBFF",
  body: "metal", size: 2,
  glass: { front: ["rail"], back: ["door"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="door">
    <path class="sh" d="M13 3 H35 A4 4 0 0 1 39 7 V26 A4 4 0 0 1 35 30 H13 A4 4 0 0 1 9 26 V7 A4 4 0 0 1 13 3 Z" fill="#609bc9" transform="translate(0 1.6)"/>
    <path d="M13 3 H35 A4 4 0 0 1 39 7 V26 A4 4 0 0 1 35 30 H13 A4 4 0 0 1 9 26 V7 A4 4 0 0 1 13 3 Z" fill="#7CCBFF"/>
    <path d="M24 4 L24 29" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="rail">
    <path class="sh" d="M4 29.5 A2.5 2.5 0 0 1 4 24.5 L44 24.5 A2.5 2.5 0 0 1 44 29.5 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M4 29.5 A2.5 2.5 0 0 1 4 24.5 L44 24.5 A2.5 2.5 0 0 1 44 29.5 Z" fill="#FF8A3D"/>
    <path class="sh" d="M4 45.3 A2.3 2.3 0 0 1 4 40.7 L44 40.7 A2.3 2.3 0 0 1 44 45.3 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M4 45.3 A2.3 2.3 0 0 1 4 40.7 L44 40.7 A2.3 2.3 0 0 1 44 45.3 Z" fill="#FF8A3D"/>
    <path class="sh" d="M7.1 28 A1.9 1.9 0 0 1 10.9 28 L10.9 42 A1.9 1.9 0 0 1 7.1 42 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M7.1 28 A1.9 1.9 0 0 1 10.9 28 L10.9 42 A1.9 1.9 0 0 1 7.1 42 Z" fill="#FF8A3D"/>
    <path class="sh" d="M17.1 28 A1.9 1.9 0 0 1 20.9 28 L20.9 42 A1.9 1.9 0 0 1 17.1 42 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M17.1 28 A1.9 1.9 0 0 1 20.9 28 L20.9 42 A1.9 1.9 0 0 1 17.1 42 Z" fill="#FF8A3D"/>
    <path class="sh" d="M27.1 28 A1.9 1.9 0 0 1 30.9 28 L30.9 42 A1.9 1.9 0 0 1 27.1 42 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M27.1 28 A1.9 1.9 0 0 1 30.9 28 L30.9 42 A1.9 1.9 0 0 1 27.1 42 Z" fill="#FF8A3D"/>
    <path class="sh" d="M37.1 28 A1.9 1.9 0 0 1 40.9 28 L40.9 42 A1.9 1.9 0 0 1 37.1 42 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M37.1 28 A1.9 1.9 0 0 1 40.9 28 L40.9 42 A1.9 1.9 0 0 1 37.1 42 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="door">
    <path class="gap" d="M13 3 H35 A4 4 0 0 1 39 7 V26 A4 4 0 0 1 35 30 H13 A4 4 0 0 1 9 26 V7 A4 4 0 0 1 13 3 Z"/>
    <path d="M13 3 H35 A4 4 0 0 1 39 7 V26 A4 4 0 0 1 35 30 H13 A4 4 0 0 1 9 26 V7 A4 4 0 0 1 13 3 Z"/>
    <path class="ko" d="M23.86 4 Q22.16 4 22.16 5.7 L22.16 27.3 Q22.16 29 23.86 29 L24.14 29 Q25.84 29 25.84 27.3 L25.84 5.7 Q25.84 4 24.14 4 Z"/>
    </g>
    <g data-part="rail">
    <path class="gap" d="M4 29.5 A2.5 2.5 0 0 1 4 24.5 L44 24.5 A2.5 2.5 0 0 1 44 29.5 Z"/>
    <path d="M4 29.5 A2.5 2.5 0 0 1 4 24.5 L44 24.5 A2.5 2.5 0 0 1 44 29.5 Z"/>
    <path class="gap" d="M4 45.3 A2.3 2.3 0 0 1 4 40.7 L44 40.7 A2.3 2.3 0 0 1 44 45.3 Z"/>
    <path d="M4 45.3 A2.3 2.3 0 0 1 4 40.7 L44 40.7 A2.3 2.3 0 0 1 44 45.3 Z"/>
    <path class="gap" d="M7.1 28 A1.9 1.9 0 0 1 10.9 28 L10.9 42 A1.9 1.9 0 0 1 7.1 42 Z"/>
    <path d="M7.1 28 A1.9 1.9 0 0 1 10.9 28 L10.9 42 A1.9 1.9 0 0 1 7.1 42 Z"/>
    <path class="gap" d="M17.1 28 A1.9 1.9 0 0 1 20.9 28 L20.9 42 A1.9 1.9 0 0 1 17.1 42 Z"/>
    <path d="M17.1 28 A1.9 1.9 0 0 1 20.9 28 L20.9 42 A1.9 1.9 0 0 1 17.1 42 Z"/>
    <path class="gap" d="M27.1 28 A1.9 1.9 0 0 1 30.9 28 L30.9 42 A1.9 1.9 0 0 1 27.1 42 Z"/>
    <path d="M27.1 28 A1.9 1.9 0 0 1 30.9 28 L30.9 42 A1.9 1.9 0 0 1 27.1 42 Z"/>
    <path class="gap" d="M37.1 28 A1.9 1.9 0 0 1 40.9 28 L40.9 42 A1.9 1.9 0 0 1 37.1 42 Z"/>
    <path d="M37.1 28 A1.9 1.9 0 0 1 40.9 28 L40.9 42 A1.9 1.9 0 0 1 37.1 42 Z"/>
    </g>`,
  line: `
    <g data-part="door">
    <path class="s ac" d="M13 3 H35 A4 4 0 0 1 39 7 V26 A4 4 0 0 1 35 30 H13 A4 4 0 0 1 9 26 V7 A4 4 0 0 1 13 3 Z"/>
    <path d="M24 4 L24 29"/>
    </g>
    <g data-part="rail">
    <path class="s" d="M4 29.5 A2.5 2.5 0 0 1 4 24.5 L44 24.5 A2.5 2.5 0 0 1 44 29.5 Z"/>
    <path class="s" d="M4 45.3 A2.3 2.3 0 0 1 4 40.7 L44 40.7 A2.3 2.3 0 0 1 44 45.3 Z"/>
    <path class="s" d="M7.1 28 A1.9 1.9 0 0 1 10.9 28 L10.9 42 A1.9 1.9 0 0 1 7.1 42 Z"/>
    <path class="s" d="M17.1 28 A1.9 1.9 0 0 1 20.9 28 L20.9 42 A1.9 1.9 0 0 1 17.1 42 Z"/>
    <path class="s" d="M27.1 28 A1.9 1.9 0 0 1 30.9 28 L30.9 42 A1.9 1.9 0 0 1 27.1 42 Z"/>
    <path class="s" d="M37.1 28 A1.9 1.9 0 0 1 40.9 28 L40.9 42 A1.9 1.9 0 0 1 37.1 42 Z"/>
    </g>`,
  pen: { 0: [29.6, 7.4], 2: "M3 27 L45 27", 3: "M3.2 43 L44.8 43", 4: "M9 27.6 L9 42.4", 5: "M19 27.6 L19 42.4", 6: "M29 27.6 L29 42.4", 7: "M39 27.6 L39 42.4" },
  parts: { door: null, rail: null },
  motion: [
    { verb: "press", part: "rail", depth: 1.6, sfx: "latch" },
  ],
};
