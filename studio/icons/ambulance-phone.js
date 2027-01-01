// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ambulance-phone", label: "Ambulance phone", group: "Care actions", story: "Siren sounds, phone rings", color: "#FF5D73", accent: "#2FC274",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#279562" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#2FC274"/>
    <path d="M32.85 30.43 H33.75 A.86 .86 0 0 1 34.57 31.05 L34.95 32.45 A.86 .86 0 0 1 34.7 33.31 L34.01 33.91 A5.59 5.59 0 0 0 36.29 36.19 L36.89 35.5 A.86 .86 0 0 1 37.75 35.25 L39.15 35.63 A.86 .86 0 0 1 39.77 36.45 V37.35 A1.42 1.42 0 0 1 38.27 38.77 C34.53 38.51 31.69 35.67 31.43 31.93 A1.42 1.42 0 0 1 32.85 30.43 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M32.85 30.43 H33.75 A.86 .86 0 0 1 34.57 31.05 L34.95 32.45 A.86 .86 0 0 1 34.7 33.31 L34.01 33.91 A5.59 5.59 0 0 0 36.29 36.19 L36.89 35.5 A.86 .86 0 0 1 37.75 35.25 L39.15 35.63 A.86 .86 0 0 1 39.77 36.45 V37.35 A1.42 1.42 0 0 1 38.27 38.77 C34.53 38.51 31.69 35.67 31.43 31.93 A1.42 1.42 0 0 1 32.85 30.43 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path class="s lt" d="M32.85 30.43 H33.75 A.86 .86 0 0 1 34.57 31.05 L34.95 32.45 A.86 .86 0 0 1 34.7 33.31 L34.01 33.91 A5.59 5.59 0 0 0 36.29 36.19 L36.89 35.5 A.86 .86 0 0 1 37.75 35.25 L39.15 35.63 A.86 .86 0 0 1 39.77 36.45 V37.35 A1.42 1.42 0 0 1 38.27 38.77 C34.53 38.51 31.69 35.67 31.43 31.93 A1.42 1.42 0 0 1 32.85 30.43 Z"/>
    </g>`,
  pen: { 2: [110, 7.4], 4: "M12.3 20 L22.1 20 M17 15.3 L17 25.1 M17 14.9 L17 24.7 M21.7 20 L11.9 20" },
  parts: { base: null, beam: "base", mark: null },
  motion: [
    { verb: "slide", by: [-2.4, 0], hold: 50, sfx: "siren", part: "base" },
    { part: "mark", verb: "ring", pivot: [35.6, 34.6], amp: 14, cycles: 3, tone: "none", style: "rattle", sfx: "phone-ring", delay: 150 },
  ],
};
