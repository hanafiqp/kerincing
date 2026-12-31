// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tv-lock", label: "Tv lock", group: "Screens", story: "Screen flickers, lock snaps", color: "#F2B632", accent: "#5B7CFF",
  body: "plastic", size: 1.8,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path d="M21 38 H27 V41 H33 A1.5 1.5 0 0 1 33 44 H15 A1.5 1.5 0 0 1 15 41 H21 Z" fill="#C98D12"/>
    <path class="sh" d="M7 6 H41 A3 3 0 0 1 44 9 V36 A3 3 0 0 1 41 39 H7 A3 3 0 0 1 4 36 V9 A3 3 0 0 1 7 6 Z" fill="#C98D12" transform="translate(0 1.2)"/>
    <path d="M7 6 H41 A3 3 0 0 1 44 9 V36 A3 3 0 0 1 41 39 H7 A3 3 0 0 1 4 36 V9 A3 3 0 0 1 7 6 Z" fill="#F2B632"/>
    <rect x="7" y="9" width="34" height="20.5" rx="2.5" fill="#2B3245"/>
    <g data-part="screenOn" opacity="0">
    <rect x="7" y="9" width="34" height="20.5" rx="2.5" fill="#7CC8FF"/>
    <path class="dt" d="M7 29.5 V25 C13 20 18 20 23.5 24.5 C29 21 35 20.5 41 24 V29.5 Z" fill="#5BD18A"/>
    <circle class="dt" cx="33" cy="14.5" r="2.6" fill="#FFD54A"/>
    </g>
    <rect class="hl" x="10" y="11.5" width="9" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <rect class="dt" x="9" y="33.5" width="9" height="1.6" rx=".8" fill="#FFE9AE" opacity=".35"/>
    <rect class="dt" x="30" y="33.5" width="9" height="1.6" rx=".8" fill="#FFE9AE" opacity=".35"/>
    <circle data-part="power" cx="24" cy="34.3" r="1.7" fill="#FFE9AE"/>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="sh" d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z" fill="#5B7CFF"/>
    </g>
    <path class="sh" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z" fill="#5B7CFF"/>
    <path d="M34 38.1 A1.6 1.6 0 1 0 37.2 38.1 A1.6 1.6 0 1 0 34 38.1 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M21 38 H27 V41 H33 A1.5 1.5 0 0 1 33 44 H15 A1.5 1.5 0 0 1 15 41 H21 Z"/>
    <path d="M7 6 H41 A3 3 0 0 1 44 9 V36 A3 3 0 0 1 41 39 H7 A3 3 0 0 1 4 36 V9 A3 3 0 0 1 7 6 Z"/>
    <rect class="ko" x="7" y="9" width="34" height="20.5" rx="2.5"/>
    <g data-part="screenOn" opacity="0">
    <path d="M10 27 C14 22.5 18 22.5 22 25.5 C27 22.5 33 22 38 25.5 V27 Z"/>
    <circle cx="33" cy="14.5" r="2.6"/>
    </g>
    <circle data-part="power" class="ko" cx="24" cy="34.3" r="1.7"/>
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
    <path class="s" d="M21 38 H27 V41 H33 A1.5 1.5 0 0 1 33 44 H15 A1.5 1.5 0 0 1 15 41 H21 Z"/>
    <path class="s" d="M7 6 H41 A3 3 0 0 1 44 9 V36 A3 3 0 0 1 41 39 H7 A3 3 0 0 1 4 36 V9 A3 3 0 0 1 7 6 Z"/>
    <rect class="s lt" x="8.5" y="10.5" width="31" height="17.5" rx="3"/>
    <g data-part="screenOn" opacity="0">
    <path d="M12 25 C15 22 18 22 21 24 C25 21.5 30 21.5 35 24.5"/>
    <circle class="dot" cx="32" cy="15.5" r="2"/>
    </g>
    <circle data-part="power" class="dot" cx="24" cy="34" r="1.7"/>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M31.6 34.6 V31.2 A4 4 0 0 1 39.6 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <circle class="dot" cx="35.6" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 1: [40.4, 7.4] },
  parts: { base: null, screenOn: "base", power: "base", mark: null, shackle: "mark" },
  motion: [
    { verb: "press", depth: 1.4, sfx: "click", part: "base" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
