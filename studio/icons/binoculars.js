// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "binoculars", label: "Binoculars", group: "Camping", story: "Focuses on the horizon", color: "#4B5BD6", accent: "#FF8A3D",
  body: "metal", size: 0.8,
  glass: { front: ["body"], back: ["mid"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="body">
    <path class="sh" d="M8 11 A4 4 0 0 1 12 7 H17 A4 4 0 0 1 21 11 V38 A3 3 0 0 1 18 41 H6.6 A3 3 0 0 1 3.6 38 V30 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M8 11 A4 4 0 0 1 12 7 H17 A4 4 0 0 1 21 11 V38 A3 3 0 0 1 18 41 H6.6 A3 3 0 0 1 3.6 38 V30 Z" fill="#4B5BD6"/>
    <path class="sh" d="M40 11 A4 4 0 0 0 36 7 H31 A4 4 0 0 0 27 11 V38 A3 3 0 0 0 30 41 H41.4 A3 3 0 0 0 44.4 38 V30 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M40 11 A4 4 0 0 0 36 7 H31 A4 4 0 0 0 27 11 V38 A3 3 0 0 0 30 41 H41.4 A3 3 0 0 0 44.4 38 V30 Z" fill="#4B5BD6"/>
    <path d="M5 32 L20 32 M28 32 L43 32" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="mid">
    <path class="sh" d="M22 16 H26 A2 2 0 0 1 28 18 V26 A2 2 0 0 1 26 28 H22 A2 2 0 0 1 20 26 V18 A2 2 0 0 1 22 16 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M22 16 H26 A2 2 0 0 1 28 18 V26 A2 2 0 0 1 26 28 H22 A2 2 0 0 1 20 26 V18 A2 2 0 0 1 22 16 Z" fill="#FF8A3D"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="body">
    <path class="gap" d="M8 11 A4 4 0 0 1 12 7 H17 A4 4 0 0 1 21 11 V38 A3 3 0 0 1 18 41 H6.6 A3 3 0 0 1 3.6 38 V30 Z"/>
    <path d="M8 11 A4 4 0 0 1 12 7 H17 A4 4 0 0 1 21 11 V38 A3 3 0 0 1 18 41 H6.6 A3 3 0 0 1 3.6 38 V30 Z"/>
    <path class="gap" d="M40 11 A4 4 0 0 0 36 7 H31 A4 4 0 0 0 27 11 V38 A3 3 0 0 0 30 41 H41.4 A3 3 0 0 0 44.4 38 V30 Z"/>
    <path d="M40 11 A4 4 0 0 0 36 7 H31 A4 4 0 0 0 27 11 V38 A3 3 0 0 0 30 41 H41.4 A3 3 0 0 0 44.4 38 V30 Z"/>
    <path class="ko" d="M5 32.1 Q5 33.4 6.3 33.4 L18.7 33.4 Q20 33.4 20 32.1 L20 31.9 Q20 30.6 18.7 30.6 L6.3 30.6 Q5 30.6 5 31.9 Z"/>
    <path class="ko" d="M28 32.1 Q28 33.4 29.3 33.4 L41.7 33.4 Q43 33.4 43 32.1 L43 31.9 Q43 30.6 41.7 30.6 L29.3 30.6 Q28 30.6 28 31.9 Z"/>
    </g>
    <g data-part="mid">
    <path class="gap" d="M22 16 H26 A2 2 0 0 1 28 18 V26 A2 2 0 0 1 26 28 H22 A2 2 0 0 1 20 26 V18 A2 2 0 0 1 22 16 Z"/>
    <path d="M22 16 H26 A2 2 0 0 1 28 18 V26 A2 2 0 0 1 26 28 H22 A2 2 0 0 1 20 26 V18 A2 2 0 0 1 22 16 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="body">
    <path class="s" d="M8 11 A4 4 0 0 1 12 7 H17 A4 4 0 0 1 21 11 V38 A3 3 0 0 1 18 41 H6.6 A3 3 0 0 1 3.6 38 V30 Z"/>
    <path class="s" d="M40 11 A4 4 0 0 0 36 7 H31 A4 4 0 0 0 27 11 V38 A3 3 0 0 0 30 41 H41.4 A3 3 0 0 0 44.4 38 V30 Z"/>
    <path d="M5 32 L20 32 M28 32 L43 32"/>
    </g>
    <g data-part="mid">
    <path class="s ac" d="M22 16 H26 A2 2 0 0 1 28 18 V26 A2 2 0 0 1 26 28 H22 A2 2 0 0 1 20 26 V18 A2 2 0 0 1 22 16 Z"/>
    </g>
    </g>`,
  pen: { 0: [8, 6.6], 1: [83.6, 6.6] },
  parts: { all: null, body: "all", mid: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 42], amp: 5, cycles: 2, tone: "none", sfx: "click" },
  ],
};
