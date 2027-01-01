// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "wood-pallet-search", label: "Wood pallet search", group: "Stock & transport actions", story: "Pallet lands, lens looks round", color: "#C98A3A", accent: "#46C8FF", accent2: "#A9683A",
  body: "wood", size: 1.4,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="all">
    <g data-part="slats">
    <path class="sh" d="M5 13 H43 A2 2 0 0 1 45 15 V18.4 A2 2 0 0 1 43 20.4 H5 A2 2 0 0 1 3 18.4 V15 A2 2 0 0 1 5 13 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M5 13 H43 A2 2 0 0 1 45 15 V18.4 A2 2 0 0 1 43 20.4 H5 A2 2 0 0 1 3 18.4 V15 A2 2 0 0 1 5 13 Z" fill="#C98A3A"/>
    <path class="sh" d="M5 34 H43 A2 2 0 0 1 45 36 V39.4 A2 2 0 0 1 43 41.4 H5 A2 2 0 0 1 3 39.4 V36 A2 2 0 0 1 5 34 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M5 34 H43 A2 2 0 0 1 45 36 V39.4 A2 2 0 0 1 43 41.4 H5 A2 2 0 0 1 3 39.4 V36 A2 2 0 0 1 5 34 Z" fill="#C98A3A"/>
    </g>
    <g data-part="blocks">
    <path class="sh" d="M5.4 20 H11.6 A1.4 1.4 0 0 1 13 21.4 V33.2 A1.4 1.4 0 0 1 11.6 34.6 H5.4 A1.4 1.4 0 0 1 4 33.2 V21.4 A1.4 1.4 0 0 1 5.4 20 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M5.4 20 H11.6 A1.4 1.4 0 0 1 13 21.4 V33.2 A1.4 1.4 0 0 1 11.6 34.6 H5.4 A1.4 1.4 0 0 1 4 33.2 V21.4 A1.4 1.4 0 0 1 5.4 20 Z" fill="#A9683A"/>
    <path class="sh" d="M20.9 20 H27.1 A1.4 1.4 0 0 1 28.5 21.4 V33.2 A1.4 1.4 0 0 1 27.1 34.6 H20.9 A1.4 1.4 0 0 1 19.5 33.2 V21.4 A1.4 1.4 0 0 1 20.9 20 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M20.9 20 H27.1 A1.4 1.4 0 0 1 28.5 21.4 V33.2 A1.4 1.4 0 0 1 27.1 34.6 H20.9 A1.4 1.4 0 0 1 19.5 33.2 V21.4 A1.4 1.4 0 0 1 20.9 20 Z" fill="#A9683A"/>
    <path class="sh" d="M36.4 20 H42.6 A1.4 1.4 0 0 1 44 21.4 V33.2 A1.4 1.4 0 0 1 42.6 34.6 H36.4 A1.4 1.4 0 0 1 35 33.2 V21.4 A1.4 1.4 0 0 1 36.4 20 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M36.4 20 H42.6 A1.4 1.4 0 0 1 44 21.4 V33.2 A1.4 1.4 0 0 1 42.6 34.6 H36.4 A1.4 1.4 0 0 1 35 33.2 V21.4 A1.4 1.4 0 0 1 36.4 20 Z" fill="#A9683A"/>
    <path d="M8.5 25 L8.5 29 M24 25 L24 29 M39.5 25 L39.5 29" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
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
    <g data-part="all">
    <g data-part="slats">
    <path class="gap" d="M5 13 H43 A2 2 0 0 1 45 15 V18.4 A2 2 0 0 1 43 20.4 H5 A2 2 0 0 1 3 18.4 V15 A2 2 0 0 1 5 13 Z"/>
    <path d="M5 13 H43 A2 2 0 0 1 45 15 V18.4 A2 2 0 0 1 43 20.4 H5 A2 2 0 0 1 3 18.4 V15 A2 2 0 0 1 5 13 Z"/>
    <path class="gap" d="M5 34 H43 A2 2 0 0 1 45 36 V39.4 A2 2 0 0 1 43 41.4 H5 A2 2 0 0 1 3 39.4 V36 A2 2 0 0 1 5 34 Z"/>
    <path d="M5 34 H43 A2 2 0 0 1 45 36 V39.4 A2 2 0 0 1 43 41.4 H5 A2 2 0 0 1 3 39.4 V36 A2 2 0 0 1 5 34 Z"/>
    </g>
    <g data-part="blocks">
    <path class="gap" d="M5.4 20 H11.6 A1.4 1.4 0 0 1 13 21.4 V33.2 A1.4 1.4 0 0 1 11.6 34.6 H5.4 A1.4 1.4 0 0 1 4 33.2 V21.4 A1.4 1.4 0 0 1 5.4 20 Z"/>
    <path d="M5.4 20 H11.6 A1.4 1.4 0 0 1 13 21.4 V33.2 A1.4 1.4 0 0 1 11.6 34.6 H5.4 A1.4 1.4 0 0 1 4 33.2 V21.4 A1.4 1.4 0 0 1 5.4 20 Z"/>
    <path class="gap" d="M20.9 20 H27.1 A1.4 1.4 0 0 1 28.5 21.4 V33.2 A1.4 1.4 0 0 1 27.1 34.6 H20.9 A1.4 1.4 0 0 1 19.5 33.2 V21.4 A1.4 1.4 0 0 1 20.9 20 Z"/>
    <path d="M20.9 20 H27.1 A1.4 1.4 0 0 1 28.5 21.4 V33.2 A1.4 1.4 0 0 1 27.1 34.6 H20.9 A1.4 1.4 0 0 1 19.5 33.2 V21.4 A1.4 1.4 0 0 1 20.9 20 Z"/>
    <path class="gap" d="M36.4 20 H42.6 A1.4 1.4 0 0 1 44 21.4 V33.2 A1.4 1.4 0 0 1 42.6 34.6 H36.4 A1.4 1.4 0 0 1 35 33.2 V21.4 A1.4 1.4 0 0 1 36.4 20 Z"/>
    <path d="M36.4 20 H42.6 A1.4 1.4 0 0 1 44 21.4 V33.2 A1.4 1.4 0 0 1 42.6 34.6 H36.4 A1.4 1.4 0 0 1 35 33.2 V21.4 A1.4 1.4 0 0 1 36.4 20 Z"/>
    <path class="ko" d="M8.4 25 Q7.1 25 7.1 26.3 L7.1 27.7 Q7.1 29 8.4 29 L8.6 29 Q9.9 29 9.9 27.7 L9.9 26.3 Q9.9 25 8.6 25 Z"/>
    <path class="ko" d="M23.9 25 Q22.6 25 22.6 26.3 L22.6 27.7 Q22.6 29 23.9 29 L24.1 29 Q25.4 29 25.4 27.7 L25.4 26.3 Q25.4 25 24.1 25 Z"/>
    <path class="ko" d="M39.4 25 Q38.1 25 38.1 26.3 L38.1 27.7 Q38.1 29 39.4 29 L39.6 29 Q40.9 29 40.9 27.7 L40.9 26.3 Q40.9 25 39.6 25 Z"/>
    </g>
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
    <g data-part="all">
    <g data-part="slats">
    <path class="s" d="M5 13 H43 A2 2 0 0 1 45 15 V18.4 A2 2 0 0 1 43 20.4 H5 A2 2 0 0 1 3 18.4 V15 A2 2 0 0 1 5 13 Z"/>
    <path class="s" d="M5 34 H43 A2 2 0 0 1 45 36 V39.4 A2 2 0 0 1 43 41.4 H5 A2 2 0 0 1 3 39.4 V36 A2 2 0 0 1 5 34 Z"/>
    </g>
    <g data-part="blocks">
    <path class="s a2" d="M5.4 20 H11.6 A1.4 1.4 0 0 1 13 21.4 V33.2 A1.4 1.4 0 0 1 11.6 34.6 H5.4 A1.4 1.4 0 0 1 4 33.2 V21.4 A1.4 1.4 0 0 1 5.4 20 Z"/>
    <path class="s a2" d="M20.9 20 H27.1 A1.4 1.4 0 0 1 28.5 21.4 V33.2 A1.4 1.4 0 0 1 27.1 34.6 H20.9 A1.4 1.4 0 0 1 19.5 33.2 V21.4 A1.4 1.4 0 0 1 20.9 20 Z"/>
    <path class="s a2" d="M36.4 20 H42.6 A1.4 1.4 0 0 1 44 21.4 V33.2 A1.4 1.4 0 0 1 42.6 34.6 H36.4 A1.4 1.4 0 0 1 35 33.2 V21.4 A1.4 1.4 0 0 1 36.4 20 Z"/>
    <path d="M8.5 25 L8.5 29 M24 25 L24 29 M39.5 25 L39.5 29"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 0: "M4.3 16.7 L43.7 16.7", 1: "M4.3 37.7 L43.7 37.7", 2: [9.8, 6.2], 4: [9.8, 6.2], 6: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, all: "base", slats: "all", blocks: "all", mark: null },
  motion: [
    { verb: "slide", by: [0, 2], hold: 50, sfx: "knock", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
