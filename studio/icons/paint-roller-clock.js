// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "paint-roller-clock", label: "Paint roller clock", group: "Tool actions", story: "Paint goes on, hands tick", color: "#7C5CFF", accent: "#FFC83D", accent2: "#FF9F1C",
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
    <path class="sh" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#FFC83D"/>
    <g data-part="hands">
    <path d="M36.7 34.6 A1.1 1.1 0 0 1 34.5 34.6 L34.5 29.92 A1.1 1.1 0 0 1 36.7 29.92 Z" fill="#fff"/>
    <path d="M35.09 35.57 A1.1 1.1 0 0 1 36.11 33.63 L39.53 35.43 A1.1 1.1 0 0 1 38.51 37.37 Z" fill="#fff"/>
    </g>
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
    <path class="gap" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <g data-part="hands">
    <path class="ko" d="M36.9 34.6 A1.3 1.3 0 0 1 34.3 34.6 L34.3 29.92 A1.3 1.3 0 0 1 36.9 29.92 Z"/>
    <path class="ko" d="M34.99 35.75 A1.3 1.3 0 0 1 36.21 33.45 L39.63 35.25 A1.3 1.3 0 0 1 38.41 37.55 Z"/>
    </g>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 3: [14, 6.2], 4: [0.2, 6.2] },
  parts: { base: null, paint: "base", roller: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "slide", by: [-3, 0], hold: 50, sfx: "swipe", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
