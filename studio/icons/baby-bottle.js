// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "baby-bottle", label: "Baby bottle", group: "Drinks", story: "Bubbles rise", color: "#FF5C93", accent: "#FF8A3D",
  body: "plastic", size: 0.3,
  glass: { front: ["bottle"], back: ["teat", "ring"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="teat">
    <path class="sh" d="M20.6 10 C20.6 7 21.4 3 24 3 C26.6 3 27.4 7 27.4 10 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M20.6 10 C20.6 7 21.4 3 24 3 C26.6 3 27.4 7 27.4 10 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="ring">
    <path class="sh" d="M15.6 10 H32.4 A2.6 2.6 0 0 1 35 12.6 V14.4 A2.6 2.6 0 0 1 32.4 17 H15.6 A2.6 2.6 0 0 1 13 14.4 V12.6 A2.6 2.6 0 0 1 15.6 10 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M15.6 10 H32.4 A2.6 2.6 0 0 1 35 12.6 V14.4 A2.6 2.6 0 0 1 32.4 17 H15.6 A2.6 2.6 0 0 1 13 14.4 V12.6 A2.6 2.6 0 0 1 15.6 10 Z" fill="#4A90FF"/>
    </g>
    <g data-part="bottle">
    <path class="sh" d="M14.6 18.4 H33.4 L35 24 V38.4 A6 6 0 0 1 29 44.4 H19 A6 6 0 0 1 13 38.4 V24 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M14.6 18.4 H33.4 L35 24 V38.4 A6 6 0 0 1 29 44.4 H19 A6 6 0 0 1 13 38.4 V24 Z" fill="#FF5C93"/>
    <path d="M28 27 L33 27 M28 33 L33 33" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="teat">
    <path class="gap" d="M20.6 10 C20.6 7 21.4 3 24 3 C26.6 3 27.4 7 27.4 10 Z"/>
    <path d="M20.6 10 C20.6 7 21.4 3 24 3 C26.6 3 27.4 7 27.4 10 Z"/>
    </g>
    <g data-part="ring">
    <path class="gap" d="M15.6 10 H32.4 A2.6 2.6 0 0 1 35 12.6 V14.4 A2.6 2.6 0 0 1 32.4 17 H15.6 A2.6 2.6 0 0 1 13 14.4 V12.6 A2.6 2.6 0 0 1 15.6 10 Z"/>
    <path d="M15.6 10 H32.4 A2.6 2.6 0 0 1 35 12.6 V14.4 A2.6 2.6 0 0 1 32.4 17 H15.6 A2.6 2.6 0 0 1 13 14.4 V12.6 A2.6 2.6 0 0 1 15.6 10 Z"/>
    </g>
    <g data-part="bottle">
    <path class="gap" d="M14.6 18.4 H33.4 L35 24 V38.4 A6 6 0 0 1 29 44.4 H19 A6 6 0 0 1 13 38.4 V24 Z"/>
    <path d="M14.6 18.4 H33.4 L35 24 V38.4 A6 6 0 0 1 29 44.4 H19 A6 6 0 0 1 13 38.4 V24 Z"/>
    <path class="ko" d="M28 27.12 Q28 28.62 29.5 28.62 L31.5 28.62 Q33 28.62 33 27.12 L33 26.88 Q33 25.38 31.5 25.38 L29.5 25.38 Q28 25.38 28 26.88 Z"/>
    <path class="ko" d="M28 33.12 Q28 34.62 29.5 34.62 L31.5 34.62 Q33 34.62 33 33.12 L33 32.88 Q33 31.38 31.5 31.38 L29.5 31.38 Q28 31.38 28 32.88 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="teat">
    <path class="s ac" d="M20.6 10 C20.6 7 21.4 3 24 3 C26.6 3 27.4 7 27.4 10 Z"/>
    </g>
    <g data-part="ring">
    <path class="s ac" d="M15.6 10 H32.4 A2.6 2.6 0 0 1 35 12.6 V14.4 A2.6 2.6 0 0 1 32.4 17 H15.6 A2.6 2.6 0 0 1 13 14.4 V12.6 A2.6 2.6 0 0 1 15.6 10 Z"/>
    </g>
    <g data-part="bottle">
    <path class="s" d="M14.6 18.4 H33.4 L35 24 V38.4 A6 6 0 0 1 29 44.4 H19 A6 6 0 0 1 13 38.4 V24 Z"/>
    <path d="M28 27 L33 27 M28 33 L33 33"/>
    </g>
    </g>`,
  pen: { 1: "M14.3 13.5 L33.7 13.5", 2: [10.4, 6.4] },
  parts: { all: null, teat: "all", ring: "all", bottle: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], style: "rattle", amp: 8, cycles: 3, tone: "none", sfx: "bubble" },
  ],
};
