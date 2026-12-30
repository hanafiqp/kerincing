// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "steam-train", label: "Steam train", group: "Vehicles", story: "Puffs up the hill", color: "#FF5263", accent: "#7A88B8",
  body: "metal", size: 9,
  glass: { front: ["body"], back: ["smoke", "wheels"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="smoke">
    <path class="sh" d="M7.4 7 A4.6 4.6 0 1 0 16.6 7 A4.6 4.6 0 1 0 7.4 7 Z" fill="#8d98b4" transform="translate(0 1.6)"/>
    <path d="M7.4 7 A4.6 4.6 0 1 0 16.6 7 A4.6 4.6 0 1 0 7.4 7 Z" fill="#B9C6E2"/>
    <path class="sh" d="M17 5.4 A3 3 0 1 0 23 5.4 A3 3 0 1 0 17 5.4 Z" fill="#8d98b4" transform="translate(0 1.6)"/>
    <path d="M17 5.4 A3 3 0 1 0 23 5.4 A3 3 0 1 0 17 5.4 Z" fill="#B9C6E2"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M9 13 H16.4 V20 H27 V11 A2 2 0 0 1 29 9 H42.4 A2 2 0 0 1 44.4 11 V34 H5 V23 A3 3 0 0 1 8 20 H9 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M9 13 H16.4 V20 H27 V11 A2 2 0 0 1 29 9 H42.4 A2 2 0 0 1 44.4 11 V34 H5 V23 A3 3 0 0 1 8 20 H9 Z" fill="#FF5263"/>
    <path d="M32.8 13 H38.6 A1.4 1.4 0 0 1 40 14.4 V19.6 A1.4 1.4 0 0 1 38.6 21 H32.8 A1.4 1.4 0 0 1 31.4 19.6 V14.4 A1.4 1.4 0 0 1 32.8 13 Z" fill="#ffd9dd"/>
    </g>
    <g data-part="wheels">
    <path class="sh" d="M6.4 38 A5.6 5.6 0 1 0 17.6 38 A5.6 5.6 0 1 0 6.4 38 Z" fill="#5e6a95" transform="translate(0 1.6)"/>
    <path d="M6.4 38 A5.6 5.6 0 1 0 17.6 38 A5.6 5.6 0 1 0 6.4 38 Z" fill="#7A88B8"/>
    <path class="sh" d="M18 38 A5.6 5.6 0 1 0 29.2 38 A5.6 5.6 0 1 0 18 38 Z" fill="#5e6a95" transform="translate(0 1.6)"/>
    <path d="M18 38 A5.6 5.6 0 1 0 29.2 38 A5.6 5.6 0 1 0 18 38 Z" fill="#7A88B8"/>
    <path class="sh" d="M30 37 A7 7 0 1 0 44 37 A7 7 0 1 0 30 37 Z" fill="#5e6a95" transform="translate(0 1.6)"/>
    <path d="M30 37 A7 7 0 1 0 44 37 A7 7 0 1 0 30 37 Z" fill="#7A88B8"/>
    <circle cx="37" cy="37" r="2.3" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="smoke">
    <path class="gap" d="M7.4 7 A4.6 4.6 0 1 0 16.6 7 A4.6 4.6 0 1 0 7.4 7 Z"/>
    <path d="M7.4 7 A4.6 4.6 0 1 0 16.6 7 A4.6 4.6 0 1 0 7.4 7 Z"/>
    <path class="gap" d="M17 5.4 A3 3 0 1 0 23 5.4 A3 3 0 1 0 17 5.4 Z"/>
    <path d="M17 5.4 A3 3 0 1 0 23 5.4 A3 3 0 1 0 17 5.4 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M9 13 H16.4 V20 H27 V11 A2 2 0 0 1 29 9 H42.4 A2 2 0 0 1 44.4 11 V34 H5 V23 A3 3 0 0 1 8 20 H9 Z"/>
    <path d="M9 13 H16.4 V20 H27 V11 A2 2 0 0 1 29 9 H42.4 A2 2 0 0 1 44.4 11 V34 H5 V23 A3 3 0 0 1 8 20 H9 Z"/>
    <path class="ko" d="M32.8 13 H38.6 A1.4 1.4 0 0 1 40 14.4 V19.6 A1.4 1.4 0 0 1 38.6 21 H32.8 A1.4 1.4 0 0 1 31.4 19.6 V14.4 A1.4 1.4 0 0 1 32.8 13 Z"/>
    </g>
    <g data-part="wheels">
    <path class="gap" d="M6.4 38 A5.6 5.6 0 1 0 17.6 38 A5.6 5.6 0 1 0 6.4 38 Z"/>
    <path d="M6.4 38 A5.6 5.6 0 1 0 17.6 38 A5.6 5.6 0 1 0 6.4 38 Z"/>
    <path class="gap" d="M18 38 A5.6 5.6 0 1 0 29.2 38 A5.6 5.6 0 1 0 18 38 Z"/>
    <path d="M18 38 A5.6 5.6 0 1 0 29.2 38 A5.6 5.6 0 1 0 18 38 Z"/>
    <path class="gap" d="M30 37 A7 7 0 1 0 44 37 A7 7 0 1 0 30 37 Z"/>
    <path d="M30 37 A7 7 0 1 0 44 37 A7 7 0 1 0 30 37 Z"/>
    <circle class="ko" cx="37" cy="37" r="2.3"/>
    </g>`,
  line: `
    <g data-part="smoke">
    <path class="s ac" d="M7.4 7 A4.6 4.6 0 1 0 16.6 7 A4.6 4.6 0 1 0 7.4 7 Z"/>
    <path class="s ac" d="M17 5.4 A3 3 0 1 0 23 5.4 A3 3 0 1 0 17 5.4 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M9 13 H16.4 V20 H27 V11 A2 2 0 0 1 29 9 H42.4 A2 2 0 0 1 44.4 11 V34 H5 V23 A3 3 0 0 1 8 20 H9 Z"/>
    <path class="s lt" d="M32.8 13 H38.6 A1.4 1.4 0 0 1 40 14.4 V19.6 A1.4 1.4 0 0 1 38.6 21 H32.8 A1.4 1.4 0 0 1 31.4 19.6 V14.4 A1.4 1.4 0 0 1 32.8 13 Z"/>
    </g>
    <g data-part="wheels">
    <path class="s ac" d="M6.4 38 A5.6 5.6 0 1 0 17.6 38 A5.6 5.6 0 1 0 6.4 38 Z"/>
    <path class="s ac" d="M18 38 A5.6 5.6 0 1 0 29.2 38 A5.6 5.6 0 1 0 18 38 Z"/>
    <path class="s ac" d="M30 37 A7 7 0 1 0 44 37 A7 7 0 1 0 30 37 Z"/>
    <circle class="dot" cx="37" cy="37" r="1.95"/>
    </g>`,
  pen: { 2: [55.4, 7.4] },
  parts: { smoke: null, body: null, wheels: null },
  motion: [
    { verb: "slide", part: "body", by: [-3, 0], hold: 50, sfx: "train" },
    { verb: "slide", part: "wheels", by: [-3, 0], hold: 50, sfx: "none" },
    { verb: "slide", part: "smoke", by: [2, -2], hold: 160, sfx: "none" },
  ],
};
