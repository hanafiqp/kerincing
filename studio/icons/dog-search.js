// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "dog-search", label: "Dog search", group: "Plant & pet actions", story: "Dog barks, lens looks round", color: "#F2A65A", accent: "#46C8FF", accent2: "#B8682E",
  body: "creature", size: 1,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="tail">
    <path class="sh" d="M10.5 35 C6 33.5 3.8 29 4 24.2 C4.1 22 7.2 22 7.3 24.2 C7.4 27.5 8.8 30 11.5 31.2 Z" fill="#CC7F35" transform="translate(0 1)"/>
    <path d="M10.5 35 C6 33.5 3.8 29 4 24.2 C4.1 22 7.2 22 7.3 24.2 C7.4 27.5 8.8 30 11.5 31.2 Z" fill="#F2A65A"/>
    </g>
    <path class="sh" d="M8 41 C7 34 10 28 17 27 L26 24.5 C30 24 32 27 32 31 V41.5 A2 2 0 0 1 30 43.5 H10 A2 2 0 0 1 8 41.5 Z" fill="#CC7F35" transform="translate(0 1.4)"/>
    <path d="M8 41 C7 34 10 28 17 27 L26 24.5 C30 24 32 27 32 31 V41.5 A2 2 0 0 1 30 43.5 H10 A2 2 0 0 1 8 41.5 Z" fill="#F2A65A"/>
    <path class="dt" d="M12.5 43.5 C11.5 38 14 33.5 19.5 33" fill="none" stroke="#CC7F35" stroke-width="1.8" stroke-linecap="round"/>
    <rect class="dt" x="26" y="33" width="1.8" height="10" rx=".9" fill="#CC7F35"/>
    <g data-part="head">
    <path class="sh" d="M21 16 A8 8 0 0 1 35.5 11.5 L40 14 C42.5 14.5 43.5 16 43.5 18 C43.5 21 41.5 22.5 38.5 22.5 H35 A8 8 0 0 1 21 16 Z" fill="#CC7F35" transform="translate(0 1.2)"/>
    <path d="M21 16 A8 8 0 0 1 35.5 11.5 L40 14 C42.5 14.5 43.5 16 43.5 18 C43.5 21 41.5 22.5 38.5 22.5 H35 A8 8 0 0 1 21 16 Z" fill="#F2A65A"/>
    <path d="M24 9.5 C20 9 17.5 12 17.8 17.5 C18 21 20.5 22.5 22.5 20.5 C24 18 25.5 14 26.5 10.5 Z" fill="#B8682E"/>
    <circle cx="31" cy="14.5" r="1.7" fill="#3B2A2A"/>
    <circle cx="41.8" cy="16.6" r="1.9" fill="#3B2A2A"/>
    <path class="dt" d="M36 21 Q38.5 22 41 21" fill="none" stroke="#CC7F35" stroke-width="1.6" stroke-linecap="round"/>
    <rect class="hl" x="26" y="10.5" width="5" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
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
    <g data-part="tail">
    <path d="M10.5 35 C6 33.5 3.8 29 4 24.2 C4.1 22 7.2 22 7.3 24.2 C7.4 27.5 8.8 30 11.5 31.2 Z"/>
    </g>
    <path class="gap" d="M8 41 C7 34 10 28 17 27 L26 24.5 C30 24 32 27 32 31 V41.5 A2 2 0 0 1 30 43.5 H10 A2 2 0 0 1 8 41.5 Z"/>
    <path d="M8 41 C7 34 10 28 17 27 L26 24.5 C30 24 32 27 32 31 V41.5 A2 2 0 0 1 30 43.5 H10 A2 2 0 0 1 8 41.5 Z"/>
    <g data-part="head">
    <path class="gap" d="M21 16 A8 8 0 0 1 35.5 11.5 L40 14 C42.5 14.5 43.5 16 43.5 18 C43.5 21 41.5 22.5 38.5 22.5 H35 A8 8 0 0 1 21 16 Z"/>
    <path d="M21 16 A8 8 0 0 1 35.5 11.5 L40 14 C42.5 14.5 43.5 16 43.5 18 C43.5 21 41.5 22.5 38.5 22.5 H35 A8 8 0 0 1 21 16 Z"/>
    <path class="gap" d="M24 9.5 C20 9 17.5 12 17.8 17.5 C18 21 20.5 22.5 22.5 20.5 C24 18 25.5 14 26.5 10.5 Z"/>
    <path d="M24 9.5 C20 9 17.5 12 17.8 17.5 C18 21 20.5 22.5 22.5 20.5 C24 18 25.5 14 26.5 10.5 Z"/>
    <circle class="ko" cx="31" cy="14.5" r="1.8"/>
    </g>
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
    <g data-part="tail">
    <path class="s" d="M10.5 35 C6 33.5 3.8 29 4 24.2 C4.1 22 7.2 22 7.3 24.2 C7.4 27.5 8.8 30 11.5 31.2 Z"/>
    </g>
    <path class="s" d="M8 41 C7 34 10 28 17 27 L26 24.5 C30 24 32 27 32 31 V41.5 A2 2 0 0 1 30 43.5 H10 A2 2 0 0 1 8 41.5 Z"/>
    <path class="dt" d="M12.5 43 C11.5 38 14 33.5 19.5 33"/>
    <g data-part="head">
    <path class="s" d="M21 16 A8 8 0 0 1 35.5 11.5 L40 14 C42.5 14.5 43.5 16 43.5 18 C43.5 21 41.5 22.5 38.5 22.5 H35 A8 8 0 0 1 21 16 Z"/>
    <path class="s a2" d="M24 9.5 C20 9 17.5 12 17.8 17.5 C18 21 20.5 22.5 22.5 20.5 C24 18 25.5 14 26.5 10.5 Z"/>
    <circle class="dot" cx="31" cy="14.5" r="1.2"/>
    <circle class="dot" cx="41.8" cy="16.6" r="1.4"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 0: "M10.4 32.98 L9.18 32.05 Q8.24 31.33 7.54 30.38 Q6.84 29.43 6.42 28.35 Q6 27.26 5.86 26.11 L5.57 23.86", 1: [56, 6.2], 3: [15.8, 6.2], 4: "M23.05 10.55 L21.56 14.88 Q20.99 16.54 21.13 18.29 L21.27 20.04", 7: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, tail: "base", head: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "woof", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
