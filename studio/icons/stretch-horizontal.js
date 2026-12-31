// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "stretch-horizontal", label: "Stretch horizontal", group: "Align & justify", story: "Fills the row from wall to wall", color: "#3F9BFF", accent: "#A9B8E0",
  body: "rubber", size: 0.7,
  glass: { front: ["block"], back: ["walls"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="walls">
    <path class="sh" d="M5 3.4 H5.6 A2 2 0 0 1 7.6 5.4 V42.6 A2 2 0 0 1 5.6 44.6 H5 A2 2 0 0 1 3 42.6 V5.4 A2 2 0 0 1 5 3.4 Z" fill="#818db2" transform="translate(0 1.6)"/>
    <path d="M5 3.4 H5.6 A2 2 0 0 1 7.6 5.4 V42.6 A2 2 0 0 1 5.6 44.6 H5 A2 2 0 0 1 3 42.6 V5.4 A2 2 0 0 1 5 3.4 Z" fill="#A9B8E0"/>
    <path class="sh" d="M42.4 3.4 H43 A2 2 0 0 1 45 5.4 V42.6 A2 2 0 0 1 43 44.6 H42.4 A2 2 0 0 1 40.4 42.6 V5.4 A2 2 0 0 1 42.4 3.4 Z" fill="#818db2" transform="translate(0 1.6)"/>
    <path d="M42.4 3.4 H43 A2 2 0 0 1 45 5.4 V42.6 A2 2 0 0 1 43 44.6 H42.4 A2 2 0 0 1 40.4 42.6 V5.4 A2 2 0 0 1 42.4 3.4 Z" fill="#A9B8E0"/>
    </g>
    <g data-part="block">
    <path class="sh" d="M14 10 H34 A3 3 0 0 1 37 13 V18.6 A3 3 0 0 1 34 21.6 H14 A3 3 0 0 1 11 18.6 V13 A3 3 0 0 1 14 10 Z" fill="#3378c9" transform="translate(0 1.6)"/>
    <path d="M14 10 H34 A3 3 0 0 1 37 13 V18.6 A3 3 0 0 1 34 21.6 H14 A3 3 0 0 1 11 18.6 V13 A3 3 0 0 1 14 10 Z" fill="#3F9BFF"/>
    <path class="sh" d="M14 26.4 H34 A3 3 0 0 1 37 29.4 V35 A3 3 0 0 1 34 38 H14 A3 3 0 0 1 11 35 V29.4 A3 3 0 0 1 14 26.4 Z" fill="#3378c9" transform="translate(0 1.6)"/>
    <path d="M14 26.4 H34 A3 3 0 0 1 37 29.4 V35 A3 3 0 0 1 34 38 H14 A3 3 0 0 1 11 35 V29.4 A3 3 0 0 1 14 26.4 Z" fill="#3F9BFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="walls">
    <path class="gap" d="M5 3.4 H5.6 A2 2 0 0 1 7.6 5.4 V42.6 A2 2 0 0 1 5.6 44.6 H5 A2 2 0 0 1 3 42.6 V5.4 A2 2 0 0 1 5 3.4 Z"/>
    <path d="M5 3.4 H5.6 A2 2 0 0 1 7.6 5.4 V42.6 A2 2 0 0 1 5.6 44.6 H5 A2 2 0 0 1 3 42.6 V5.4 A2 2 0 0 1 5 3.4 Z"/>
    <path class="gap" d="M42.4 3.4 H43 A2 2 0 0 1 45 5.4 V42.6 A2 2 0 0 1 43 44.6 H42.4 A2 2 0 0 1 40.4 42.6 V5.4 A2 2 0 0 1 42.4 3.4 Z"/>
    <path d="M42.4 3.4 H43 A2 2 0 0 1 45 5.4 V42.6 A2 2 0 0 1 43 44.6 H42.4 A2 2 0 0 1 40.4 42.6 V5.4 A2 2 0 0 1 42.4 3.4 Z"/>
    </g>
    <g data-part="block">
    <path class="gap" d="M14 10 H34 A3 3 0 0 1 37 13 V18.6 A3 3 0 0 1 34 21.6 H14 A3 3 0 0 1 11 18.6 V13 A3 3 0 0 1 14 10 Z"/>
    <path d="M14 10 H34 A3 3 0 0 1 37 13 V18.6 A3 3 0 0 1 34 21.6 H14 A3 3 0 0 1 11 18.6 V13 A3 3 0 0 1 14 10 Z"/>
    <path class="gap" d="M14 26.4 H34 A3 3 0 0 1 37 29.4 V35 A3 3 0 0 1 34 38 H14 A3 3 0 0 1 11 35 V29.4 A3 3 0 0 1 14 26.4 Z"/>
    <path d="M14 26.4 H34 A3 3 0 0 1 37 29.4 V35 A3 3 0 0 1 34 38 H14 A3 3 0 0 1 11 35 V29.4 A3 3 0 0 1 14 26.4 Z"/>
    </g>`,
  line: `
    <g data-part="walls">
    <path class="s ac" d="M5 3.4 H5.6 A2 2 0 0 1 7.6 5.4 V42.6 A2 2 0 0 1 5.6 44.6 H5 A2 2 0 0 1 3 42.6 V5.4 A2 2 0 0 1 5 3.4 Z"/>
    <path class="s ac" d="M42.4 3.4 H43 A2 2 0 0 1 45 5.4 V42.6 A2 2 0 0 1 43 44.6 H42.4 A2 2 0 0 1 40.4 42.6 V5.4 A2 2 0 0 1 42.4 3.4 Z"/>
    </g>
    <g data-part="block">
    <path class="s" d="M14 10 H34 A3 3 0 0 1 37 13 V18.6 A3 3 0 0 1 34 21.6 H14 A3 3 0 0 1 11 18.6 V13 A3 3 0 0 1 14 10 Z"/>
    <path class="s" d="M14 26.4 H34 A3 3 0 0 1 37 29.4 V35 A3 3 0 0 1 34 38 H14 A3 3 0 0 1 11 35 V29.4 A3 3 0 0 1 14 26.4 Z"/>
    </g>`,
  pen: { 0: "M5.3 4.7 L5.3 43.3", 1: "M42.7 4.7 L42.7 43.3", 2: [12.2, 6.2], 3: [12.2, 6.2] },
  parts: { walls: null, block: null },
  motion: [
    { verb: "pop", part: "block", scale: 1.06, sfx: "grow" },
  ],
};
