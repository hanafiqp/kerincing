// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "margin-horizontal", label: "Margin horizontal", group: "Borders & spacing", story: "Room grows outside, left and right", color: "#8B6CFF", accent: "#4B5BD6",
  body: "rubber", size: 0.7,
  glass: { front: ["inner"], back: ["edge"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="inner">
    <path class="sh" d="M18 13 H30 A5 5 0 0 1 35 18 V30 A5 5 0 0 1 30 35 H18 A5 5 0 0 1 13 30 V18 A5 5 0 0 1 18 13 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M18 13 H30 A5 5 0 0 1 35 18 V30 A5 5 0 0 1 30 35 H18 A5 5 0 0 1 13 30 V18 A5 5 0 0 1 18 13 Z" fill="#8B6CFF"/>
    </g>
    <g data-part="edge">
    <path class="sh" d="M5.8 10 H6.6 A2.4 2.4 0 0 1 9 12.4 V35.6 A2.4 2.4 0 0 1 6.6 38 H5.8 A2.4 2.4 0 0 1 3.4 35.6 V12.4 A2.4 2.4 0 0 1 5.8 10 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M5.8 10 H6.6 A2.4 2.4 0 0 1 9 12.4 V35.6 A2.4 2.4 0 0 1 6.6 38 H5.8 A2.4 2.4 0 0 1 3.4 35.6 V12.4 A2.4 2.4 0 0 1 5.8 10 Z" fill="#4B5BD6"/>
    <path class="sh" d="M41.4 10 H42.2 A2.4 2.4 0 0 1 44.6 12.4 V35.6 A2.4 2.4 0 0 1 42.2 38 H41.4 A2.4 2.4 0 0 1 39 35.6 V12.4 A2.4 2.4 0 0 1 41.4 10 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M41.4 10 H42.2 A2.4 2.4 0 0 1 44.6 12.4 V35.6 A2.4 2.4 0 0 1 42.2 38 H41.4 A2.4 2.4 0 0 1 39 35.6 V12.4 A2.4 2.4 0 0 1 41.4 10 Z" fill="#4B5BD6"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="inner">
    <path class="gap" d="M18 13 H30 A5 5 0 0 1 35 18 V30 A5 5 0 0 1 30 35 H18 A5 5 0 0 1 13 30 V18 A5 5 0 0 1 18 13 Z"/>
    <path d="M18 13 H30 A5 5 0 0 1 35 18 V30 A5 5 0 0 1 30 35 H18 A5 5 0 0 1 13 30 V18 A5 5 0 0 1 18 13 Z"/>
    </g>
    <g data-part="edge">
    <path class="gap" d="M5.8 10 H6.6 A2.4 2.4 0 0 1 9 12.4 V35.6 A2.4 2.4 0 0 1 6.6 38 H5.8 A2.4 2.4 0 0 1 3.4 35.6 V12.4 A2.4 2.4 0 0 1 5.8 10 Z"/>
    <path d="M5.8 10 H6.6 A2.4 2.4 0 0 1 9 12.4 V35.6 A2.4 2.4 0 0 1 6.6 38 H5.8 A2.4 2.4 0 0 1 3.4 35.6 V12.4 A2.4 2.4 0 0 1 5.8 10 Z"/>
    <path class="gap" d="M41.4 10 H42.2 A2.4 2.4 0 0 1 44.6 12.4 V35.6 A2.4 2.4 0 0 1 42.2 38 H41.4 A2.4 2.4 0 0 1 39 35.6 V12.4 A2.4 2.4 0 0 1 41.4 10 Z"/>
    <path d="M41.4 10 H42.2 A2.4 2.4 0 0 1 44.6 12.4 V35.6 A2.4 2.4 0 0 1 42.2 38 H41.4 A2.4 2.4 0 0 1 39 35.6 V12.4 A2.4 2.4 0 0 1 41.4 10 Z"/>
    </g>`,
  line: `
    <g data-part="inner">
    <path class="s" d="M18 13 H30 A5 5 0 0 1 35 18 V30 A5 5 0 0 1 30 35 H18 A5 5 0 0 1 13 30 V18 A5 5 0 0 1 18 13 Z"/>
    </g>
    <g data-part="edge">
    <path class="s ac" d="M5.8 10 H6.6 A2.4 2.4 0 0 1 9 12.4 V35.6 A2.4 2.4 0 0 1 6.6 38 H5.8 A2.4 2.4 0 0 1 3.4 35.6 V12.4 A2.4 2.4 0 0 1 5.8 10 Z"/>
    <path class="s ac" d="M41.4 10 H42.2 A2.4 2.4 0 0 1 44.6 12.4 V35.6 A2.4 2.4 0 0 1 42.2 38 H41.4 A2.4 2.4 0 0 1 39 35.6 V12.4 A2.4 2.4 0 0 1 41.4 10 Z"/>
    </g>`,
  pen: { 0: [21.2, 6.2], 1: "M6.2 11.3 L6.2 36.7", 2: "M41.8 11.3 L41.8 36.7" },
  parts: { inner: null, edge: null },
  motion: [
    { verb: "pop", part: "edge", scale: 1.06, sfx: "grow" },
  ],
};
