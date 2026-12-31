// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "car-user", label: "Car user", group: "Rides", story: "Car idles, face nods", color: "#E5484D", accent: "#20C997",
  body: "metal", size: 2,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M4 26 A4 4 0 0 1 8 22 H10.5 L15 14 A3.5 3.5 0 0 1 18 12.5 H30 A3.5 3.5 0 0 1 32.8 13.9 L38 21.5 L41 22.3 A4 4 0 0 1 44 26.2 V32 A2 2 0 0 1 42 34 H41.5 A7.5 7.5 0 0 0 26.5 34 H21.5 A7.5 7.5 0 0 0 6.5 34 H6 A2 2 0 0 1 4 32 Z" fill="#B42A32" transform="translate(0 1.5)"/>
    <path d="M4 26 A4 4 0 0 1 8 22 H10.5 L15 14 A3.5 3.5 0 0 1 18 12.5 H30 A3.5 3.5 0 0 1 32.8 13.9 L38 21.5 L41 22.3 A4 4 0 0 1 44 26.2 V32 A2 2 0 0 1 42 34 H41.5 A7.5 7.5 0 0 0 26.5 34 H21.5 A7.5 7.5 0 0 0 6.5 34 H6 A2 2 0 0 1 4 32 Z" fill="#E5484D"/>
    <path d="M18 20.5 L20.2 16.7 A1.5 1.5 0 0 1 21.5 16 H29.4 A1.5 1.5 0 0 1 30.6 16.6 L33.3 20.5 Z" fill="#FFD5D6"/>
    <rect class="dt" x="25" y="16" width="1.8" height="4.5" fill="#E5484D"/>
    <rect class="dt" x="20" y="25" width="4" height="1.6" rx=".8" fill="#B42A32"/>
    <rect class="hl" x="8" y="24.5" width="8" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <rect class="dt" x="39.5" y="24.6" width="3.5" height="3" rx="1.2" fill="#FFE6A3"/>
    <rect data-part="lamp" x="39.5" y="24.6" width="3.5" height="3" rx="1.2" fill="#FFD23F" opacity="0"/>
    <g data-part="wheelB">
    <circle cx="14" cy="34" r="4.5" fill="#3A3F4B"/>
    <rect class="dt" x="13.2" y="31" width="1.6" height="6" rx=".8" fill="#FFD5D6"/>
    <rect class="dt" x="11" y="33.2" width="6" height="1.6" rx=".8" fill="#FFD5D6"/>
    </g>
    <g data-part="wheelF">
    <circle cx="34" cy="34" r="4.5" fill="#3A3F4B"/>
    <rect class="dt" x="33.2" y="31" width="1.6" height="6" rx=".8" fill="#FFD5D6"/>
    <rect class="dt" x="31" y="33.2" width="6" height="1.6" rx=".8" fill="#FFD5D6"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#20C997"/>
    <g data-part="face">
    <path class="sh" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#20C997"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M4 26 A4 4 0 0 1 8 22 H10.5 L15 14 A3.5 3.5 0 0 1 18 12.5 H30 A3.5 3.5 0 0 1 32.8 13.9 L38 21.5 L41 22.3 A4 4 0 0 1 44 26.2 V32 A2 2 0 0 1 42 34 H41.5 A7.5 7.5 0 0 0 26.5 34 H21.5 A7.5 7.5 0 0 0 6.5 34 H6 A2 2 0 0 1 4 32 Z"/>
    <path class="ko" d="M17.2 21.5 L19.8 16.3 A1.5 1.5 0 0 1 21.1 15.5 H29.6 A1.5 1.5 0 0 1 30.8 16.1 L34.3 21.5 Z"/>
    <rect class="dt" x="25" y="15.5" width="1.8" height="6"/>
    <rect class="ko dt" x="39.5" y="24.6" width="3.5" height="3" rx="1.2"/>
    <rect data-part="lamp" class="lit" x="39" y="24.2" width="4" height="3.8" rx="1.4" opacity="0"/>
    <g data-part="wheelB">
    <circle cx="14" cy="34" r="4.5"/>
    <circle class="ko" cx="14" cy="34" r="1.6"/>
    <rect class="ko dt" x="13.3" y="29.5" width="1.4" height="2.4"/>
    </g>
    <g data-part="wheelF">
    <circle cx="34" cy="34" r="4.5"/>
    <circle class="ko" cx="34" cy="34" r="1.6"/>
    <rect class="ko dt" x="33.3" y="29.5" width="1.4" height="2.4"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="gap" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s" d="M4 26 A4 4 0 0 1 8 22 H10.5 L15 14 A3.5 3.5 0 0 1 18 12.5 H30 A3.5 3.5 0 0 1 32.8 13.9 L38 21.5 L41 22.3 A4 4 0 0 1 44 26.2 V32 A3 3 0 0 1 41 35 H7 A3 3 0 0 1 4 32 Z"/>
    <path class="s lt" d="M17.2 21.5 L19.8 16.3 A1.5 1.5 0 0 1 21.1 15.5 H29.6 A1.5 1.5 0 0 1 30.8 16.1 L34.3 21.5 Z"/>
    <circle class="dot" cx="40.5" cy="26" r="1"/>
    <circle data-part="lamp" class="lit" cx="40.5" cy="26" r="2.2" opacity="0"/>
    <g data-part="wheelB">
    <circle class="s lt" cx="14" cy="34" r="5"/>
    <path d="M14 31 V32.5"/>
    </g>
    <g data-part="wheelF">
    <circle class="s lt" cx="34" cy="34" r="5"/>
    <path d="M34 31 V32.5"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  pen: { 0: [24.2, 7.4], 1: "M33 18.5 L18.5 18.5" },
  parts: { base: null, lamp: "base", wheelB: "base", wheelF: "base", mark: null, face: "mark" },
  motion: [
    { verb: "slide", by: [-2.4, 0], hold: 50, sfx: "engine", part: "base" },
    { verb: "ring", part: "face", pivot: [35.6, 34.6], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
