// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "beehive", label: "Beehive", group: "Insects & small animals", story: "Buzzes inside", color: "#FFBE2E", accent: "#8A5636",
  body: "paper", size: 0.8,
  glass: { front: ["hive"], back: ["door"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="hive">
    <path class="sh" d="M24 3.6 C31 3.6 34 8 34.6 12 H13.4 C14 8 17 3.6 24 3.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M24 3.6 C31 3.6 34 8 34.6 12 H13.4 C14 8 17 3.6 24 3.6 Z" fill="#FFBE2E"/>
    <path class="sh" d="M13 13.6 H35 A4 4 0 0 1 39 17.6 V18.6 A4 4 0 0 1 35 22.6 H13 A4 4 0 0 1 9 18.6 V17.6 A4 4 0 0 1 13 13.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M13 13.6 H35 A4 4 0 0 1 39 17.6 V18.6 A4 4 0 0 1 35 22.6 H13 A4 4 0 0 1 9 18.6 V17.6 A4 4 0 0 1 13 13.6 Z" fill="#FFBE2E"/>
    <path class="sh" d="M9.6 24.2 H38.4 A4 4 0 0 1 42.4 28.2 V29.2 A4 4 0 0 1 38.4 33.2 H9.6 A4 4 0 0 1 5.6 29.2 V28.2 A4 4 0 0 1 9.6 24.2 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M9.6 24.2 H38.4 A4 4 0 0 1 42.4 28.2 V29.2 A4 4 0 0 1 38.4 33.2 H9.6 A4 4 0 0 1 5.6 29.2 V28.2 A4 4 0 0 1 9.6 24.2 Z" fill="#FFBE2E"/>
    <path class="sh" d="M13 34.8 H35 A4 4 0 0 1 39 38.8 V39.8 A4 4 0 0 1 35 43.8 H13 A4 4 0 0 1 9 39.8 V38.8 A4 4 0 0 1 13 34.8 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M13 34.8 H35 A4 4 0 0 1 39 38.8 V39.8 A4 4 0 0 1 35 43.8 H13 A4 4 0 0 1 9 39.8 V38.8 A4 4 0 0 1 13 34.8 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="door">
    <path class="sh" d="M18.6 32 A5.4 5.4 0 1 0 29.4 32 A5.4 5.4 0 1 0 18.6 32 Z" fill="#6a4534" transform="translate(0 1.6)"/>
    <path d="M18.6 32 A5.4 5.4 0 1 0 29.4 32 A5.4 5.4 0 1 0 18.6 32 Z" fill="#8A5636"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="hive">
    <path class="gap" d="M24 3.6 C31 3.6 34 8 34.6 12 H13.4 C14 8 17 3.6 24 3.6 Z"/>
    <path d="M24 3.6 C31 3.6 34 8 34.6 12 H13.4 C14 8 17 3.6 24 3.6 Z"/>
    <path class="gap" d="M13 13.6 H35 A4 4 0 0 1 39 17.6 V18.6 A4 4 0 0 1 35 22.6 H13 A4 4 0 0 1 9 18.6 V17.6 A4 4 0 0 1 13 13.6 Z"/>
    <path d="M13 13.6 H35 A4 4 0 0 1 39 17.6 V18.6 A4 4 0 0 1 35 22.6 H13 A4 4 0 0 1 9 18.6 V17.6 A4 4 0 0 1 13 13.6 Z"/>
    <path class="gap" d="M9.6 24.2 H38.4 A4 4 0 0 1 42.4 28.2 V29.2 A4 4 0 0 1 38.4 33.2 H9.6 A4 4 0 0 1 5.6 29.2 V28.2 A4 4 0 0 1 9.6 24.2 Z"/>
    <path d="M9.6 24.2 H38.4 A4 4 0 0 1 42.4 28.2 V29.2 A4 4 0 0 1 38.4 33.2 H9.6 A4 4 0 0 1 5.6 29.2 V28.2 A4 4 0 0 1 9.6 24.2 Z"/>
    <path class="gap" d="M13 34.8 H35 A4 4 0 0 1 39 38.8 V39.8 A4 4 0 0 1 35 43.8 H13 A4 4 0 0 1 9 39.8 V38.8 A4 4 0 0 1 13 34.8 Z"/>
    <path d="M13 34.8 H35 A4 4 0 0 1 39 38.8 V39.8 A4 4 0 0 1 35 43.8 H13 A4 4 0 0 1 9 39.8 V38.8 A4 4 0 0 1 13 34.8 Z"/>
    </g>
    <g data-part="door">
    <path class="gap" d="M18.6 32 A5.4 5.4 0 1 0 29.4 32 A5.4 5.4 0 1 0 18.6 32 Z"/>
    <path d="M18.6 32 A5.4 5.4 0 1 0 29.4 32 A5.4 5.4 0 1 0 18.6 32 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="hive">
    <path class="s" d="M24 3.6 C31 3.6 34 8 34.6 12 H13.4 C14 8 17 3.6 24 3.6 Z"/>
    <path class="s" d="M13 13.6 H35 A4 4 0 0 1 39 17.6 V18.6 A4 4 0 0 1 35 22.6 H13 A4 4 0 0 1 9 18.6 V17.6 A4 4 0 0 1 13 13.6 Z"/>
    <path class="s" d="M9.6 24.2 H38.4 A4 4 0 0 1 42.4 28.2 V29.2 A4 4 0 0 1 38.4 33.2 H9.6 A4 4 0 0 1 5.6 29.2 V28.2 A4 4 0 0 1 9.6 24.2 Z"/>
    <path class="s" d="M13 34.8 H35 A4 4 0 0 1 39 38.8 V39.8 A4 4 0 0 1 35 43.8 H13 A4 4 0 0 1 9 39.8 V38.8 A4 4 0 0 1 13 34.8 Z"/>
    </g>
    <g data-part="door">
    <path class="s ac" d="M18.6 32 A5.4 5.4 0 1 0 29.4 32 A5.4 5.4 0 1 0 18.6 32 Z"/>
    </g>
    </g>`,
  pen: { 0: [3.8, 6.2], 3: [37.4, 6.2] },
  parts: { all: null, hive: "all", door: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 44], style: "rattle", amp: 4, cycles: 5, tone: "none", sfx: "buzz" },
  ],
};
