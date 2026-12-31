// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "calendar-day-7", label: "Calendar day 7", group: "Calendar days", story: "Page for day 7", color: "#9B6BFF", accent: "#4B5BD6",
  body: "paper", size: 0.3,
  glass: { front: ["sheet"], back: ["pins"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="sheet">
    <path class="sh" d="M10 8 H38 A6 6 0 0 1 44 14 V38 A6 6 0 0 1 38 44 H10 A6 6 0 0 1 4 38 V14 A6 6 0 0 1 10 8 Z" fill="#7754c9" transform="translate(0 1.6)"/>
    <path d="M10 8 H38 A6 6 0 0 1 44 14 V38 A6 6 0 0 1 38 44 H10 A6 6 0 0 1 4 38 V14 A6 6 0 0 1 10 8 Z" fill="#9B6BFF"/>
    <path d="M17.28 19.64 L31 19.64 L22.04 40.64" fill="none" stroke="#fff" stroke-width="5.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="pins">
    <path class="sh" d="M14 3 H14.4 A2.6 2.6 0 0 1 17 5.6 V10.8 A2.6 2.6 0 0 1 14.4 13.4 H14 A2.6 2.6 0 0 1 11.4 10.8 V5.6 A2.6 2.6 0 0 1 14 3 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M14 3 H14.4 A2.6 2.6 0 0 1 17 5.6 V10.8 A2.6 2.6 0 0 1 14.4 13.4 H14 A2.6 2.6 0 0 1 11.4 10.8 V5.6 A2.6 2.6 0 0 1 14 3 Z" fill="#4B5BD6"/>
    <path class="sh" d="M33.6 3 H34 A2.6 2.6 0 0 1 36.6 5.6 V10.8 A2.6 2.6 0 0 1 34 13.4 H33.6 A2.6 2.6 0 0 1 31 10.8 V5.6 A2.6 2.6 0 0 1 33.6 3 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M33.6 3 H34 A2.6 2.6 0 0 1 36.6 5.6 V10.8 A2.6 2.6 0 0 1 34 13.4 H33.6 A2.6 2.6 0 0 1 31 10.8 V5.6 A2.6 2.6 0 0 1 33.6 3 Z" fill="#4B5BD6"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="sheet">
    <path class="gap" d="M10 8 H38 A6 6 0 0 1 44 14 V38 A6 6 0 0 1 38 44 H10 A6 6 0 0 1 4 38 V14 A6 6 0 0 1 10 8 Z"/>
    <path d="M10 8 H38 A6 6 0 0 1 44 14 V38 A6 6 0 0 1 38 44 H10 A6 6 0 0 1 4 38 V14 A6 6 0 0 1 10 8 Z"/>
    <path class="ko" d="M17.28 19.86 Q17.28 22.56 19.98 22.56 L25.79 22.56 Q26.59 22.56 26.27 23.29 L20.42 37.01 Q19.36 39.5 21.84 40.56 L22.24 40.72 Q24.72 41.78 25.78 39.3 L35.1 17.46 Q35.41 16.72 34.61 16.72 L19.98 16.72 Q17.28 16.72 17.28 19.42 Z"/>
    </g>
    <g data-part="pins">
    <path class="gap" d="M14 3 H14.4 A2.6 2.6 0 0 1 17 5.6 V10.8 A2.6 2.6 0 0 1 14.4 13.4 H14 A2.6 2.6 0 0 1 11.4 10.8 V5.6 A2.6 2.6 0 0 1 14 3 Z"/>
    <path d="M14 3 H14.4 A2.6 2.6 0 0 1 17 5.6 V10.8 A2.6 2.6 0 0 1 14.4 13.4 H14 A2.6 2.6 0 0 1 11.4 10.8 V5.6 A2.6 2.6 0 0 1 14 3 Z"/>
    <path class="gap" d="M33.6 3 H34 A2.6 2.6 0 0 1 36.6 5.6 V10.8 A2.6 2.6 0 0 1 34 13.4 H33.6 A2.6 2.6 0 0 1 31 10.8 V5.6 A2.6 2.6 0 0 1 33.6 3 Z"/>
    <path d="M33.6 3 H34 A2.6 2.6 0 0 1 36.6 5.6 V10.8 A2.6 2.6 0 0 1 34 13.4 H33.6 A2.6 2.6 0 0 1 31 10.8 V5.6 A2.6 2.6 0 0 1 33.6 3 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="sheet">
    <path class="s" d="M10 8 H38 A6 6 0 0 1 44 14 V38 A6 6 0 0 1 38 44 H10 A6 6 0 0 1 4 38 V14 A6 6 0 0 1 10 8 Z"/>
    <path d="M17.28 19.64 L31 19.64 L22.04 40.64"/>
    </g>
    <g data-part="pins">
    <path class="s ac" d="M14 3 H14.4 A2.6 2.6 0 0 1 17 5.6 V10.8 A2.6 2.6 0 0 1 14.4 13.4 H14 A2.6 2.6 0 0 1 11.4 10.8 V5.6 A2.6 2.6 0 0 1 14 3 Z"/>
    <path class="s ac" d="M33.6 3 H34 A2.6 2.6 0 0 1 36.6 5.6 V10.8 A2.6 2.6 0 0 1 34 13.4 H33.6 A2.6 2.6 0 0 1 31 10.8 V5.6 A2.6 2.6 0 0 1 33.6 3 Z"/>
    </g>
    </g>`,
  pen: { 0: [39.2, 7.4] },
  parts: { all: null, sheet: "all", pins: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 6], amp: 5, cycles: 1, tone: "none", sfx: "rustle" },
  ],
};
