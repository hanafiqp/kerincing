// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "margin-vertical", label: "Margin vertical", group: "Borders & spacing", story: "Room grows outside, up and down", color: "#2FC274", accent: "#4B5BD6",
  body: "rubber", size: 0.7,
  glass: { front: ["inner"], back: ["edge"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="inner">
    <path class="sh" d="M18 13 H30 A5 5 0 0 1 35 18 V30 A5 5 0 0 1 30 35 H18 A5 5 0 0 1 13 30 V18 A5 5 0 0 1 18 13 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M18 13 H30 A5 5 0 0 1 35 18 V30 A5 5 0 0 1 30 35 H18 A5 5 0 0 1 13 30 V18 A5 5 0 0 1 18 13 Z" fill="#2FC274"/>
    </g>
    <g data-part="edge">
    <path class="sh" d="M12.4 3.4 H35.6 A2.4 2.4 0 0 1 38 5.8 V6.6 A2.4 2.4 0 0 1 35.6 9 H12.4 A2.4 2.4 0 0 1 10 6.6 V5.8 A2.4 2.4 0 0 1 12.4 3.4 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M12.4 3.4 H35.6 A2.4 2.4 0 0 1 38 5.8 V6.6 A2.4 2.4 0 0 1 35.6 9 H12.4 A2.4 2.4 0 0 1 10 6.6 V5.8 A2.4 2.4 0 0 1 12.4 3.4 Z" fill="#4B5BD6"/>
    <path class="sh" d="M12.4 39 H35.6 A2.4 2.4 0 0 1 38 41.4 V42.2 A2.4 2.4 0 0 1 35.6 44.6 H12.4 A2.4 2.4 0 0 1 10 42.2 V41.4 A2.4 2.4 0 0 1 12.4 39 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M12.4 39 H35.6 A2.4 2.4 0 0 1 38 41.4 V42.2 A2.4 2.4 0 0 1 35.6 44.6 H12.4 A2.4 2.4 0 0 1 10 42.2 V41.4 A2.4 2.4 0 0 1 12.4 39 Z" fill="#4B5BD6"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="inner">
    <path class="gap" d="M18 13 H30 A5 5 0 0 1 35 18 V30 A5 5 0 0 1 30 35 H18 A5 5 0 0 1 13 30 V18 A5 5 0 0 1 18 13 Z"/>
    <path d="M18 13 H30 A5 5 0 0 1 35 18 V30 A5 5 0 0 1 30 35 H18 A5 5 0 0 1 13 30 V18 A5 5 0 0 1 18 13 Z"/>
    </g>
    <g data-part="edge">
    <path class="gap" d="M12.4 3.4 H35.6 A2.4 2.4 0 0 1 38 5.8 V6.6 A2.4 2.4 0 0 1 35.6 9 H12.4 A2.4 2.4 0 0 1 10 6.6 V5.8 A2.4 2.4 0 0 1 12.4 3.4 Z"/>
    <path d="M12.4 3.4 H35.6 A2.4 2.4 0 0 1 38 5.8 V6.6 A2.4 2.4 0 0 1 35.6 9 H12.4 A2.4 2.4 0 0 1 10 6.6 V5.8 A2.4 2.4 0 0 1 12.4 3.4 Z"/>
    <path class="gap" d="M12.4 39 H35.6 A2.4 2.4 0 0 1 38 41.4 V42.2 A2.4 2.4 0 0 1 35.6 44.6 H12.4 A2.4 2.4 0 0 1 10 42.2 V41.4 A2.4 2.4 0 0 1 12.4 39 Z"/>
    <path d="M12.4 39 H35.6 A2.4 2.4 0 0 1 38 41.4 V42.2 A2.4 2.4 0 0 1 35.6 44.6 H12.4 A2.4 2.4 0 0 1 10 42.2 V41.4 A2.4 2.4 0 0 1 12.4 39 Z"/>
    </g>`,
  line: `
    <g data-part="inner">
    <path class="s" d="M18 13 H30 A5 5 0 0 1 35 18 V30 A5 5 0 0 1 30 35 H18 A5 5 0 0 1 13 30 V18 A5 5 0 0 1 18 13 Z"/>
    </g>
    <g data-part="edge">
    <path class="s ac" d="M12.4 3.4 H35.6 A2.4 2.4 0 0 1 38 5.8 V6.6 A2.4 2.4 0 0 1 35.6 9 H12.4 A2.4 2.4 0 0 1 10 6.6 V5.8 A2.4 2.4 0 0 1 12.4 3.4 Z"/>
    <path class="s ac" d="M12.4 39 H35.6 A2.4 2.4 0 0 1 38 41.4 V42.2 A2.4 2.4 0 0 1 35.6 44.6 H12.4 A2.4 2.4 0 0 1 10 42.2 V41.4 A2.4 2.4 0 0 1 12.4 39 Z"/>
    </g>`,
  pen: { 0: [21.2, 6.2], 1: "M36.7 6.2 L11.3 6.2", 2: "M36.7 41.8 L11.3 41.8" },
  parts: { inner: null, edge: null },
  motion: [
    { verb: "pop", part: "edge", scale: 1.06, sfx: "grow" },
  ],
};
