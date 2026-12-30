// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chess-queen", label: "Chess queen", group: "Dice & chess", story: "Sweeps where she likes", color: "#E0559B", accent: "#C98A3A",
  body: "wood", size: 0.5,
  glass: { front: ["top"], back: ["foot"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="foot">
    <path class="sh" d="M12 37 H36 A3 3 0 0 1 39 40 V41.6 A3 3 0 0 1 36 44.6 H12 A3 3 0 0 1 9 41.6 V40 A3 3 0 0 1 12 37 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M12 37 H36 A3 3 0 0 1 39 40 V41.6 A3 3 0 0 1 36 44.6 H12 A3 3 0 0 1 9 41.6 V40 A3 3 0 0 1 12 37 Z" fill="#C98A3A"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M21 5.6 A3 3 0 1 0 27 5.6 A3 3 0 1 0 21 5.6 Z" fill="#aa447f" transform="translate(0 1.6)"/>
    <path d="M21 5.6 A3 3 0 1 0 27 5.6 A3 3 0 1 0 21 5.6 Z" fill="#E0559B"/>
    <path class="sh" d="M6 12.6 A2 2 0 0 1 9.4 11.6 L15.4 18.4 L17.4 8.8 A2 2 0 0 1 21 8.6 L24 14.4 L27 8.6 A2 2 0 0 1 30.6 8.8 L32.6 18.4 L38.6 11.6 A2 2 0 0 1 42 12.6 L35 36.4 H13 Z" fill="#aa447f" transform="translate(0 1.6)"/>
    <path d="M6 12.6 A2 2 0 0 1 9.4 11.6 L15.4 18.4 L17.4 8.8 A2 2 0 0 1 21 8.6 L24 14.4 L27 8.6 A2 2 0 0 1 30.6 8.8 L32.6 18.4 L38.6 11.6 A2 2 0 0 1 42 12.6 L35 36.4 H13 Z" fill="#E0559B"/>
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
    <path class="gap" d="M21 5.6 A3 3 0 1 0 27 5.6 A3 3 0 1 0 21 5.6 Z"/>
    <path d="M21 5.6 A3 3 0 1 0 27 5.6 A3 3 0 1 0 21 5.6 Z"/>
    <path class="gap" d="M6 12.6 A2 2 0 0 1 9.4 11.6 L15.4 18.4 L17.4 8.8 A2 2 0 0 1 21 8.6 L24 14.4 L27 8.6 A2 2 0 0 1 30.6 8.8 L32.6 18.4 L38.6 11.6 A2 2 0 0 1 42 12.6 L35 36.4 H13 Z"/>
    <path d="M6 12.6 A2 2 0 0 1 9.4 11.6 L15.4 18.4 L17.4 8.8 A2 2 0 0 1 21 8.6 L24 14.4 L27 8.6 A2 2 0 0 1 30.6 8.8 L32.6 18.4 L38.6 11.6 A2 2 0 0 1 42 12.6 L35 36.4 H13 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="foot">
    <path class="s ac" d="M12 37 H36 A3 3 0 0 1 39 40 V41.6 A3 3 0 0 1 36 44.6 H12 A3 3 0 0 1 9 41.6 V40 A3 3 0 0 1 12 37 Z"/>
    </g>
    <g data-part="top">
    <path class="s" d="M21 5.6 A3 3 0 1 0 27 5.6 A3 3 0 1 0 21 5.6 Z"/>
    <path class="s" d="M6 12.6 A2 2 0 0 1 9.4 11.6 L15.4 18.4 L17.4 8.8 A2 2 0 0 1 21 8.6 L24 14.4 L27 8.6 A2 2 0 0 1 30.6 8.8 L32.6 18.4 L38.6 11.6 A2 2 0 0 1 42 12.6 L35 36.4 H13 Z"/>
    </g>
    </g>`,
  pen: { 0: "M37.7 40.8 L10.3 40.8", 2: [72.2, 7.4] },
  parts: { all: null, foot: "all", top: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 42], amp: 9, cycles: 2, tone: "none", sfx: "strum" },
  ],
};
