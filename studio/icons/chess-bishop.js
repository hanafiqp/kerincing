// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chess-bishop", label: "Chess bishop", group: "Dice & chess", story: "Glides along the diagonal", color: "#2FC274", accent: "#C98A3A",
  body: "wood", size: 0.5,
  glass: { front: ["top"], back: ["foot"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="foot">
    <path class="sh" d="M12 37 H36 A3 3 0 0 1 39 40 V41.6 A3 3 0 0 1 36 44.6 H12 A3 3 0 0 1 9 41.6 V40 A3 3 0 0 1 12 37 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M12 37 H36 A3 3 0 0 1 39 40 V41.6 A3 3 0 0 1 36 44.6 H12 A3 3 0 0 1 9 41.6 V40 A3 3 0 0 1 12 37 Z" fill="#C98A3A"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M20.6 6 A3.4 3.4 0 1 0 27.4 6 A3.4 3.4 0 1 0 20.6 6 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M20.6 6 A3.4 3.4 0 1 0 27.4 6 A3.4 3.4 0 1 0 20.6 6 Z" fill="#2FC274"/>
    <path class="sh" d="M24 7.6 C32 13 35 18.4 33 24.6 C32 28 30.4 29 30 31 L32.6 36.4 H15.4 L18 31 C17.6 29 16 28 15 24.6 C13 18.4 16 13 24 7.6 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M24 7.6 C32 13 35 18.4 33 24.6 C32 28 30.4 29 30 31 L32.6 36.4 H15.4 L18 31 C17.6 29 16 28 15 24.6 C13 18.4 16 13 24 7.6 Z" fill="#2FC274"/>
    <path d="M27.4 13.4 L23 21" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="foot">
    <path class="gap" d="M12 37 H36 A3 3 0 0 1 39 40 V41.6 A3 3 0 0 1 36 44.6 H12 A3 3 0 0 1 9 41.6 V40 A3 3 0 0 1 12 37 Z"/>
    <path d="M12 37 H36 A3 3 0 0 1 39 40 V41.6 A3 3 0 0 1 36 44.6 H12 A3 3 0 0 1 9 41.6 V40 A3 3 0 0 1 12 37 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M20.6 6 A3.4 3.4 0 1 0 27.4 6 A3.4 3.4 0 1 0 20.6 6 Z"/>
    <path d="M20.6 6 A3.4 3.4 0 1 0 27.4 6 A3.4 3.4 0 1 0 20.6 6 Z"/>
    <path class="gap" d="M24 7.6 C32 13 35 18.4 33 24.6 C32 28 30.4 29 30 31 L32.6 36.4 H15.4 L18 31 C17.6 29 16 28 15 24.6 C13 18.4 16 13 24 7.6 Z"/>
    <path d="M24 7.6 C32 13 35 18.4 33 24.6 C32 28 30.4 29 30 31 L32.6 36.4 H15.4 L18 31 C17.6 29 16 28 15 24.6 C13 18.4 16 13 24 7.6 Z"/>
    <path class="ko" d="M27.31 13.35 Q26.18 12.7 25.53 13.82 L22.44 19.17 Q21.78 20.3 22.91 20.95 L23.09 21.05 Q24.22 21.7 24.87 20.58 L27.96 15.23 Q28.62 14.1 27.49 13.45 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="foot">
    <path class="s ac" d="M12 37 H36 A3 3 0 0 1 39 40 V41.6 A3 3 0 0 1 36 44.6 H12 A3 3 0 0 1 9 41.6 V40 A3 3 0 0 1 12 37 Z"/>
    </g>
    <g data-part="top">
    <path class="s" d="M20.6 6 A3.4 3.4 0 1 0 27.4 6 A3.4 3.4 0 1 0 20.6 6 Z"/>
    <path class="s" d="M24 7.6 C32 13 35 18.4 33 24.6 C32 28 30.4 29 30 31 L32.6 36.4 H15.4 L18 31 C17.6 29 16 28 15 24.6 C13 18.4 16 13 24 7.6 Z"/>
    <path d="M27.4 13.4 L23 21"/>
    </g>
    </g>`,
  pen: { 0: "M37.7 40.8 L10.3 40.8", 2: [14, 6.3] },
  parts: { all: null, foot: "all", top: "all" },
  motion: [
    { verb: "slide", part: "all", by: [3.4, -3.4], hold: 100, sfx: "skate" },
  ],
};
