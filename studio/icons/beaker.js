// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "beaker", label: "Beaker", group: "Science", story: "Pours a little", color: "#2FC274",
  body: "glass", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="glass">
    <path class="sh" d="M8.6 5 H39.4 A2.4 2.4 0 0 1 39.4 9.8 H38.4 V38.6 A5.6 5.6 0 0 1 32.8 44.2 H15.2 A5.6 5.6 0 0 1 9.6 38.6 V13.6 L6.6 8.6 A2.4 2.4 0 0 1 8.6 5 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M8.6 5 H39.4 A2.4 2.4 0 0 1 39.4 9.8 H38.4 V38.6 A5.6 5.6 0 0 1 32.8 44.2 H15.2 A5.6 5.6 0 0 1 9.6 38.6 V13.6 L6.6 8.6 A2.4 2.4 0 0 1 8.6 5 Z" fill="#2FC274"/>
    <path d="M14 23 H34 V37 A3 3 0 0 1 31 40 H17 A3 3 0 0 1 14 37 Z" fill="#d1f2e0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="glass">
    <path class="gap" d="M8.6 5 H39.4 A2.4 2.4 0 0 1 39.4 9.8 H38.4 V38.6 A5.6 5.6 0 0 1 32.8 44.2 H15.2 A5.6 5.6 0 0 1 9.6 38.6 V13.6 L6.6 8.6 A2.4 2.4 0 0 1 8.6 5 Z"/>
    <path d="M8.6 5 H39.4 A2.4 2.4 0 0 1 39.4 9.8 H38.4 V38.6 A5.6 5.6 0 0 1 32.8 44.2 H15.2 A5.6 5.6 0 0 1 9.6 38.6 V13.6 L6.6 8.6 A2.4 2.4 0 0 1 8.6 5 Z"/>
    <path class="ko" d="M14 23 H34 V37 A3 3 0 0 1 31 40 H17 A3 3 0 0 1 14 37 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="glass">
    <path class="s" d="M8.6 5 H39.4 A2.4 2.4 0 0 1 39.4 9.8 H38.4 V38.6 A5.6 5.6 0 0 1 32.8 44.2 H15.2 A5.6 5.6 0 0 1 9.6 38.6 V13.6 L6.6 8.6 A2.4 2.4 0 0 1 8.6 5 Z"/>
    <path class="s lt" d="M14 23 H34 V37 A3 3 0 0 1 31 40 H17 A3 3 0 0 1 14 37 Z"/>
    </g>
    </g>`,
  pen: { 0: [41, 7.4] },
  parts: { all: null, glass: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 44], amp: 9, cycles: 1, tone: "none", sfx: "water" },
  ],
};
