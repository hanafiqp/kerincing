// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "calendar-day-11", label: "Calendar day 11", group: "Calendar days", story: "Page for day 11", color: "#FFA51F", accent: "#4B5BD6",
  body: "paper", size: 0.3,
  glass: { front: ["sheet"], back: ["pins"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="sheet">
    <path class="sh" d="M10 8 H38 A6 6 0 0 1 44 14 V38 A6 6 0 0 1 38 44 H10 A6 6 0 0 1 4 38 V14 A6 6 0 0 1 10 8 Z" fill="#c17f23" transform="translate(0 1.6)"/>
    <path d="M10 8 H38 A6 6 0 0 1 44 14 V38 A6 6 0 0 1 38 44 H10 A6 6 0 0 1 4 38 V14 A6 6 0 0 1 10 8 Z" fill="#FFA51F"/>
    <path d="M11.78 24.36 L16.95 21.07 L16.95 38.93 M28.23 24.36 L33.4 21.07 L33.4 38.93" fill="none" stroke="#fff" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/>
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
    <path class="ko" d="M12.68 25.78 Q13.11 26.46 13.79 26.03 L13.79 26.02 Q14.47 25.6 14.47 26.4 L14.47 36.63 Q14.47 38.93 16.77 38.93 L17.13 38.93 Q19.43 38.93 19.43 36.63 L19.43 17.34 Q19.43 16.54 18.76 16.97 L12.39 21.03 Q10.45 22.26 11.68 24.2 Z"/>
    <path class="ko" d="M29.13 25.78 Q29.56 26.46 30.24 26.03 L30.24 26.02 Q30.92 25.6 30.92 26.4 L30.92 36.63 Q30.92 38.93 33.22 38.93 L33.58 38.93 Q35.88 38.93 35.88 36.63 L35.88 17.34 Q35.88 16.54 35.21 16.97 L28.84 21.03 Q26.9 22.26 28.13 24.2 Z"/>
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
    <path d="M11.78 24.36 L16.95 21.07 L16.95 38.93 M28.23 24.36 L33.4 21.07 L33.4 38.93"/>
    </g>
    <g data-part="pins">
    <path class="s ac" d="M14 3 H14.4 A2.6 2.6 0 0 1 17 5.6 V10.8 A2.6 2.6 0 0 1 14.4 13.4 H14 A2.6 2.6 0 0 1 11.4 10.8 V5.6 A2.6 2.6 0 0 1 14 3 Z"/>
    <path class="s ac" d="M33.6 3 H34 A2.6 2.6 0 0 1 36.6 5.6 V10.8 A2.6 2.6 0 0 1 34 13.4 H33.6 A2.6 2.6 0 0 1 31 10.8 V5.6 A2.6 2.6 0 0 1 33.6 3 Z"/>
    </g>
    </g>`,
  pen: { 0: [39.2, 7.4] },
  parts: { all: null, sheet: "all", pins: "all" },
  motion: [
    { verb: "press", part: "all", depth: 1.8, sfx: "rustle" },
  ],
};
