// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "school-bus", label: "School bus", group: "Vehicles", story: "Children wave from the back", color: "#FFBE2E", accent: "#7A88B8",
  body: "metal", size: 6,
  glass: { front: ["body"], back: ["wheels"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="body">
    <path class="sh" d="M3.6 11 A4 4 0 0 1 7.6 7 H32 A4 4 0 0 1 36 11 V20 L42 21.6 A3.4 3.4 0 0 1 44.4 25 V34 A2.4 2.4 0 0 1 42 36.4 H6 A2.4 2.4 0 0 1 3.6 34 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M3.6 11 A4 4 0 0 1 7.6 7 H32 A4 4 0 0 1 36 11 V20 L42 21.6 A3.4 3.4 0 0 1 44.4 25 V34 A2.4 2.4 0 0 1 42 36.4 H6 A2.4 2.4 0 0 1 3.6 34 Z" fill="#FFBE2E"/>
    <path d="M9.4 11.6 H13.2 A1.4 1.4 0 0 1 14.6 13 V17.6 A1.4 1.4 0 0 1 13.2 19 H9.4 A1.4 1.4 0 0 1 8 17.6 V13 A1.4 1.4 0 0 1 9.4 11.6 Z" fill="#fff1d1"/>
    <path d="M18.4 11.6 H22.2 A1.4 1.4 0 0 1 23.6 13 V17.6 A1.4 1.4 0 0 1 22.2 19 H18.4 A1.4 1.4 0 0 1 17 17.6 V13 A1.4 1.4 0 0 1 18.4 11.6 Z" fill="#fff1d1"/>
    <path d="M27.4 11.6 H31.2 A1.4 1.4 0 0 1 32.6 13 V17.6 A1.4 1.4 0 0 1 31.2 19 H27.4 A1.4 1.4 0 0 1 26 17.6 V13 A1.4 1.4 0 0 1 27.4 11.6 Z" fill="#fff1d1"/>
    <path d="M5 26 L35 26" fill="none" stroke="#c1922f" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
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
    <path class="gap" d="M3.6 11 A4 4 0 0 1 7.6 7 H32 A4 4 0 0 1 36 11 V20 L42 21.6 A3.4 3.4 0 0 1 44.4 25 V34 A2.4 2.4 0 0 1 42 36.4 H6 A2.4 2.4 0 0 1 3.6 34 Z"/>
    <path d="M3.6 11 A4 4 0 0 1 7.6 7 H32 A4 4 0 0 1 36 11 V20 L42 21.6 A3.4 3.4 0 0 1 44.4 25 V34 A2.4 2.4 0 0 1 42 36.4 H6 A2.4 2.4 0 0 1 3.6 34 Z"/>
    <path class="ko" d="M9.4 11.6 H13.2 A1.4 1.4 0 0 1 14.6 13 V17.6 A1.4 1.4 0 0 1 13.2 19 H9.4 A1.4 1.4 0 0 1 8 17.6 V13 A1.4 1.4 0 0 1 9.4 11.6 Z"/>
    <path class="ko" d="M18.4 11.6 H22.2 A1.4 1.4 0 0 1 23.6 13 V17.6 A1.4 1.4 0 0 1 22.2 19 H18.4 A1.4 1.4 0 0 1 17 17.6 V13 A1.4 1.4 0 0 1 18.4 11.6 Z"/>
    <path class="ko" d="M27.4 11.6 H31.2 A1.4 1.4 0 0 1 32.6 13 V17.6 A1.4 1.4 0 0 1 31.2 19 H27.4 A1.4 1.4 0 0 1 26 17.6 V13 A1.4 1.4 0 0 1 27.4 11.6 Z"/>
    <path class="ko" d="M5 26.1 Q5 27.4 6.3 27.4 L33.7 27.4 Q35 27.4 35 26.1 L35 25.9 Q35 24.6 33.7 24.6 L6.3 24.6 Q5 24.6 5 25.9 Z"/>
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
    <path class="s" d="M3.6 11 A4 4 0 0 1 7.6 7 H32 A4 4 0 0 1 36 11 V20 L42 21.6 A3.4 3.4 0 0 1 44.4 25 V34 A2.4 2.4 0 0 1 42 36.4 H6 A2.4 2.4 0 0 1 3.6 34 Z"/>
    <path class="s lt" d="M9.4 11.6 H13.2 A1.4 1.4 0 0 1 14.6 13 V17.6 A1.4 1.4 0 0 1 13.2 19 H9.4 A1.4 1.4 0 0 1 8 17.6 V13 A1.4 1.4 0 0 1 9.4 11.6 Z"/>
    <path class="s lt" d="M18.4 11.6 H22.2 A1.4 1.4 0 0 1 23.6 13 V17.6 A1.4 1.4 0 0 1 22.2 19 H18.4 A1.4 1.4 0 0 1 17 17.6 V13 A1.4 1.4 0 0 1 18.4 11.6 Z"/>
    <path class="s lt" d="M27.4 11.6 H31.2 A1.4 1.4 0 0 1 32.6 13 V17.6 A1.4 1.4 0 0 1 31.2 19 H27.4 A1.4 1.4 0 0 1 26 17.6 V13 A1.4 1.4 0 0 1 27.4 11.6 Z"/>
    <path d="M5 26 L35 26"/>
    </g>
    <g data-part="wheels">
    <path class="s ac" d="M7.2 37.4 A5.8 5.8 0 1 0 18.8 37.4 A5.8 5.8 0 1 0 7.2 37.4 Z"/>
    <path class="s ac" d="M29.2 37.4 A5.8 5.8 0 1 0 40.8 37.4 A5.8 5.8 0 1 0 29.2 37.4 Z"/>
    <circle class="dot" cx="13" cy="37.4" r="1.61"/>
    <circle class="dot" cx="35" cy="37.4" r="1.61"/>
    </g>`,
  pen: { 0: [36.2, 7.4] },
  parts: { body: null, wheels: null },
  motion: [
    { verb: "slide", part: "body", by: [4, 0], hold: 50, sfx: "horn" },
    { verb: "slide", part: "wheels", by: [4, 0], hold: 50, sfx: "none" },
  ],
};
