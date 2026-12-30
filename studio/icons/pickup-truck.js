// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pickup-truck", label: "Pickup truck", group: "Vehicles", story: "Bounces down a dirt road", color: "#FF8A3D", accent: "#7A88B8",
  body: "metal", size: 3,
  glass: { front: ["body"], back: ["wheels"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="body">
    <path class="sh" d="M3.6 22 H20 V14 A3 3 0 0 1 23 11 H31 A4 4 0 0 1 34.4 13 L38.6 21 L42 22 A3 3 0 0 1 44.4 25 V34 A2.4 2.4 0 0 1 42 36.4 H6 A2.4 2.4 0 0 1 3.6 34 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M3.6 22 H20 V14 A3 3 0 0 1 23 11 H31 A4 4 0 0 1 34.4 13 L38.6 21 L42 22 A3 3 0 0 1 44.4 25 V34 A2.4 2.4 0 0 1 42 36.4 H6 A2.4 2.4 0 0 1 3.6 34 Z" fill="#FF8A3D"/>
    <path d="M24 15 H30.6 L34 21.6 H24 Z" fill="#ffe5d4"/>
    </g>
    <g data-part="wheels">
    <path class="sh" d="M7.2 37.4 A5.8 5.8 0 1 0 18.8 37.4 A5.8 5.8 0 1 0 7.2 37.4 Z" fill="#5e6a95" transform="translate(0 1.6)"/>
    <path d="M7.2 37.4 A5.8 5.8 0 1 0 18.8 37.4 A5.8 5.8 0 1 0 7.2 37.4 Z" fill="#7A88B8"/>
    <path class="sh" d="M29.2 37.4 A5.8 5.8 0 1 0 40.8 37.4 A5.8 5.8 0 1 0 29.2 37.4 Z" fill="#5e6a95" transform="translate(0 1.6)"/>
    <path d="M29.2 37.4 A5.8 5.8 0 1 0 40.8 37.4 A5.8 5.8 0 1 0 29.2 37.4 Z" fill="#7A88B8"/>
    <circle cx="13" cy="37.4" r="1.9" fill="#fff"/>
    <circle cx="35" cy="37.4" r="1.9" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="body">
    <path class="gap" d="M3.6 22 H20 V14 A3 3 0 0 1 23 11 H31 A4 4 0 0 1 34.4 13 L38.6 21 L42 22 A3 3 0 0 1 44.4 25 V34 A2.4 2.4 0 0 1 42 36.4 H6 A2.4 2.4 0 0 1 3.6 34 Z"/>
    <path d="M3.6 22 H20 V14 A3 3 0 0 1 23 11 H31 A4 4 0 0 1 34.4 13 L38.6 21 L42 22 A3 3 0 0 1 44.4 25 V34 A2.4 2.4 0 0 1 42 36.4 H6 A2.4 2.4 0 0 1 3.6 34 Z"/>
    <path class="ko" d="M24 15 H30.6 L34 21.6 H24 Z"/>
    </g>
    <g data-part="wheels">
    <path class="gap" d="M7.2 37.4 A5.8 5.8 0 1 0 18.8 37.4 A5.8 5.8 0 1 0 7.2 37.4 Z"/>
    <path d="M7.2 37.4 A5.8 5.8 0 1 0 18.8 37.4 A5.8 5.8 0 1 0 7.2 37.4 Z"/>
    <path class="gap" d="M29.2 37.4 A5.8 5.8 0 1 0 40.8 37.4 A5.8 5.8 0 1 0 29.2 37.4 Z"/>
    <path d="M29.2 37.4 A5.8 5.8 0 1 0 40.8 37.4 A5.8 5.8 0 1 0 29.2 37.4 Z"/>
    <circle class="ko" cx="13" cy="37.4" r="1.9"/>
    <circle class="ko" cx="35" cy="37.4" r="1.9"/>
    </g>`,
  line: `
    <g data-part="body">
    <path class="s" d="M3.6 22 H20 V14 A3 3 0 0 1 23 11 H31 A4 4 0 0 1 34.4 13 L38.6 21 L42 22 A3 3 0 0 1 44.4 25 V34 A2.4 2.4 0 0 1 42 36.4 H6 A2.4 2.4 0 0 1 3.6 34 Z"/>
    <path class="s lt" d="M24 15 H30.6 L34 21.6 H24 Z"/>
    </g>
    <g data-part="wheels">
    <path class="s ac" d="M7.2 37.4 A5.8 5.8 0 1 0 18.8 37.4 A5.8 5.8 0 1 0 7.2 37.4 Z"/>
    <path class="s ac" d="M29.2 37.4 A5.8 5.8 0 1 0 40.8 37.4 A5.8 5.8 0 1 0 29.2 37.4 Z"/>
    <circle class="dot" cx="13" cy="37.4" r="1.61"/>
    <circle class="dot" cx="35" cy="37.4" r="1.61"/>
    </g>`,
  pen: { 0: [41, 7.4] },
  parts: { body: null, wheels: null },
  motion: [
    { verb: "slide", part: "body", by: [4, 0], hold: 50, sfx: "engine" },
    { verb: "slide", part: "wheels", by: [4, 0], hold: 50, sfx: "none" },
  ],
};
