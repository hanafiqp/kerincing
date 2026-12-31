// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "gift-wrap-search", label: "Gift wrap search", group: "Tickets & parcels", story: "Ribbon bounces, lens looks round", color: "#E64980", accent: "#46C8FF", accent2: "#FFC233",
  body: "paper", size: 0.5,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="sheet">
    <path class="sh" d="M12 7 H40 V33 L36.5 31.5 L33 33 L29.5 31.5 L26 33 L22.5 31.5 L19 33 L15.5 31.5 L12 33 Z" fill="#B82A5E" transform="translate(0 1.4)"/>
    <path d="M12 7 H40 V33 L36.5 31.5 L33 33 L29.5 31.5 L26 33 L22.5 31.5 L19 33 L15.5 31.5 L12 33 Z" fill="#E64980"/>
    <path class="dt" d="M17 15 l-3 6 h2.2 l3 -6 Z M17 23 l-3 6 h2.2 l3 -6 Z" fill="#FFE3EE" opacity=".55"/>
    <path class="dt" d="M23 15 l-3 6 h2.2 l3 -6 Z M23 23 l-3 6 h2.2 l3 -6 Z" fill="#FFE3EE" opacity=".55"/>
    <path class="dt" d="M29 15 l-3 6 h2.2 l3 -6 Z M29 23 l-3 6 h2.2 l3 -6 Z" fill="#FFE3EE" opacity=".55"/>
    <path class="dt" d="M35 15 l-3 6 h2.2 l3 -6 Z M35 23 l-3 6 h2.2 l3 -6 Z" fill="#FFE3EE" opacity=".55"/>
    <g data-part="bow">
    <path class="sh" d="M26 25.5 L20.5 22 A1.8 1.8 0 0 0 18 23.6 V29.4 A1.8 1.8 0 0 0 20.5 31 L26 27.5 L31.5 31 A1.8 1.8 0 0 0 34 29.4 V23.6 A1.8 1.8 0 0 0 31.5 22 Z" fill="#D99A00" transform="translate(0 1)"/>
    <path d="M26 25.5 L20.5 22 A1.8 1.8 0 0 0 18 23.6 V29.4 A1.8 1.8 0 0 0 20.5 31 L26 27.5 L31.5 31 A1.8 1.8 0 0 0 34 29.4 V23.6 A1.8 1.8 0 0 0 31.5 22 Z" fill="#FFC233"/>
    <circle cx="26" cy="26.5" r="2.2" fill="#D99A00"/>
    </g>
    </g>
    <path class="sh" d="M9 5.5 H40 A4.5 4.5 0 0 1 40 14.5 H9 A4.5 4.5 0 0 1 9 5.5 Z" fill="#B82A5E" transform="translate(0 1.4)"/>
    <path d="M9 5.5 H40 A4.5 4.5 0 0 1 40 14.5 H9 A4.5 4.5 0 0 1 9 5.5 Z" fill="#E64980"/>
    <rect class="hl" x="15" y="7.4" width="18" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <g data-part="cap">
    <path d="M9 5.5 A4.5 4.5 0 1 1 9 14.5 A4.5 4.5 0 1 1 9 5.5 Z" fill="#FFE3EE"/>
    <circle cx="9" cy="10" r="1.8" fill="#B82A5E"/>
    <rect x="8.2" y="6.4" width="1.6" height="2.2" rx=".8" fill="#B82A5E"/>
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
    <g data-part="sheet">
    <path d="M12 7 H40 V33 L36.5 31.5 L33 33 L29.5 31.5 L26 33 L22.5 31.5 L19 33 L15.5 31.5 L12 33 Z"/>
    <g data-part="bow">
    <path class="ko" d="M26 25.5 L20.5 22 A1.8 1.8 0 0 0 18 23.6 V29.4 A1.8 1.8 0 0 0 20.5 31 L26 27.5 L31.5 31 A1.8 1.8 0 0 0 34 29.4 V23.6 A1.8 1.8 0 0 0 31.5 22 Z"/>
    <circle cx="26" cy="26.5" r="2"/>
    </g>
    </g>
    <path class="gap" d="M9 5.5 H40 A4.5 4.5 0 0 1 40 14.5 H9 A4.5 4.5 0 0 1 9 5.5 Z"/>
    <path d="M9 5.5 H40 A4.5 4.5 0 0 1 40 14.5 H9 A4.5 4.5 0 0 1 9 5.5 Z"/>
    <g data-part="cap">
    <path class="gap" d="M9 5.5 A4.5 4.5 0 1 1 9 14.5 A4.5 4.5 0 1 1 9 5.5 Z"/>
    <path class="ko" d="M9 5.5 A4.5 4.5 0 1 1 9 14.5 A4.5 4.5 0 1 1 9 5.5 Z"/>
    <circle cx="9" cy="10" r="1.8"/>
    <rect x="8.2" y="6.4" width="1.6" height="2.2" rx=".8"/>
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
    <g data-part="sheet">
    <path class="s" d="M12 7 H40 V33 L36.5 31.5 L33 33 L29.5 31.5 L26 33 L22.5 31.5 L19 33 L15.5 31.5 L12 33 Z"/>
    <g data-part="bow">
    <path class="s a2" d="M26 25.5 L20.5 22 A1.8 1.8 0 0 0 18 23.6 V29.4 A1.8 1.8 0 0 0 20.5 31 L26 27.5 L31.5 31 A1.8 1.8 0 0 0 34 29.4 V23.6 A1.8 1.8 0 0 0 31.5 22 Z"/>
    </g>
    </g>
    <path class="s" d="M9 5.5 H40 A4.5 4.5 0 0 1 40 14.5 H9 A4.5 4.5 0 0 1 9 5.5 Z"/>
    <g data-part="cap">
    <path class="s lt" d="M9 5.5 A4.5 4.5 0 1 1 9 14.5 A4.5 4.5 0 1 1 9 5.5 Z"/>
    <circle class="dot" cx="9" cy="8.2" r="1"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 0: [88.4, 7.4], 2: [17.6, 6.5], 5: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, sheet: "base", bow: "sheet", cap: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, -2.4], hold: 50, sfx: "rustle", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
