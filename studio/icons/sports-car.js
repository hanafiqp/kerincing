// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sports-car", label: "Sports car", group: "Vehicles", story: "Roars off", color: "#FF5263", accent: "#7A88B8",
  body: "metal", size: 2.4,
  glass: { front: ["body"], back: ["wheels"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="body">
    <path class="sh" d="M3.6 27 C7 23.4 11 22.4 15 22 L22 15.4 A5 5 0 0 1 25.4 14 H30 A6 6 0 0 1 34.6 16.4 L39 22 L43 23.6 A3 3 0 0 1 44.6 26.4 V33 A3 3 0 0 1 41.6 36 H6.4 A3 3 0 0 1 3.4 33 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M3.6 27 C7 23.4 11 22.4 15 22 L22 15.4 A5 5 0 0 1 25.4 14 H30 A6 6 0 0 1 34.6 16.4 L39 22 L43 23.6 A3 3 0 0 1 44.6 26.4 V33 A3 3 0 0 1 41.6 36 H6.4 A3 3 0 0 1 3.4 33 Z" fill="#FF5263"/>
    <path d="M25.4 17.6 H30 L33.6 22.4 H20.6 Z" fill="#ffd9dd"/>
    </g>
    <g data-part="wheels">
    <path class="sh" d="M7 36.4 A6 6 0 1 0 19 36.4 A6 6 0 1 0 7 36.4 Z" fill="#5e6a95" transform="translate(0 1.6)"/>
    <path d="M7 36.4 A6 6 0 1 0 19 36.4 A6 6 0 1 0 7 36.4 Z" fill="#7A88B8"/>
    <path class="sh" d="M29 36.4 A6 6 0 1 0 41 36.4 A6 6 0 1 0 29 36.4 Z" fill="#5e6a95" transform="translate(0 1.6)"/>
    <path d="M29 36.4 A6 6 0 1 0 41 36.4 A6 6 0 1 0 29 36.4 Z" fill="#7A88B8"/>
    <circle cx="13" cy="36.4" r="1.9" fill="#fff"/>
    <circle cx="35" cy="36.4" r="1.9" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="body">
    <path class="gap" d="M3.6 27 C7 23.4 11 22.4 15 22 L22 15.4 A5 5 0 0 1 25.4 14 H30 A6 6 0 0 1 34.6 16.4 L39 22 L43 23.6 A3 3 0 0 1 44.6 26.4 V33 A3 3 0 0 1 41.6 36 H6.4 A3 3 0 0 1 3.4 33 Z"/>
    <path d="M3.6 27 C7 23.4 11 22.4 15 22 L22 15.4 A5 5 0 0 1 25.4 14 H30 A6 6 0 0 1 34.6 16.4 L39 22 L43 23.6 A3 3 0 0 1 44.6 26.4 V33 A3 3 0 0 1 41.6 36 H6.4 A3 3 0 0 1 3.4 33 Z"/>
    <path class="ko" d="M25.4 17.6 H30 L33.6 22.4 H20.6 Z"/>
    </g>
    <g data-part="wheels">
    <path class="gap" d="M7 36.4 A6 6 0 1 0 19 36.4 A6 6 0 1 0 7 36.4 Z"/>
    <path d="M7 36.4 A6 6 0 1 0 19 36.4 A6 6 0 1 0 7 36.4 Z"/>
    <path class="gap" d="M29 36.4 A6 6 0 1 0 41 36.4 A6 6 0 1 0 29 36.4 Z"/>
    <path d="M29 36.4 A6 6 0 1 0 41 36.4 A6 6 0 1 0 29 36.4 Z"/>
    <circle class="ko" cx="13" cy="36.4" r="1.9"/>
    <circle class="ko" cx="35" cy="36.4" r="1.9"/>
    </g>`,
  line: `
    <g data-part="body">
    <path class="s" d="M3.6 27 C7 23.4 11 22.4 15 22 L22 15.4 A5 5 0 0 1 25.4 14 H30 A6 6 0 0 1 34.6 16.4 L39 22 L43 23.6 A3 3 0 0 1 44.6 26.4 V33 A3 3 0 0 1 41.6 36 H6.4 A3 3 0 0 1 3.4 33 Z"/>
    <path class="s lt" d="M25.4 17.6 H30 L33.6 22.4 H20.6 Z"/>
    </g>
    <g data-part="wheels">
    <path class="s ac" d="M7 36.4 A6 6 0 1 0 19 36.4 A6 6 0 1 0 7 36.4 Z"/>
    <path class="s ac" d="M29 36.4 A6 6 0 1 0 41 36.4 A6 6 0 1 0 29 36.4 Z"/>
    <circle class="dot" cx="13" cy="36.4" r="1.61"/>
    <circle class="dot" cx="35" cy="36.4" r="1.61"/>
    </g>`,
  pen: { 0: [37.4, 7.4] },
  parts: { body: null, wheels: null },
  motion: [
    { verb: "slide", part: "body", by: [5, 0], hold: 50, sfx: "engine" },
    { verb: "slide", part: "wheels", by: [5, 0], hold: 50, sfx: "none" },
  ],
};
