// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tablet-lock", label: "Tablet lock", group: "Device actions", story: "Tablet tilts, lock snaps", color: "#14B8A6", accent: "#FFC83D", accent2: "#FFC940",
  body: "glass", size: 0.8,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M8 9 H40 A4 4 0 0 1 44 13 V35 A4 4 0 0 1 40 39 H8 A4 4 0 0 1 4 35 V13 A4 4 0 0 1 8 9 Z" fill="#0E8C7E" transform="translate(0 1.6)"/>
    <path d="M8 9 H40 A4 4 0 0 1 44 13 V35 A4 4 0 0 1 40 39 H8 A4 4 0 0 1 4 35 V13 A4 4 0 0 1 8 9 Z" fill="#14B8A6"/>
    <rect x="8" y="13" width="32" height="22" rx="2.5" fill="#D2F5EF"/>
    <circle class="dt" cx="6" cy="24" r=".9" fill="#0E8C7E"/>
    <rect data-part="app1" fill="#FFC940" x="10.5" y="20.5" width="7" height="7" rx="2" opacity="0"/>
    <rect data-part="app2" fill="#FFC940" x="20.5" y="20.5" width="7" height="7" rx="2" opacity="0"/>
    <rect data-part="app3" fill="#FFC940" x="30.5" y="20.5" width="7" height="7" rx="2" opacity="0"/>
    <rect class="hl" x="10" y="15" width="8" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="sh" d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z" fill="#FFC83D"/>
    </g>
    <path class="sh" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z" fill="#FFC83D"/>
    <path d="M34 38.1 A1.6 1.6 0 1 0 37.2 38.1 A1.6 1.6 0 1 0 34 38.1 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M8 9 H40 A4 4 0 0 1 44 13 V35 A4 4 0 0 1 40 39 H8 A4 4 0 0 1 4 35 V13 A4 4 0 0 1 8 9 Z"/>
    <rect class="ko" x="8" y="13" width="32" height="22" rx="2.5"/>
    <circle class="ko dt" cx="6" cy="24" r=".9"/>
    <rect data-part="app1" x="10.5" y="20.5" width="7" height="7" rx="2" opacity="0"/>
    <rect data-part="app2" x="20.5" y="20.5" width="7" height="7" rx="2" opacity="0"/>
    <rect data-part="app3" x="30.5" y="20.5" width="7" height="7" rx="2" opacity="0"/>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="gap" d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z"/>
    <path d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z"/>
    </g>
    <path class="gap" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <path d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <path class="ko" d="M33.9 38.1 A1.7 1.7 0 1 0 37.3 38.1 A1.7 1.7 0 1 0 33.9 38.1 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s" d="M8 9 H40 A4 4 0 0 1 44 13 V35 A4 4 0 0 1 40 39 H8 A4 4 0 0 1 4 35 V13 A4 4 0 0 1 8 9 Z"/>
    <rect class="s lt" x="8" y="13" width="32" height="22" rx="2.5"/>
    <rect data-part="app1" class="s a2" x="10.5" y="20.5" width="7" height="7" rx="2" opacity="0"/>
    <rect data-part="app2" class="s a2" x="20.5" y="20.5" width="7" height="7" rx="2" opacity="0"/>
    <rect data-part="app3" class="s a2" x="30.5" y="20.5" width="7" height="7" rx="2" opacity="0"/>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M31.6 34.6 V31.2 A4 4 0 0 1 39.6 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <circle class="dot" cx="35.6" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 0: [39.8, 7.4], 1: 0 },
  parts: { base: null, app1: "base", app2: "base", app3: "base", mark: null, shackle: "mark" },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "click", part: "base" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
