// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "truck-clock", label: "Truck clock", group: "Orders & delivery", story: "Truck pulls up, hands tick", color: "#FF8A3D", accent: "#B98CFF",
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
    <path class="sh" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#B98CFF"/>
    <g data-part="hands">
    <path d="M36.7 34.6 A1.1 1.1 0 0 1 34.5 34.6 L34.5 29.92 A1.1 1.1 0 0 1 36.7 29.92 Z" fill="#fff"/>
    <path d="M35.09 35.57 A1.1 1.1 0 0 1 36.11 33.63 L39.53 35.43 A1.1 1.1 0 0 1 38.51 37.37 Z" fill="#fff"/>
    </g>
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
    <path class="gap" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <g data-part="hands">
    <path class="ko" d="M36.9 34.6 A1.3 1.3 0 0 1 34.3 34.6 L34.3 29.92 A1.3 1.3 0 0 1 36.9 29.92 Z"/>
    <path class="ko" d="M34.99 35.75 A1.3 1.3 0 0 1 36.21 33.45 L39.63 35.25 A1.3 1.3 0 0 1 38.41 37.55 Z"/>
    </g>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 0: [12.8, 7.4] },
  parts: { base: null, lamp: "base", wheelB: "base", wheelF: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "slide", by: [-3, 0], hold: 50, sfx: "engine", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 150 },
  ],
};
