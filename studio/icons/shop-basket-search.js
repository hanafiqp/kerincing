// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "shop-basket-search", label: "Shopping basket search", group: "Checkout actions", story: "Basket swings, lens looks round", color: "#E5484D", accent: "#46C8FF", accent2: "#7BC74D",
  body: "plastic", size: 0.6,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="apple">
    <path class="sh" d="M22 13.5 C25 13.5 27.5 15.5 27.5 19 C27.5 22.5 25 25 22 25 C19 25 16.5 22.5 16.5 19 C16.5 15.5 19 13.5 22 13.5 Z" fill="#55A02E" transform="translate(0 1)"/>
    <path d="M22 13.5 C25 13.5 27.5 15.5 27.5 19 C27.5 22.5 25 25 22 25 C19 25 16.5 22.5 16.5 19 C16.5 15.5 19 13.5 22 13.5 Z" fill="#7BC74D"/>
    <path d="M22 14 C22.5 11.5 24 10.5 26 10.5 C25.6 12.4 24.4 13.6 22 14 Z" fill="#3E8A22"/>
    </g>
    <path class="sh" d="M8.5 22 H39.5 L37.2 40.6 A3 3 0 0 1 34.2 43.2 H13.8 A3 3 0 0 1 10.8 40.6 Z" fill="#B92D33" transform="translate(0 1.6)"/>
    <path d="M8.5 22 H39.5 L37.2 40.6 A3 3 0 0 1 34.2 43.2 H13.8 A3 3 0 0 1 10.8 40.6 Z" fill="#E5484D"/>
    <path class="dt" d="M14.5 28 h3 v10 h-3 Z M22.5 28 h3 v10 h-3 Z M30.5 28 h3 v10 h-3 Z" fill="#B92D33"/>
    <path d="M8 19 H40 A2 2 0 0 1 42 21 V22.5 A2 2 0 0 1 40 24.5 H8 A2 2 0 0 1 6 22.5 V21 A2 2 0 0 1 8 19 Z" fill="#B92D33"/>
    <rect class="hl" x="11" y="20.2" width="12" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <g data-part="handle">
    <path d="M13 20 V14 A6 6 0 0 1 19 8 H29 A6 6 0 0 1 35 14 V20 H31.6 V14 A2.6 2.6 0 0 0 29 11.4 H19 A2.6 2.6 0 0 0 16.4 14 V20 Z" fill="#E5484D"/>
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
    <g data-part="apple">
    <path class="gap" d="M22 13.5 C25 13.5 27.5 15.5 27.5 19 C27.5 22.5 25 25 22 25 C19 25 16.5 22.5 16.5 19 C16.5 15.5 19 13.5 22 13.5 Z"/>
    <path d="M22 13.5 C25 13.5 27.5 15.5 27.5 19 C27.5 22.5 25 25 22 25 C19 25 16.5 22.5 16.5 19 C16.5 15.5 19 13.5 22 13.5 Z"/>
    </g>
    <path class="gap" d="M8.5 22 H39.5 L37.2 40.6 A3 3 0 0 1 34.2 43.2 H13.8 A3 3 0 0 1 10.8 40.6 Z"/>
    <path d="M8.5 22 H39.5 L37.2 40.6 A3 3 0 0 1 34.2 43.2 H13.8 A3 3 0 0 1 10.8 40.6 Z"/>
    <path class="ko" d="M14.5 28 h3 v10 h-3 Z M22.5 28 h3 v10 h-3 Z M30.5 28 h3 v10 h-3 Z"/>
    <path class="gap" d="M8 19 H40 A2 2 0 0 1 42 21 V22.5 A2 2 0 0 1 40 24.5 H8 A2 2 0 0 1 6 22.5 V21 A2 2 0 0 1 8 19 Z"/>
    <path d="M8 19 H40 A2 2 0 0 1 42 21 V22.5 A2 2 0 0 1 40 24.5 H8 A2 2 0 0 1 6 22.5 V21 A2 2 0 0 1 8 19 Z"/>
    <g data-part="handle">
    <path class="gap" d="M13 20 V14 A6 6 0 0 1 19 8 H29 A6 6 0 0 1 35 14 V20 H31.6 V14 A2.6 2.6 0 0 0 29 11.4 H19 A2.6 2.6 0 0 0 16.4 14 V20 Z"/>
    <path d="M13 20 V14 A6 6 0 0 1 19 8 H29 A6 6 0 0 1 35 14 V20 H31.6 V14 A2.6 2.6 0 0 0 29 11.4 H19 A2.6 2.6 0 0 0 16.4 14 V20 Z"/>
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
    <g data-part="apple">
    <path class="s a2" d="M22 13.5 C25 13.5 27.5 15.5 27.5 19 C27.5 22.5 25 25 22 25 C19 25 16.5 22.5 16.5 19 C16.5 15.5 19 13.5 22 13.5 Z"/>
    </g>
    <path class="s" d="M8.5 22 H39.5 L37.2 40.6 A3 3 0 0 1 34.2 43.2 H13.8 A3 3 0 0 1 10.8 40.6 Z"/>
    <path d="M19 29 V37 M29 29 V37"/>
    <path class="s" d="M8 19 H40 A2 2 0 0 1 42 21 V22.5 A2 2 0 0 1 40 24.5 H8 A2 2 0 0 1 6 22.5 V21 A2 2 0 0 1 8 19 Z"/>
    <g data-part="handle">
    <path d="M14.7 20 V14 A4.3 4.3 0 0 1 19 9.7 H29 A4.3 4.3 0 0 1 33.3 14 V20"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 1: [55.4, 6.9], 3: "M7.3 21.75 L40.7 21.75", 5: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, apple: "base", handle: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "rattle", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
