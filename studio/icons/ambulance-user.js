// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ambulance-user", label: "Ambulance user", group: "Care actions", story: "Siren sounds, face nods", color: "#FF5D73", accent: "#20C997",
  body: "metal", size: 3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path d="M14.5 9.5 V7 A2.5 2.5 0 0 1 17 4.5 H20 A2.5 2.5 0 0 1 22.5 7 V9.5 Z" fill="#5BA8FF"/>
    <path data-part="beam" d="M14.5 9.5 V7 A2.5 2.5 0 0 1 17 4.5 H20 A2.5 2.5 0 0 1 22.5 7 V9.5 Z" fill="#BFE0FF" opacity="0"/>
    <path class="sh" d="M4 12 A3 3 0 0 1 7 9 H28 A3 3 0 0 1 31 12 V16 H36.3 A2.5 2.5 0 0 1 38.4 17.1 L43.2 24.6 A3 3 0 0 1 44 26.6 V31 A2 2 0 0 1 42 33 H6 A2 2 0 0 1 4 31 Z" fill="#D93A52" transform="translate(0 1.5)"/>
    <path d="M4 12 A3 3 0 0 1 7 9 H28 A3 3 0 0 1 31 12 V16 H36.3 A2.5 2.5 0 0 1 38.4 17.1 L43.2 24.6 A3 3 0 0 1 44 26.6 V31 A2 2 0 0 1 42 33 H6 A2 2 0 0 1 4 31 Z" fill="#FF5D73"/>
    <path d="M32.5 19 H36 A1.5 1.5 0 0 1 37.3 19.7 L40.4 24.5 H32.5 Z" fill="#FFE1E6"/>
    <path d="M15.2 14 H18.8 V18.2 H23 V21.8 H18.8 V26 H15.2 V21.8 H11 V18.2 H15.2 Z" fill="#fff"/>
    <rect class="dt" x="4" y="27" width="27" height="1.8" fill="#D93A52"/>
    <rect class="dt" x="41.5" y="27" width="2.5" height="2.6" rx="1" fill="#FFE6A3"/>
    <rect class="hl" x="25" y="11.5" width="3" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <circle cx="12" cy="33" r="4.5" fill="#3A3F4B"/>
    <circle cx="12" cy="33" r="1.8" fill="#FFE1E6"/>
    <circle cx="35" cy="33" r="4.5" fill="#3A3F4B"/>
    <circle cx="35" cy="33" r="1.8" fill="#FFE1E6"/>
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
    <path d="M14.5 9.5 V7 A2.5 2.5 0 0 1 17 4.5 H20 A2.5 2.5 0 0 1 22.5 7 V9.5 Z"/>
    <path class="gap" d="M4 12 A3 3 0 0 1 7 9 H28 A3 3 0 0 1 31 12 V16 H36.3 A2.5 2.5 0 0 1 38.4 17.1 L43.2 24.6 A3 3 0 0 1 44 26.6 V31 A2 2 0 0 1 42 33 H6 A2 2 0 0 1 4 31 Z"/>
    <path d="M4 12 A3 3 0 0 1 7 9 H28 A3 3 0 0 1 31 12 V16 H36.3 A2.5 2.5 0 0 1 38.4 17.1 L43.2 24.6 A3 3 0 0 1 44 26.6 V31 A2 2 0 0 1 42 33 H6 A2 2 0 0 1 4 31 Z"/>
    <path class="ko" d="M32.5 19 H36 A1.5 1.5 0 0 1 37.3 19.7 L40.4 24.5 H32.5 Z"/>
    <path class="ko" d="M15.2 14 H18.8 V18.2 H23 V21.8 H18.8 V26 H15.2 V21.8 H11 V18.2 H15.2 Z"/>
    <path data-part="beam" class="lit" d="M16.5 8 V7.2 A1 1 0 0 1 17.5 6.2 H19.5 A1 1 0 0 1 20.5 7.2 V8 Z" opacity="0"/>
    <circle class="gap" cx="12" cy="33" r="4.5"/>
    <circle cx="12" cy="33" r="4.5"/>
    <circle class="ko" cx="12" cy="33" r="1.6"/>
    <circle class="gap" cx="35" cy="33" r="4.5"/>
    <circle cx="35" cy="33" r="4.5"/>
    <circle class="ko" cx="35" cy="33" r="1.6"/>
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
    <path class="s" d="M14.5 9.5 V7 A2.5 2.5 0 0 1 17 4.5 H20 A2.5 2.5 0 0 1 22.5 7 V9.5 Z"/>
    <path data-part="beam" class="lit" d="M14.5 9.5 V7 A2.5 2.5 0 0 1 17 4.5 H20 A2.5 2.5 0 0 1 22.5 7 V9.5 Z" opacity="0"/>
    <path class="s" d="M4 12 A3 3 0 0 1 7 9 H28 A3 3 0 0 1 31 12 V16 H36.3 A2.5 2.5 0 0 1 38.4 17.1 L43.2 24.6 A3 3 0 0 1 44 26.6 V31 A2 2 0 0 1 42 33 H6 A2 2 0 0 1 4 31 Z"/>
    <path class="s lt" d="M32.5 19 H36 A1.5 1.5 0 0 1 37.3 19.7 L40.4 24.5 H32.5 Z"/>
    <path class="s lt" d="M15.2 14 H18.8 V18.2 H23 V21.8 H18.8 V26 H15.2 V21.8 H11 V18.2 H15.2 Z"/>
    <circle class="s" cx="12" cy="33" r="4"/>
    <circle class="s" cx="35" cy="33" r="4"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  pen: { 2: [110, 7.4], 4: "M12.3 20 L22.1 20 M17 15.3 L17 25.1 M17 14.9 L17 24.7 M21.7 20 L11.9 20" },
  parts: { base: null, beam: "base", mark: null, face: "mark" },
  motion: [
    { verb: "slide", by: [-2.4, 0], hold: 50, sfx: "siren", part: "base" },
    { verb: "ring", part: "face", pivot: [35.6, 34.6], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
