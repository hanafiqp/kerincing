// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "checkered-flag", label: "Checkered flag", group: "Sports", story: "First over the line", color: "#7C8DB5", accent: "#FF8A3D",
  body: "cloth", size: 0.4,
  glass: { front: ["flag"], back: ["pole"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="pole">
    <path class="sh" d="M5.7 4 A2.3 2.3 0 0 1 10.3 4 L10.3 44.4 A2.3 2.3 0 0 1 5.7 44.4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M5.7 4 A2.3 2.3 0 0 1 10.3 4 L10.3 44.4 A2.3 2.3 0 0 1 5.7 44.4 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="flag">
    <path class="sh" d="M10 6 C18 2.6 27 10 43 5.4 V28 C27 33 18 25.6 10 29 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M10 6 C18 2.6 27 10 43 5.4 V28 C27 33 18 25.6 10 29 Z" fill="#7C8DB5"/>
    <path d="M18 5 C21 5.6 24 6.6 27 7 V14.6 C24 14.4 21 13.4 18 12.8 Z" fill="#e2e6ef"/>
    <path d="M35 7 L43 5.4 V13 L35 14.8 Z" fill="#e2e6ef"/>
    <path d="M10 13.6 L18 12.8 V20.6 L10 21.4 Z" fill="#e2e6ef"/>
    <path d="M27 14.6 L35 14.8 V22.6 L27 22.4 Z" fill="#e2e6ef"/>
    <path d="M18 20.6 C21 21 24 22 27 22.4 V30 C24 29.6 21 28.6 18 28 Z" fill="#e2e6ef"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="pole">
    <path class="gap" d="M5.7 4 A2.3 2.3 0 0 1 10.3 4 L10.3 44.4 A2.3 2.3 0 0 1 5.7 44.4 Z"/>
    <path d="M5.7 4 A2.3 2.3 0 0 1 10.3 4 L10.3 44.4 A2.3 2.3 0 0 1 5.7 44.4 Z"/>
    </g>
    <g data-part="flag">
    <path class="gap" d="M10 6 C18 2.6 27 10 43 5.4 V28 C27 33 18 25.6 10 29 Z"/>
    <path d="M10 6 C18 2.6 27 10 43 5.4 V28 C27 33 18 25.6 10 29 Z"/>
    <path class="ko" d="M18 5 C21 5.6 24 6.6 27 7 V14.6 C24 14.4 21 13.4 18 12.8 Z"/>
    <path class="ko" d="M35 7 L43 5.4 V13 L35 14.8 Z"/>
    <path class="ko" d="M10 13.6 L18 12.8 V20.6 L10 21.4 Z"/>
    <path class="ko" d="M27 14.6 L35 14.8 V22.6 L27 22.4 Z"/>
    <path class="ko" d="M18 20.6 C21 21 24 22 27 22.4 V30 C24 29.6 21 28.6 18 28 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="pole">
    <path class="s ac" d="M5.7 4 A2.3 2.3 0 0 1 10.3 4 L10.3 44.4 A2.3 2.3 0 0 1 5.7 44.4 Z"/>
    </g>
    <g data-part="flag">
    <path class="s" d="M10 6 C18 2.6 27 10 43 5.4 V28 C27 33 18 25.6 10 29 Z"/>
    <path class="s lt" d="M18 5 C21 5.6 24 6.6 27 7 V14.6 C24 14.4 21 13.4 18 12.8 Z"/>
    <path class="s lt" d="M35 7 L43 5.4 V13 L35 14.8 Z"/>
    <path class="s lt" d="M10 13.6 L18 12.8 V20.6 L10 21.4 Z"/>
    <path class="s lt" d="M27 14.6 L35 14.8 V22.6 L27 22.4 Z"/>
    <path class="s lt" d="M18 20.6 C21 21 24 22 27 22.4 V30 C24 29.6 21 28.6 18 28 Z"/>
    </g>
    </g>`,
  pen: { 0: "M8 3.2 L8 45.2", 1: [24.2, 7.4], 3: "M39 13.5 L39 10.04 L42.5 9.3" },
  parts: { all: null, pole: "all", flag: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [8, 44], amp: 10, cycles: 3, tone: "none", sfx: "cheer" },
  ],
};
