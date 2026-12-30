// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "truck-search", label: "Truck search", group: "Orders & delivery", story: "Truck pulls up, lens looks round", color: "#FF8A3D", accent: "#46C8FF",
  body: "metal", size: 3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M4 10 A2 2 0 0 1 6 8 H25 A2 2 0 0 1 27 10 V27 H30 V17 A2 2 0 0 1 32 15 H37.5 A2.5 2.5 0 0 1 39.8 16.6 L43.6 25 A3 3 0 0 1 44 26.5 V31 A2 2 0 0 1 42 33 H6 A2 2 0 0 1 4 31 Z" fill="#D9661C" transform="translate(0 1.5)"/>
    <path d="M4 10 A2 2 0 0 1 6 8 H25 A2 2 0 0 1 27 10 V27 H30 V17 A2 2 0 0 1 32 15 H37.5 A2.5 2.5 0 0 1 39.8 16.6 L43.6 25 A3 3 0 0 1 44 26.5 V31 A2 2 0 0 1 42 33 H6 A2 2 0 0 1 4 31 Z" fill="#FF8A3D"/>
    <path d="M32.5 18 H37 A1.2 1.2 0 0 1 38.1 18.7 L40.8 24.5 H32.5 Z" fill="#FFE6D3"/>
    <rect class="dt" x="8" y="12" width="15" height="2" rx="1" fill="#FFE6D3"/>
    <rect class="dt" x="8" y="16" width="10" height="2" rx="1" fill="#FFE6D3" opacity=".7"/>
    <rect class="dt" x="4" y="27.5" width="23" height="1.6" fill="#D9661C"/>
    <rect class="hl" x="7" y="9.8" width="8" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <rect x="41" y="27" width="3" height="2.6" rx="1" fill="#FFF3C4"/>
    <rect data-part="lamp" x="41" y="27" width="3" height="2.6" rx="1" fill="#FFD23F" opacity="0"/>
    <g data-part="wheelB">
    <circle cx="13" cy="33" r="5" fill="#3A3F4B"/>
    <circle cx="13" cy="33" r="2" fill="#FFE6D3"/>
    <circle cx="13" cy="30.2" r="1" fill="#FFE6D3"/>
    </g>
    <g data-part="wheelF">
    <circle cx="36" cy="33" r="5" fill="#3A3F4B"/>
    <circle cx="36" cy="33" r="2" fill="#FFE6D3"/>
    <circle cx="36" cy="30.2" r="1" fill="#FFE6D3"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#46C8FF"/>
    <path class="sh" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#46C8FF"/>
    <path d="M30.17 33 A3.83 3.83 0 1 0 37.83 33 A3.83 3.83 0 1 0 30.17 33 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M4 10 A2 2 0 0 1 6 8 H25 A2 2 0 0 1 27 10 V27 H30 V17 A2 2 0 0 1 32 15 H37.5 A2.5 2.5 0 0 1 39.8 16.6 L43.6 25 A3 3 0 0 1 44 26.5 V31 A2 2 0 0 1 42 33 H6 A2 2 0 0 1 4 31 Z"/>
    <path class="ko" d="M32.5 18 H37 A1.2 1.2 0 0 1 38.1 18.7 L40.8 24.5 H32.5 Z"/>
    <rect class="ko dt" x="8" y="12" width="15" height="2.2" rx="1.1"/>
    <rect class="ko" x="40.5" y="26.5" width="3" height="3" rx="1.2"/>
    <rect data-part="lamp" x="41" y="27.2" width="2" height="1.6" rx=".8" opacity="0"/>
    <g data-part="wheelB">
    <circle class="gap" cx="13" cy="33" r="5"/>
    <circle cx="13" cy="33" r="5"/>
    <circle class="ko" cx="13" cy="31.6" r="1.4"/>
    </g>
    <g data-part="wheelF">
    <circle class="gap" cx="36" cy="33" r="5"/>
    <circle cx="36" cy="33" r="5"/>
    <circle class="ko" cx="36" cy="31.6" r="1.4"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path class="gap" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path class="ko" d="M30.37 33 A3.63 3.63 0 1 0 37.63 33 A3.63 3.63 0 1 0 30.37 33 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s" d="M4 10 A2 2 0 0 1 6 8 H25 A2 2 0 0 1 27 10 V27 H30 V17 A2 2 0 0 1 32 15 H37.5 A2.5 2.5 0 0 1 39.8 16.6 L43.6 25 A3 3 0 0 1 44 26.5 V31 A2 2 0 0 1 42 33 H6 A2 2 0 0 1 4 31 Z"/>
    <path class="s lt" d="M32.5 18 H37 A1.2 1.2 0 0 1 38.1 18.7 L40.8 24.5 H32.5 Z"/>
    <circle class="dot" cx="42" cy="28.3" r="1"/>
    <circle data-part="lamp" class="lit" cx="42" cy="28.3" r="2.2" opacity="0"/>
    <g data-part="wheelB">
    <circle class="s" cx="13" cy="33" r="4.5"/>
    <circle class="dot" cx="13" cy="31" r="1"/>
    </g>
    <g data-part="wheelF">
    <circle class="s" cx="36" cy="33" r="4.5"/>
    <circle class="dot" cx="36" cy="31" r="1"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 0: [12.8, 7.4], 8: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, lamp: "base", wheelB: "base", wheelF: "base", mark: null },
  motion: [
    { verb: "slide", by: [-3, 0], hold: 50, sfx: "engine", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
