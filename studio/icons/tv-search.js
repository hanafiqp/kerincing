// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tv-search", label: "TV search", group: "Screens", story: "Screen flickers, lens looks round", color: "#F2B632", accent: "#46C8FF",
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
    <path class="sh" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#46C8FF"/>
    <path class="sh" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#46C8FF"/>
    <path d="M30.17 33 A3.83 3.83 0 1 0 37.83 33 A3.83 3.83 0 1 0 30.17 33 Z" fill="#fff"/>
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
    <path class="gap" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path class="gap" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path class="ko" d="M30.37 33 A3.63 3.63 0 1 0 37.63 33 A3.63 3.63 0 1 0 30.37 33 Z"/>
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
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 1: [40.4, 7.4], 6: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, screenOn: "base", power: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.4, sfx: "click", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
