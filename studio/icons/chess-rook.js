// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chess-rook", label: "Chess rook", group: "Dice & chess", story: "Slides straight across", color: "#FF6B5E", accent: "#C98A3A",
  body: "wood", size: 0.5,
  glass: { front: ["top"], back: ["foot"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="foot">
    <path class="sh" d="M12 37 H36 A3 3 0 0 1 39 40 V41.6 A3 3 0 0 1 36 44.6 H12 A3 3 0 0 1 9 41.6 V40 A3 3 0 0 1 12 37 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M12 37 H36 A3 3 0 0 1 39 40 V41.6 A3 3 0 0 1 36 44.6 H12 A3 3 0 0 1 9 41.6 V40 A3 3 0 0 1 12 37 Z" fill="#C98A3A"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M10.6 4.6 H17.4 V9 H20.8 V4.6 H27.2 V9 H30.6 V4.6 H37.4 V14 A3 3 0 0 1 34.4 17 H33 L35 36.4 H13 L15 17 H13.6 A3 3 0 0 1 10.6 14 Z" fill="#c15452" transform="translate(0 1.6)"/>
    <path d="M10.6 4.6 H17.4 V9 H20.8 V4.6 H27.2 V9 H30.6 V4.6 H37.4 V14 A3 3 0 0 1 34.4 17 H33 L35 36.4 H13 L15 17 H13.6 A3 3 0 0 1 10.6 14 Z" fill="#FF6B5E"/>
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
    <path class="gap" d="M10.6 4.6 H17.4 V9 H20.8 V4.6 H27.2 V9 H30.6 V4.6 H37.4 V14 A3 3 0 0 1 34.4 17 H33 L35 36.4 H13 L15 17 H13.6 A3 3 0 0 1 10.6 14 Z"/>
    <path d="M10.6 4.6 H17.4 V9 H20.8 V4.6 H27.2 V9 H30.6 V4.6 H37.4 V14 A3 3 0 0 1 34.4 17 H33 L35 36.4 H13 L15 17 H13.6 A3 3 0 0 1 10.6 14 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="foot">
    <path class="s ac" d="M12 37 H36 A3 3 0 0 1 39 40 V41.6 A3 3 0 0 1 36 44.6 H12 A3 3 0 0 1 9 41.6 V40 A3 3 0 0 1 12 37 Z"/>
    </g>
    <g data-part="top">
    <path class="s" d="M10.6 4.6 H17.4 V9 H20.8 V4.6 H27.2 V9 H30.6 V4.6 H37.4 V14 A3 3 0 0 1 34.4 17 H33 L35 36.4 H13 L15 17 H13.6 A3 3 0 0 1 10.6 14 Z"/>
    </g>
    </g>`,
  pen: { 0: "M37.7 40.8 L10.3 40.8", 1: [46.4, 7.4] },
  parts: { all: null, foot: "all", top: "all" },
  motion: [
    { verb: "slide", part: "all", by: [4, 0], hold: 120, sfx: "chop" },
  ],
};
