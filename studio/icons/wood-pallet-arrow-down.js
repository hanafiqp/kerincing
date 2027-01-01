// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "wood-pallet-arrow-down", label: "Wood pallet arrow down", group: "Stock & transport actions", story: "Pallet lands, arrow darts", color: "#C98A3A", accent: "#5B7CFF", accent2: "#A9683A",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#5B7CFF"/>
    <path d="M35.6 30.5 Q34.15 30.5 34.15 31.95 L34.15 36.85 Q34.15 38.3 35.6 38.3 L35.6 38.3 Q37.05 38.3 37.05 36.85 L37.05 31.95 Q37.05 30.5 35.6 30.5 Z" fill="#fff"/>
    <path d="M39.1 35 Q38.07 33.97 37.05 35 L36.17 35.88 Q35.6 36.45 35.03 35.88 L34.15 35 Q33.13 33.97 32.1 35 L32.1 35 Q31.07 36.03 32.1 37.05 L35.03 39.98 Q35.6 40.55 36.17 39.98 L39.1 37.05 Q40.13 36.03 39.1 35 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M35.6 30.5 Q34.15 30.5 34.15 31.95 L34.15 36.85 Q34.15 38.3 35.6 38.3 L35.6 38.3 Q37.05 38.3 37.05 36.85 L37.05 31.95 Q37.05 30.5 35.6 30.5 Z"/>
    <path class="ko" d="M39.1 35 Q38.07 33.97 37.05 35 L36.17 35.88 Q35.6 36.45 35.03 35.88 L34.15 35 Q33.13 33.97 32.1 35 L32.1 35 Q31.07 36.03 32.1 37.05 L35.03 39.98 Q35.6 40.55 36.17 39.98 L39.1 37.05 Q40.13 36.03 39.1 35 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M35.6 30.5 L35.6 38.3 M39.1 35 L35.6 38.5 L32.1 35"/>
    </g>`,
  pen: { 0: "M4.3 16.7 L43.7 16.7", 1: "M4.3 37.7 L43.7 37.7", 2: [9.8, 6.2], 6: [10.4, 6.2] },
  parts: { base: null, all: "base", slats: "all", blocks: "all", mark: null },
  motion: [
    { verb: "slide", by: [0, 2], hold: 50, sfx: "knock", part: "base" },
    { part: "mark", verb: "slide", by: [0, 3.4], hold: 70, sfx: "fall", delay: 150 },
  ],
};
