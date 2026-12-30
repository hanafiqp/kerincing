// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "waffle", label: "Waffle", group: "Food", story: "Pops out hot", color: "#E8A04A", accent: "#FFBE2E",
  body: "food", size: 0.4,
  glass: { front: ["waffle"], back: ["butter"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="waffle">
    <path class="sh" d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z" fill="#b07c43" transform="translate(0 1.6)"/>
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z" fill="#E8A04A"/>
    <path d="M17 6.6 L17 41.4 M31 6.6 L31 41.4 M6.6 17 L41.4 17 M6.6 31 L41.4 31" fill="none" stroke="#b07c43" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="butter">
    <path class="sh" d="M21.2 18.6 H26.8 A2.6 2.6 0 0 1 29.4 21.2 V26.8 A2.6 2.6 0 0 1 26.8 29.4 H21.2 A2.6 2.6 0 0 1 18.6 26.8 V21.2 A2.6 2.6 0 0 1 21.2 18.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M21.2 18.6 H26.8 A2.6 2.6 0 0 1 29.4 21.2 V26.8 A2.6 2.6 0 0 1 26.8 29.4 H21.2 A2.6 2.6 0 0 1 18.6 26.8 V21.2 A2.6 2.6 0 0 1 21.2 18.6 Z" fill="#FFBE2E"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="waffle">
    <path class="gap" d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <path class="ko" d="M16.88 6.6 Q15.38 6.6 15.38 8.1 L15.38 39.9 Q15.38 41.4 16.88 41.4 L17.12 41.4 Q18.62 41.4 18.62 39.9 L18.62 8.1 Q18.62 6.6 17.12 6.6 Z"/>
    <path class="ko" d="M30.88 6.6 Q29.38 6.6 29.38 8.1 L29.38 39.9 Q29.38 41.4 30.88 41.4 L31.12 41.4 Q32.62 41.4 32.62 39.9 L32.62 8.1 Q32.62 6.6 31.12 6.6 Z"/>
    <path class="ko" d="M6.6 17.12 Q6.6 18.62 8.1 18.62 L39.9 18.62 Q41.4 18.62 41.4 17.12 L41.4 16.88 Q41.4 15.38 39.9 15.38 L8.1 15.38 Q6.6 15.38 6.6 16.88 Z"/>
    <path class="ko" d="M6.6 31.12 Q6.6 32.62 8.1 32.62 L39.9 32.62 Q41.4 32.62 41.4 31.12 L41.4 30.88 Q41.4 29.38 39.9 29.38 L8.1 29.38 Q6.6 29.38 6.6 30.88 Z"/>
    </g>
    <g data-part="butter">
    <path class="gap" d="M21.2 18.6 H26.8 A2.6 2.6 0 0 1 29.4 21.2 V26.8 A2.6 2.6 0 0 1 26.8 29.4 H21.2 A2.6 2.6 0 0 1 18.6 26.8 V21.2 A2.6 2.6 0 0 1 21.2 18.6 Z"/>
    <path d="M21.2 18.6 H26.8 A2.6 2.6 0 0 1 29.4 21.2 V26.8 A2.6 2.6 0 0 1 26.8 29.4 H21.2 A2.6 2.6 0 0 1 18.6 26.8 V21.2 A2.6 2.6 0 0 1 21.2 18.6 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="waffle">
    <path class="s" d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <path d="M17 6.6 L17 41.4 M31 6.6 L31 41.4 M6.6 17 L41.4 17 M6.6 31 L41.4 31"/>
    </g>
    <g data-part="butter">
    <path class="s ac" d="M21.2 18.6 H26.8 A2.6 2.6 0 0 1 29.4 21.2 V26.8 A2.6 2.6 0 0 1 26.8 29.4 H21.2 A2.6 2.6 0 0 1 18.6 26.8 V21.2 A2.6 2.6 0 0 1 21.2 18.6 Z"/>
    </g>
    </g>`,
  pen: { 0: [75.2, 7.4] },
  parts: { all: null, waffle: "all", butter: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, -4], hold: 50, sfx: "jingle" },
  ],
};
