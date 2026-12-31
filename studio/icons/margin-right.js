// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "margin-right", label: "Margin right", group: "Borders & spacing", story: "Room grows outside at the right", color: "#3F9BFF", accent: "#4B5BD6",
  body: "rubber", size: 0.7,
  glass: { front: ["inner"], back: ["edge"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="inner">
    <path class="sh" d="M10 9 H28 A6 6 0 0 1 34 15 V33 A6 6 0 0 1 28 39 H10 A6 6 0 0 1 4 33 V15 A6 6 0 0 1 10 9 Z" fill="#3378c9" transform="translate(0 1.6)"/>
    <path d="M10 9 H28 A6 6 0 0 1 34 15 V33 A6 6 0 0 1 28 39 H10 A6 6 0 0 1 4 33 V15 A6 6 0 0 1 10 9 Z" fill="#3F9BFF"/>
    </g>
    <g data-part="edge">
    <path class="sh" d="M41.4 10 H42.2 A2.4 2.4 0 0 1 44.6 12.4 V35.6 A2.4 2.4 0 0 1 42.2 38 H41.4 A2.4 2.4 0 0 1 39 35.6 V12.4 A2.4 2.4 0 0 1 41.4 10 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M41.4 10 H42.2 A2.4 2.4 0 0 1 44.6 12.4 V35.6 A2.4 2.4 0 0 1 42.2 38 H41.4 A2.4 2.4 0 0 1 39 35.6 V12.4 A2.4 2.4 0 0 1 41.4 10 Z" fill="#4B5BD6"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="inner">
    <path class="gap" d="M10 9 H28 A6 6 0 0 1 34 15 V33 A6 6 0 0 1 28 39 H10 A6 6 0 0 1 4 33 V15 A6 6 0 0 1 10 9 Z"/>
    <path d="M10 9 H28 A6 6 0 0 1 34 15 V33 A6 6 0 0 1 28 39 H10 A6 6 0 0 1 4 33 V15 A6 6 0 0 1 10 9 Z"/>
    </g>
    <g data-part="edge">
    <path class="gap" d="M41.4 10 H42.2 A2.4 2.4 0 0 1 44.6 12.4 V35.6 A2.4 2.4 0 0 1 42.2 38 H41.4 A2.4 2.4 0 0 1 39 35.6 V12.4 A2.4 2.4 0 0 1 41.4 10 Z"/>
    <path d="M41.4 10 H42.2 A2.4 2.4 0 0 1 44.6 12.4 V35.6 A2.4 2.4 0 0 1 42.2 38 H41.4 A2.4 2.4 0 0 1 39 35.6 V12.4 A2.4 2.4 0 0 1 41.4 10 Z"/>
    </g>`,
  line: `
    <g data-part="inner">
    <path class="s" d="M10 9 H28 A6 6 0 0 1 34 15 V33 A6 6 0 0 1 28 39 H10 A6 6 0 0 1 4 33 V15 A6 6 0 0 1 10 9 Z"/>
    </g>
    <g data-part="edge">
    <path class="s ac" d="M41.4 10 H42.2 A2.4 2.4 0 0 1 44.6 12.4 V35.6 A2.4 2.4 0 0 1 42.2 38 H41.4 A2.4 2.4 0 0 1 39 35.6 V12.4 A2.4 2.4 0 0 1 41.4 10 Z"/>
    </g>`,
  pen: { 0: [29, 7.4], 1: "M41.8 11.3 L41.8 36.7" },
  parts: { inner: null, edge: null },
  motion: [
    { verb: "slide", part: "edge", by: [2, 0], hold: 120, sfx: "grow" },
  ],
};
