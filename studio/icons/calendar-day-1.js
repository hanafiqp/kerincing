// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "calendar-day-1", label: "Calendar day 1", group: "Calendar days", story: "Page for day 1", color: "#FF8F4A", accent: "#4B5BD6",
  body: "paper", size: 0.3,
  glass: { front: ["sheet"], back: ["pins"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="sheet">
    <path class="sh" d="M10 8 H38 A6 6 0 0 1 44 14 V38 A6 6 0 0 1 38 44 H10 A6 6 0 0 1 4 38 V14 A6 6 0 0 1 10 8 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M10 8 H38 A6 6 0 0 1 44 14 V38 A6 6 0 0 1 38 44 H10 A6 6 0 0 1 4 38 V14 A6 6 0 0 1 10 8 Z" fill="#FF8F4A"/>
    <path d="M19.24 23.28 L25.4 19.36 L25.4 40.64" fill="none" stroke="#fff" stroke-width="5.4" stroke-linecap="round" stroke-linejoin="round"/>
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
    <path class="ko" d="M20.27 24.9 Q20.81 25.74 21.64 25.21 L21.81 25.1 Q22.48 24.67 22.48 25.47 L22.48 37.94 Q22.48 40.64 25.18 40.64 L25.62 40.64 Q28.32 40.64 28.32 37.94 L28.32 14.85 Q28.32 14.05 27.64 14.48 L19.95 19.37 Q17.67 20.82 19.12 23.1 Z"/>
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
    <path d="M19.24 23.28 L25.4 19.36 L25.4 40.64"/>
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
