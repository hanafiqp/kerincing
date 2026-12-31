// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "margin-bottom", label: "Margin bottom", group: "Borders & spacing", story: "Room grows outside at the bottom", color: "#16B8C4", accent: "#4B5BD6",
  body: "rubber", size: 0.7,
  glass: { front: ["inner"], back: ["edge"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="inner">
    <path class="sh" d="M15 4 H33 A6 6 0 0 1 39 10 V28 A6 6 0 0 1 33 34 H15 A6 6 0 0 1 9 28 V10 A6 6 0 0 1 15 4 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M15 4 H33 A6 6 0 0 1 39 10 V28 A6 6 0 0 1 33 34 H15 A6 6 0 0 1 9 28 V10 A6 6 0 0 1 15 4 Z" fill="#16B8C4"/>
    </g>
    <g data-part="edge">
    <path class="sh" d="M12.4 39 H35.6 A2.4 2.4 0 0 1 38 41.4 V42.2 A2.4 2.4 0 0 1 35.6 44.6 H12.4 A2.4 2.4 0 0 1 10 42.2 V41.4 A2.4 2.4 0 0 1 12.4 39 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M12.4 39 H35.6 A2.4 2.4 0 0 1 38 41.4 V42.2 A2.4 2.4 0 0 1 35.6 44.6 H12.4 A2.4 2.4 0 0 1 10 42.2 V41.4 A2.4 2.4 0 0 1 12.4 39 Z" fill="#4B5BD6"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="inner">
    <path class="gap" d="M15 4 H33 A6 6 0 0 1 39 10 V28 A6 6 0 0 1 33 34 H15 A6 6 0 0 1 9 28 V10 A6 6 0 0 1 15 4 Z"/>
    <path d="M15 4 H33 A6 6 0 0 1 39 10 V28 A6 6 0 0 1 33 34 H15 A6 6 0 0 1 9 28 V10 A6 6 0 0 1 15 4 Z"/>
    </g>
    <g data-part="edge">
    <path class="gap" d="M12.4 39 H35.6 A2.4 2.4 0 0 1 38 41.4 V42.2 A2.4 2.4 0 0 1 35.6 44.6 H12.4 A2.4 2.4 0 0 1 10 42.2 V41.4 A2.4 2.4 0 0 1 12.4 39 Z"/>
    <path d="M12.4 39 H35.6 A2.4 2.4 0 0 1 38 41.4 V42.2 A2.4 2.4 0 0 1 35.6 44.6 H12.4 A2.4 2.4 0 0 1 10 42.2 V41.4 A2.4 2.4 0 0 1 12.4 39 Z"/>
    </g>`,
  line: `
    <g data-part="inner">
    <path class="s" d="M15 4 H33 A6 6 0 0 1 39 10 V28 A6 6 0 0 1 33 34 H15 A6 6 0 0 1 9 28 V10 A6 6 0 0 1 15 4 Z"/>
    </g>
    <g data-part="edge">
    <path class="s ac" d="M12.4 39 H35.6 A2.4 2.4 0 0 1 38 41.4 V42.2 A2.4 2.4 0 0 1 35.6 44.6 H12.4 A2.4 2.4 0 0 1 10 42.2 V41.4 A2.4 2.4 0 0 1 12.4 39 Z"/>
    </g>`,
  pen: { 0: [29, 7.4], 1: "M36.7 41.8 L11.3 41.8" },
  parts: { inner: null, edge: null },
  motion: [
    { verb: "slide", part: "edge", by: [0, 2], hold: 120, sfx: "grow" },
  ],
};
