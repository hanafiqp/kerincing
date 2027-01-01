// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "paint-roller-star", label: "Paint roller star", group: "Tool actions", story: "Paint goes on, star twirls", color: "#7C5CFF", accent: "#FFC83D", accent2: "#FF9F1C",
  body: "metal", size: 0.4,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path data-part="paint" d="M9 5 H30 A3 3 0 0 1 33 8 V23 A3 3 0 0 1 30 26 H9 A3 3 0 0 1 6 23 V8 A3 3 0 0 1 9 5 Z" fill="#FF9F1C" opacity="0"/>
    <g data-part="roller">
    <path d="M34 18.3 H42.2 V31.2 H25.7 V34 H23.3 V28.8 H39.8 V20.7 H34 Z" fill="#8A93A8"/>
    <path class="sh" d="M22.5 32 H26.5 A3.5 3.5 0 0 1 30 35.5 V40.5 A3.5 3.5 0 0 1 26.5 44 H22.5 A3.5 3.5 0 0 1 19 40.5 V35.5 A3.5 3.5 0 0 1 22.5 32 Z" fill="#5A3BD9" transform="translate(0 1.2)"/>
    <path d="M22.5 32 H26.5 A3.5 3.5 0 0 1 30 35.5 V40.5 A3.5 3.5 0 0 1 26.5 44 H22.5 A3.5 3.5 0 0 1 19 40.5 V35.5 A3.5 3.5 0 0 1 22.5 32 Z" fill="#7C5CFF"/>
    <path class="sh" d="M8.5 13 H30.5 A4.5 4.5 0 0 1 35 17.5 V21.5 A4.5 4.5 0 0 1 30.5 26 H8.5 A4.5 4.5 0 0 1 4 21.5 V17.5 A4.5 4.5 0 0 1 8.5 13 Z" fill="#D97C00" transform="translate(0 1.4)"/>
    <path d="M8.5 13 H30.5 A4.5 4.5 0 0 1 35 17.5 V21.5 A4.5 4.5 0 0 1 30.5 26 H8.5 A4.5 4.5 0 0 1 4 21.5 V17.5 A4.5 4.5 0 0 1 8.5 13 Z" fill="#FF9F1C"/>
    <rect class="dt" x="10" y="15" width="20" height="1.4" rx=".7" fill="#fff" opacity=".4"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z" fill="#FFC83D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path data-part="paint" d="M9 5 H30 A3 3 0 0 1 33 8 V23 A3 3 0 0 1 30 26 H9 A3 3 0 0 1 6 23 V8 A3 3 0 0 1 9 5 Z" opacity="0"/>
    <g data-part="roller">
    <path class="gap" d="M34 18.3 H42.2 V31.2 H25.7 V34 H23.3 V28.8 H39.8 V20.7 H34 Z"/>
    <path class="gap" d="M22.5 32 H26.5 A3.5 3.5 0 0 1 30 35.5 V40.5 A3.5 3.5 0 0 1 26.5 44 H22.5 A3.5 3.5 0 0 1 19 40.5 V35.5 A3.5 3.5 0 0 1 22.5 32 Z"/>
    <path d="M34 18.3 H42.2 V31.2 H25.7 V34 H23.3 V28.8 H39.8 V20.7 H34 Z"/>
    <path d="M22.5 32 H26.5 A3.5 3.5 0 0 1 30 35.5 V40.5 A3.5 3.5 0 0 1 26.5 44 H22.5 A3.5 3.5 0 0 1 19 40.5 V35.5 A3.5 3.5 0 0 1 22.5 32 Z"/>
    <path class="gap" d="M8.5 13 H30.5 A4.5 4.5 0 0 1 35 17.5 V21.5 A4.5 4.5 0 0 1 30.5 26 H8.5 A4.5 4.5 0 0 1 4 21.5 V17.5 A4.5 4.5 0 0 1 8.5 13 Z"/>
    <path d="M8.5 13 H30.5 A4.5 4.5 0 0 1 35 17.5 V21.5 A4.5 4.5 0 0 1 30.5 26 H8.5 A4.5 4.5 0 0 1 4 21.5 V17.5 A4.5 4.5 0 0 1 8.5 13 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z"/>
    <path d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path data-part="paint" class="s a2" d="M9 5 H30 A3 3 0 0 1 33 8 V23 A3 3 0 0 1 30 26 H9 A3 3 0 0 1 6 23 V8 A3 3 0 0 1 9 5 Z" opacity="0"/>
    <g data-part="roller">
    <path d="M35 19.5 H41 V30 H24.5 V33"/>
    <path class="s" d="M22.5 32 H26.5 A3.5 3.5 0 0 1 30 35.5 V40.5 A3.5 3.5 0 0 1 26.5 44 H22.5 A3.5 3.5 0 0 1 19 40.5 V35.5 A3.5 3.5 0 0 1 22.5 32 Z"/>
    <path class="s a2" d="M8.5 13 H30.5 A4.5 4.5 0 0 1 35 17.5 V21.5 A4.5 4.5 0 0 1 30.5 26 H8.5 A4.5 4.5 0 0 1 4 21.5 V17.5 A4.5 4.5 0 0 1 8.5 13 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z"/>
    </g>`,
  pen: { 3: [14, 6.2] },
  parts: { base: null, paint: "base", roller: "base", mark: null },
  motion: [
    { verb: "slide", by: [-3, 0], hold: 50, sfx: "swipe", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 35.2], turns: 1, duration: 700, sfx: "sparkle", delay: 150 },
  ],
};
