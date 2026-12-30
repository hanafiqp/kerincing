// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "face-rich", label: "Face rich", group: "Faces", story: "Coins ring in its eyes", color: "#FFC533", accent: "#2FC274",
  body: "creature", size: 0.7,
  glass: { front: ["head"], back: ["coins"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="head">
    <path class="sh" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#c19732" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#FFC533"/>
    </g>
    <g data-part="eyes">
    </g>
    <g data-part="mouth">
    <path d="M14.2 27 H33.8 A1.8 1.8 0 0 1 35.6 29 A11.7 10.4 0 0 1 12.4 29 A1.8 1.8 0 0 1 14.2 27 Z" fill="#5B3306"/>
    </g>
    <g data-part="coins">
    <path class="sh" d="M10 18 A6.4 6.4 0 1 0 22.8 18 A6.4 6.4 0 1 0 10 18 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M10 18 A6.4 6.4 0 1 0 22.8 18 A6.4 6.4 0 1 0 10 18 Z" fill="#2FC274"/>
    <path class="sh" d="M25.2 18 A6.4 6.4 0 1 0 38 18 A6.4 6.4 0 1 0 25.2 18 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M25.2 18 A6.4 6.4 0 1 0 38 18 A6.4 6.4 0 1 0 25.2 18 Z" fill="#2FC274"/>
    <path d="M16.4 15 L16.4 21 M31.6 15 L31.6 21" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="head">
    <path class="gap" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="eyes">
    </g>
    <g data-part="mouth">
    <path class="ko" d="M14.2 27 H33.8 A1.8 1.8 0 0 1 35.6 29 A11.7 10.4 0 0 1 12.4 29 A1.8 1.8 0 0 1 14.2 27 Z"/>
    </g>
    <g data-part="coins">
    <path class="gap" d="M10 18 A6.4 6.4 0 1 0 22.8 18 A6.4 6.4 0 1 0 10 18 Z"/>
    <path d="M10 18 A6.4 6.4 0 1 0 22.8 18 A6.4 6.4 0 1 0 10 18 Z"/>
    <path class="gap" d="M25.2 18 A6.4 6.4 0 1 0 38 18 A6.4 6.4 0 1 0 25.2 18 Z"/>
    <path d="M25.2 18 A6.4 6.4 0 1 0 38 18 A6.4 6.4 0 1 0 25.2 18 Z"/>
    <path class="ko" d="M16.28 15 Q14.78 15 14.78 16.5 L14.78 19.5 Q14.78 21 16.28 21 L16.52 21 Q18.02 21 18.02 19.5 L18.02 16.5 Q18.02 15 16.52 15 Z"/>
    <path class="ko" d="M31.48 15 Q29.98 15 29.98 16.5 L29.98 19.5 Q29.98 21 31.48 21 L31.72 21 Q33.22 21 33.22 19.5 L33.22 16.5 Q33.22 15 31.72 15 Z"/>
    </g>`,
  line: `
    <g data-part="head">
    <path class="s" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="eyes">
    </g>
    <g data-part="mouth">
    <path class="s lt" d="M14.2 27 H33.8 A1.8 1.8 0 0 1 35.6 29 A11.7 10.4 0 0 1 12.4 29 A1.8 1.8 0 0 1 14.2 27 Z"/>
    </g>
    <g data-part="coins">
    <path class="s ac" d="M10 18 A6.4 6.4 0 1 0 22.8 18 A6.4 6.4 0 1 0 10 18 Z"/>
    <path class="s ac" d="M25.2 18 A6.4 6.4 0 1 0 38 18 A6.4 6.4 0 1 0 25.2 18 Z"/>
    <path d="M16.4 15 L16.4 21 M31.6 15 L31.6 21"/>
    </g>`,
  pen: { 0: [72.2, 7.4] },
  parts: { head: null, eyes: null, mouth: null, coins: null },
  motion: [
    { verb: "pop", part: "coins", scale: 1.2, sfx: "coin", beats: 2, gap: 190 },
  ],
};
