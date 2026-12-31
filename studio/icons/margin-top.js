// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "margin-top", label: "Margin top", group: "Borders & spacing", story: "Room grows outside at the top", color: "#FF8F4A", accent: "#4B5BD6",
  body: "rubber", size: 0.7,
  glass: { front: ["inner"], back: ["edge"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="inner">
    <path class="sh" d="M15 14 H33 A6 6 0 0 1 39 20 V38 A6 6 0 0 1 33 44 H15 A6 6 0 0 1 9 38 V20 A6 6 0 0 1 15 14 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M15 14 H33 A6 6 0 0 1 39 20 V38 A6 6 0 0 1 33 44 H15 A6 6 0 0 1 9 38 V20 A6 6 0 0 1 15 14 Z" fill="#FF8F4A"/>
    </g>
    <g data-part="edge">
    <path class="sh" d="M12.4 3.4 H35.6 A2.4 2.4 0 0 1 38 5.8 V6.6 A2.4 2.4 0 0 1 35.6 9 H12.4 A2.4 2.4 0 0 1 10 6.6 V5.8 A2.4 2.4 0 0 1 12.4 3.4 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M12.4 3.4 H35.6 A2.4 2.4 0 0 1 38 5.8 V6.6 A2.4 2.4 0 0 1 35.6 9 H12.4 A2.4 2.4 0 0 1 10 6.6 V5.8 A2.4 2.4 0 0 1 12.4 3.4 Z" fill="#4B5BD6"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="inner">
    <path class="gap" d="M15 14 H33 A6 6 0 0 1 39 20 V38 A6 6 0 0 1 33 44 H15 A6 6 0 0 1 9 38 V20 A6 6 0 0 1 15 14 Z"/>
    <path d="M15 14 H33 A6 6 0 0 1 39 20 V38 A6 6 0 0 1 33 44 H15 A6 6 0 0 1 9 38 V20 A6 6 0 0 1 15 14 Z"/>
    </g>
    <g data-part="edge">
    <path class="gap" d="M12.4 3.4 H35.6 A2.4 2.4 0 0 1 38 5.8 V6.6 A2.4 2.4 0 0 1 35.6 9 H12.4 A2.4 2.4 0 0 1 10 6.6 V5.8 A2.4 2.4 0 0 1 12.4 3.4 Z"/>
    <path d="M12.4 3.4 H35.6 A2.4 2.4 0 0 1 38 5.8 V6.6 A2.4 2.4 0 0 1 35.6 9 H12.4 A2.4 2.4 0 0 1 10 6.6 V5.8 A2.4 2.4 0 0 1 12.4 3.4 Z"/>
    </g>`,
  line: `
    <g data-part="inner">
    <path class="s" d="M15 14 H33 A6 6 0 0 1 39 20 V38 A6 6 0 0 1 33 44 H15 A6 6 0 0 1 9 38 V20 A6 6 0 0 1 15 14 Z"/>
    </g>
    <g data-part="edge">
    <path class="s ac" d="M12.4 3.4 H35.6 A2.4 2.4 0 0 1 38 5.8 V6.6 A2.4 2.4 0 0 1 35.6 9 H12.4 A2.4 2.4 0 0 1 10 6.6 V5.8 A2.4 2.4 0 0 1 12.4 3.4 Z"/>
    </g>`,
  pen: { 0: [29, 7.4], 1: "M36.7 6.2 L11.3 6.2" },
  parts: { inner: null, edge: null },
  motion: [
    { verb: "slide", part: "edge", by: [0, -2], hold: 120, sfx: "grow" },
  ],
};
