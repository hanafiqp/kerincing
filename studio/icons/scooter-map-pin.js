// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "scooter-map-pin", label: "Scooter map pin", group: "Stock & transport actions", story: "Scooter buzzes, pin lands", color: "#5CCB8A", accent: "#FF5263",
  body: "metal", size: 1,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path d="M30 9 H38.5" stroke="#3A3F4B" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M8.5 18.5 A2 2 0 0 1 10.5 16.5 H19 A2 2 0 0 1 21 18.5 V19 H8.5 Z" fill="#6B4F3A"/>
    <path class="sh" d="M5 31 A11 11 0 0 1 15 21 H19 A3 3 0 0 1 22 24 V27.5 H29.5 L32 12.5 A1.5 1.5 0 0 1 33.5 11.2 H36 A1.5 1.5 0 0 1 37.5 12.5 L35.5 22 L40.5 29.5 A2 2 0 0 1 38.8 32.5 H6.5 A1.5 1.5 0 0 1 5 31 Z" fill="#33A065" transform="translate(0 1.4)"/>
    <path d="M5 31 A11 11 0 0 1 15 21 H19 A3 3 0 0 1 22 24 V27.5 H29.5 L32 12.5 A1.5 1.5 0 0 1 33.5 11.2 H36 A1.5 1.5 0 0 1 37.5 12.5 L35.5 22 L40.5 29.5 A2 2 0 0 1 38.8 32.5 H6.5 A1.5 1.5 0 0 1 5 31 Z" fill="#5CCB8A"/>
    <circle cx="38.6" cy="15" r="2.6" fill="#FFF3C4"/>
    <circle data-part="lamp" cx="38.6" cy="15" r="2.6" fill="#FFD23F" opacity="0"/>
    <rect class="dt" x="22" y="27.5" width="7.5" height="1.6" fill="#33A065"/>
    <rect class="hl" x="9" y="23.5" width="6" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <g data-part="wheelB">
    <circle cx="12" cy="35.5" r="4.6" fill="#3A3F4B"/>
    <circle cx="12" cy="33" r="1.2" fill="#DDF7E8"/>
    </g>
    <g data-part="wheelF">
    <circle cx="37" cy="35.5" r="4.6" fill="#3A3F4B"/>
    <circle cx="37" cy="33" r="1.2" fill="#DDF7E8"/>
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
    <rect x="29.5" y="8" width="9.5" height="2.4" rx="1.2"/>
    <path d="M8.5 18 A2.5 2.5 0 0 1 11 15.5 H18.5 A2.5 2.5 0 0 1 21 18 Z"/>
    <path class="gap" d="M5 31 A11 11 0 0 1 15 21 H19 A3 3 0 0 1 22 24 V27.5 H29.5 L32 12.5 A1.5 1.5 0 0 1 33.5 11.2 H36 A1.5 1.5 0 0 1 37.5 12.5 L35.5 22 L40.5 29.5 A2 2 0 0 1 38.8 32.5 H6.5 A1.5 1.5 0 0 1 5 31 Z"/>
    <path d="M5 31 A11 11 0 0 1 15 21 H19 A3 3 0 0 1 22 24 V27.5 H29.5 L32 12.5 A1.5 1.5 0 0 1 33.5 11.2 H36 A1.5 1.5 0 0 1 37.5 12.5 L35.5 22 L40.5 29.5 A2 2 0 0 1 38.8 32.5 H6.5 A1.5 1.5 0 0 1 5 31 Z"/>
    <circle class="ko" cx="38.6" cy="15" r="2.4"/>
    <circle data-part="lamp" cx="38.6" cy="15" r="1.3" opacity="0"/>
    <g data-part="wheelB">
    <circle class="gap" cx="12" cy="35.5" r="4.6"/>
    <circle cx="12" cy="35.5" r="4.6"/>
    <circle class="ko" cx="12" cy="34" r="1.3"/>
    </g>
    <g data-part="wheelF">
    <circle class="gap" cx="37" cy="35.5" r="4.6"/>
    <circle cx="37" cy="35.5" r="4.6"/>
    <circle class="ko" cx="37" cy="34" r="1.3"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M35.6 39.4 C34 37.4 31.9 35.5 31.9 33.4 A3.7 3.7 0 0 1 39.3 33.4 C39.3 35.5 37.2 37.4 35.6 39.4 Z M34.25 33.4 A1.35 1.35 0 1 0 36.95 33.4 A1.35 1.35 0 1 0 34.25 33.4 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path d="M30 9 H38.5"/>
    <path class="s" d="M5 31 A11 11 0 0 1 9 22.5 V19 A2.5 2.5 0 0 1 11.5 16.5 H18.5 A2.5 2.5 0 0 1 21 19 V21.8 A3 3 0 0 1 22 24 V27.5 H29.5 L32 12.5 A1.5 1.5 0 0 1 33.5 11.2 H36 A1.5 1.5 0 0 1 37.5 12.5 L35.5 22 L40.5 29.5 A2 2 0 0 1 38.8 32.5 H6.5 A1.5 1.5 0 0 1 5 31 Z"/>
    <circle class="s lt" cx="39.5" cy="15.5" r="2.2"/>
    <circle data-part="lamp" class="lit" cx="39.5" cy="15.5" r="2.2" opacity="0"/>
    <g data-part="wheelB">
    <circle class="s" cx="12" cy="35.5" r="4.2"/>
    <circle class="dot" cx="12" cy="33.4" r="1"/>
    </g>
    <g data-part="wheelF">
    <circle class="s" cx="37" cy="35.5" r="4.2"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path class="s lt" d="M35.6 39.4 C34 37.4 31.9 35.5 31.9 33.4 A3.7 3.7 0 0 1 39.3 33.4 C39.3 35.5 37.2 37.4 35.6 39.4 Z"/>
    <path class="s" d="M34.25 33.4 A1.35 1.35 0 1 0 36.95 33.4 A1.35 1.35 0 1 0 34.25 33.4 Z"/>
    </g>`,
  pen: { 1: [50, 7.4] },
  parts: { base: null, lamp: "base", wheelB: "base", wheelF: "base", mark: null },
  motion: [
    { verb: "slide", by: [-2.4, 0], hold: 50, sfx: "engine", part: "base" },
    { part: "mark", verb: "slide", by: [0, -2.8], hold: 70, sfx: "drop", delay: 150 },
  ],
};
