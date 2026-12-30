// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chess-pawn", label: "Chess pawn", group: "Dice & chess", story: "Steps one square ahead", color: "#5B7CFF", accent: "#C98A3A",
  body: "wood", size: 0.5,
  glass: { front: ["top"], back: ["foot"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="foot">
    <path class="sh" d="M12 37 H36 A3 3 0 0 1 39 40 V41.6 A3 3 0 0 1 36 44.6 H12 A3 3 0 0 1 9 41.6 V40 A3 3 0 0 1 12 37 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M12 37 H36 A3 3 0 0 1 39 40 V41.6 A3 3 0 0 1 36 44.6 H12 A3 3 0 0 1 9 41.6 V40 A3 3 0 0 1 12 37 Z" fill="#C98A3A"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M16 12.4 A8 8 0 1 0 32 12.4 A8 8 0 1 0 16 12.4 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M16 12.4 A8 8 0 1 0 32 12.4 A8 8 0 1 0 16 12.4 Z" fill="#5B7CFF"/>
    <path class="sh" d="M19.4 18.6 H28.6 C28.6 27 31 31.6 34 36.4 H14 C17 31.6 19.4 27 19.4 18.6 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M19.4 18.6 H28.6 C28.6 27 31 31.6 34 36.4 H14 C17 31.6 19.4 27 19.4 18.6 Z" fill="#5B7CFF"/>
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
    <path class="gap" d="M16 12.4 A8 8 0 1 0 32 12.4 A8 8 0 1 0 16 12.4 Z"/>
    <path d="M16 12.4 A8 8 0 1 0 32 12.4 A8 8 0 1 0 16 12.4 Z"/>
    <path class="gap" d="M19.4 18.6 H28.6 C28.6 27 31 31.6 34 36.4 H14 C17 31.6 19.4 27 19.4 18.6 Z"/>
    <path d="M19.4 18.6 H28.6 C28.6 27 31 31.6 34 36.4 H14 C17 31.6 19.4 27 19.4 18.6 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="foot">
    <path class="s ac" d="M12 37 H36 A3 3 0 0 1 39 40 V41.6 A3 3 0 0 1 36 44.6 H12 A3 3 0 0 1 9 41.6 V40 A3 3 0 0 1 12 37 Z"/>
    </g>
    <g data-part="top">
    <path class="s" d="M16 12.4 A8 8 0 1 0 32 12.4 A8 8 0 1 0 16 12.4 Z"/>
    <path class="s" d="M19.4 18.6 H28.6 C28.6 27 31 31.6 34 36.4 H14 C17 31.6 19.4 27 19.4 18.6 Z"/>
    </g>
    </g>`,
  pen: { 0: "M37.7 40.8 L10.3 40.8", 1: [27.2, 5.6], 2: [17.6, 5.6] },
  parts: { all: null, foot: "all", top: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, -4], hold: 50, sfx: "chop" },
  ],
};
