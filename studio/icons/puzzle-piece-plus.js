// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "puzzle-piece-plus", label: "Puzzle piece plus", group: "Everyday actions", story: "Piece snaps in, plus spins in", color: "#2DBE7E", accent: "#5B7CFF", accent2: "#FFB020",
  body: "wood", size: 0.1,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="pieceR">
    <path class="sh" d="M23 12 H39 A2 2 0 0 1 41 14 V32 A2 2 0 0 1 39 34 H35 V34.6 A4.2 4.2 0 1 1 29 34.6 V34 H23 V26 H23.6 A4.2 4.2 0 1 0 23.6 20 H23 Z" fill="#D98C00" transform="translate(0 1.6)"/>
    <path d="M23 12 H39 A2 2 0 0 1 41 14 V32 A2 2 0 0 1 39 34 H35 V34.6 A4.2 4.2 0 1 1 29 34.6 V34 H23 V26 H23.6 A4.2 4.2 0 1 0 23.6 20 H23 Z" fill="#FFB020"/>
    <rect class="hl" x="28" y="14.4" width="9" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <g data-part="pieceL">
    <path class="sh" d="M7 12 H11 V11.4 A4.2 4.2 0 1 1 17 11.4 V12 H23 V20 H23.6 A4.2 4.2 0 1 1 23.6 26 H23 V34 H7 A2 2 0 0 1 5 32 V14 A2 2 0 0 1 7 12 Z" fill="#1C9660" transform="translate(0 1.6)"/>
    <path d="M7 12 H11 V11.4 A4.2 4.2 0 1 1 17 11.4 V12 H23 V20 H23.6 A4.2 4.2 0 1 1 23.6 26 H23 V34 H7 A2 2 0 0 1 5 32 V14 A2 2 0 0 1 7 12 Z" fill="#2DBE7E"/>
    <rect class="hl" x="8" y="14.4" width="8" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#5B7CFF"/>
    <path d="M31.7 36.05 A1.45 1.45 0 0 1 31.7 33.15 L39.5 33.15 A1.45 1.45 0 0 1 39.5 36.05 Z" fill="#fff"/>
    <path d="M34.15 30.7 A1.45 1.45 0 0 1 37.05 30.7 L37.05 38.5 A1.45 1.45 0 0 1 34.15 38.5 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="pieceR">
    <path d="M23 12 H39 A2 2 0 0 1 41 14 V32 A2 2 0 0 1 39 34 H35 V34.6 A4.2 4.2 0 1 1 29 34.6 V34 H23 V26 H23.6 A4.2 4.2 0 1 0 23.6 20 H23 Z"/>
    </g>
    <g data-part="pieceL">
    <path class="gap" d="M7 12 H11 V11.4 A4.2 4.2 0 1 1 17 11.4 V12 H23 V20 H23.6 A4.2 4.2 0 1 1 23.6 26 H23 V34 H7 A2 2 0 0 1 5 32 V14 A2 2 0 0 1 7 12 Z"/>
    <path d="M7 12 H11 V11.4 A4.2 4.2 0 1 1 17 11.4 V12 H23 V20 H23.6 A4.2 4.2 0 1 1 23.6 26 H23 V34 H7 A2 2 0 0 1 5 32 V14 A2 2 0 0 1 7 12 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.7 36.05 A1.45 1.45 0 0 1 31.7 33.15 L39.5 33.15 A1.45 1.45 0 0 1 39.5 36.05 Z"/>
    <path class="ko" d="M34.15 30.7 A1.45 1.45 0 0 1 37.05 30.7 L37.05 38.5 A1.45 1.45 0 0 1 34.15 38.5 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="pieceR">
    <path class="s a2" d="M23 12 H39 A2 2 0 0 1 41 14 V32 A2 2 0 0 1 39 34 H35 V34.6 A4.2 4.2 0 1 1 29 34.6 V34 H23 V26 H23.6 A4.2 4.2 0 1 0 23.6 20 H23 Z"/>
    </g>
    <g data-part="pieceL">
    <path class="s" d="M7 12 H11 V11.4 A4.2 4.2 0 1 1 17 11.4 V12 H23 V20 H23.6 A4.2 4.2 0 1 1 23.6 26 H23 V34 H7 A2 2 0 0 1 5 32 V14 A2 2 0 0 1 7 12 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M31.7 34.6 L39.5 34.6 M35.6 30.7 L35.6 38.5"/>
    </g>`,
  pen: { 0: [20, 7.4], 1: [95.6, 7.4] },
  parts: { base: null, pieceR: "base", pieceL: "base", mark: null },
  motion: [
    { verb: "slide", by: [-2.4, 0], hold: 50, sfx: "clasp", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 520, sfx: "add", delay: 150 },
  ],
};
