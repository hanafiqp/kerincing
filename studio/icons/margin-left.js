// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "margin-left", label: "Margin left", group: "Borders & spacing", story: "Room grows outside at the left", color: "#FF6FA5", accent: "#4B5BD6",
  body: "rubber", size: 0.7,
  glass: { front: ["inner"], back: ["edge"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="inner">
    <path class="sh" d="M20 9 H38 A6 6 0 0 1 44 15 V33 A6 6 0 0 1 38 39 H20 A6 6 0 0 1 14 33 V15 A6 6 0 0 1 20 9 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M20 9 H38 A6 6 0 0 1 44 15 V33 A6 6 0 0 1 38 39 H20 A6 6 0 0 1 14 33 V15 A6 6 0 0 1 20 9 Z" fill="#FF6FA5"/>
    </g>
    <g data-part="edge">
    <path class="sh" d="M5.8 10 H6.6 A2.4 2.4 0 0 1 9 12.4 V35.6 A2.4 2.4 0 0 1 6.6 38 H5.8 A2.4 2.4 0 0 1 3.4 35.6 V12.4 A2.4 2.4 0 0 1 5.8 10 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M5.8 10 H6.6 A2.4 2.4 0 0 1 9 12.4 V35.6 A2.4 2.4 0 0 1 6.6 38 H5.8 A2.4 2.4 0 0 1 3.4 35.6 V12.4 A2.4 2.4 0 0 1 5.8 10 Z" fill="#4B5BD6"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="inner">
    <path class="gap" d="M20 9 H38 A6 6 0 0 1 44 15 V33 A6 6 0 0 1 38 39 H20 A6 6 0 0 1 14 33 V15 A6 6 0 0 1 20 9 Z"/>
    <path d="M20 9 H38 A6 6 0 0 1 44 15 V33 A6 6 0 0 1 38 39 H20 A6 6 0 0 1 14 33 V15 A6 6 0 0 1 20 9 Z"/>
    </g>
    <g data-part="edge">
    <path class="gap" d="M5.8 10 H6.6 A2.4 2.4 0 0 1 9 12.4 V35.6 A2.4 2.4 0 0 1 6.6 38 H5.8 A2.4 2.4 0 0 1 3.4 35.6 V12.4 A2.4 2.4 0 0 1 5.8 10 Z"/>
    <path d="M5.8 10 H6.6 A2.4 2.4 0 0 1 9 12.4 V35.6 A2.4 2.4 0 0 1 6.6 38 H5.8 A2.4 2.4 0 0 1 3.4 35.6 V12.4 A2.4 2.4 0 0 1 5.8 10 Z"/>
    </g>`,
  line: `
    <g data-part="inner">
    <path class="s" d="M20 9 H38 A6 6 0 0 1 44 15 V33 A6 6 0 0 1 38 39 H20 A6 6 0 0 1 14 33 V15 A6 6 0 0 1 20 9 Z"/>
    </g>
    <g data-part="edge">
    <path class="s ac" d="M5.8 10 H6.6 A2.4 2.4 0 0 1 9 12.4 V35.6 A2.4 2.4 0 0 1 6.6 38 H5.8 A2.4 2.4 0 0 1 3.4 35.6 V12.4 A2.4 2.4 0 0 1 5.8 10 Z"/>
    </g>`,
  pen: { 0: [29, 7.4], 1: "M6.2 11.3 L6.2 36.7" },
  parts: { inner: null, edge: null },
  motion: [
    { verb: "slide", part: "edge", by: [-2, 0], hold: 120, sfx: "grow" },
  ],
};
