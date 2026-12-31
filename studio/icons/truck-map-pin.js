// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "truck-map-pin", label: "Truck map pin", group: "Tickets & parcels", story: "Truck pulls up, pin lands", color: "#FF8A3D", accent: "#FF5263",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FF5263"/>
    <path d="M35.6 39.4 C34 37.4 31.9 35.5 31.9 33.4 A3.7 3.7 0 0 1 39.3 33.4 C39.3 35.5 37.2 37.4 35.6 39.4 Z M34.25 33.4 A1.35 1.35 0 1 0 36.95 33.4 A1.35 1.35 0 1 0 34.25 33.4 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M35.6 39.4 C34 37.4 31.9 35.5 31.9 33.4 A3.7 3.7 0 0 1 39.3 33.4 C39.3 35.5 37.2 37.4 35.6 39.4 Z M34.25 33.4 A1.35 1.35 0 1 0 36.95 33.4 A1.35 1.35 0 1 0 34.25 33.4 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path class="s lt" d="M35.6 39.4 C34 37.4 31.9 35.5 31.9 33.4 A3.7 3.7 0 0 1 39.3 33.4 C39.3 35.5 37.2 37.4 35.6 39.4 Z"/>
    <path class="s" d="M34.25 33.4 A1.35 1.35 0 1 0 36.95 33.4 A1.35 1.35 0 1 0 34.25 33.4 Z"/>
    </g>`,
  pen: { 0: [12.8, 7.4] },
  parts: { base: null, lamp: "base", wheelB: "base", wheelF: "base", mark: null },
  motion: [
    { verb: "slide", by: [-3, 0], hold: 50, sfx: "engine", part: "base" },
    { part: "mark", verb: "slide", by: [0, -2.8], hold: 70, sfx: "drop", delay: 150 },
  ],
};
