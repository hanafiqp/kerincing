// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "archive", label: "Archive", group: "Basics", story: "Lid lifts, box shuts", color: "#B07A4F", accent: "#FFB35C",
  body: "paper", size: 1.4,
  glass: { front: ["box"], back: ["lid"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="box">
    <path class="sh" d="M7 16 H41 V38 A4 4 0 0 1 37 42 H11 A4 4 0 0 1 7 38 Z" fill="#865f47" transform="translate(0 1.6)"/>
    <path d="M7 16 H41 V38 A4 4 0 0 1 37 42 H11 A4 4 0 0 1 7 38 Z" fill="#B07A4F"/>
    <path d="M20.7 22.6 H27.3 A2.7 2.7 0 0 1 30 25.3 V25.3 A2.7 2.7 0 0 1 27.3 28 H20.7 A2.7 2.7 0 0 1 18 25.3 V25.3 A2.7 2.7 0 0 1 20.7 22.6 Z" fill="#eee2d8"/>
    </g>
    <g data-part="lid">
    <path class="sh" d="M7.2 6 H40.8 A3.6 3.6 0 0 1 44.4 9.6 V14 A3.6 3.6 0 0 1 40.8 17.6 H7.2 A3.6 3.6 0 0 1 3.6 14 V9.6 A3.6 3.6 0 0 1 7.2 6 Z" fill="#c18a51" transform="translate(0 1.6)"/>
    <path d="M7.2 6 H40.8 A3.6 3.6 0 0 1 44.4 9.6 V14 A3.6 3.6 0 0 1 40.8 17.6 H7.2 A3.6 3.6 0 0 1 3.6 14 V9.6 A3.6 3.6 0 0 1 7.2 6 Z" fill="#FFB35C"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="box">
    <path class="gap" d="M7 16 H41 V38 A4 4 0 0 1 37 42 H11 A4 4 0 0 1 7 38 Z"/>
    <path d="M7 16 H41 V38 A4 4 0 0 1 37 42 H11 A4 4 0 0 1 7 38 Z"/>
    <path class="ko" d="M20.7 22.6 H27.3 A2.7 2.7 0 0 1 30 25.3 V25.3 A2.7 2.7 0 0 1 27.3 28 H20.7 A2.7 2.7 0 0 1 18 25.3 V25.3 A2.7 2.7 0 0 1 20.7 22.6 Z"/>
    </g>
    <g data-part="lid">
    <path class="gap" d="M7.2 6 H40.8 A3.6 3.6 0 0 1 44.4 9.6 V14 A3.6 3.6 0 0 1 40.8 17.6 H7.2 A3.6 3.6 0 0 1 3.6 14 V9.6 A3.6 3.6 0 0 1 7.2 6 Z"/>
    <path d="M7.2 6 H40.8 A3.6 3.6 0 0 1 44.4 9.6 V14 A3.6 3.6 0 0 1 40.8 17.6 H7.2 A3.6 3.6 0 0 1 3.6 14 V9.6 A3.6 3.6 0 0 1 7.2 6 Z"/>
    </g>`,
  line: `
    <g data-part="box">
    <path class="s" d="M7 16 H41 V38 A4 4 0 0 1 37 42 H11 A4 4 0 0 1 7 38 Z"/>
    <path class="s lt" d="M20.7 22.6 H27.3 A2.7 2.7 0 0 1 30 25.3 V25.3 A2.7 2.7 0 0 1 27.3 28 H20.7 A2.7 2.7 0 0 1 18 25.3 V25.3 A2.7 2.7 0 0 1 20.7 22.6 Z"/>
    </g>
    <g data-part="lid">
    <path class="s ac" d="M7.2 6 H40.8 A3.6 3.6 0 0 1 44.4 9.6 V14 A3.6 3.6 0 0 1 40.8 17.6 H7.2 A3.6 3.6 0 0 1 3.6 14 V9.6 A3.6 3.6 0 0 1 7.2 6 Z"/>
    </g>`,
  pen: { 0: [42.8, 7.4], 1: "M28.7 25.3 L19.3 25.3", 2: [24.8, 6.9] },
  parts: { box: null, lid: null },
  motion: [
    { verb: "slide", part: "lid", by: [0, -4], hold: 220, material: "drawer" },
  ],
};
