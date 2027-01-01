// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tooth-warning", label: "Tooth warning", group: "Care actions", story: "Tooth shines, warning wobbles", color: "#22C7C7", accent: "#FFC83D",
  body: "ceramic", size: 0.1,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="tooth">
    <path class="sh" d="M14 7 C18 7 20 9 24 9 C28 9 30 7 34 7 C39.5 7 42 11.5 41 18 C40 24 37 27 36.5 33 C36 38 35 43 31.5 43 C28 43 28 33 24 33 C20 33 20 43 16.5 43 C13 43 12 38 11.5 33 C11 27 8 24 7 18 C6 11.5 8.5 7 14 7 Z" fill="#CBEDEF" transform="translate(0 1.6)"/>
    <path d="M14 7 C18 7 20 9 24 9 C28 9 30 7 34 7 C39.5 7 42 11.5 41 18 C40 24 37 27 36.5 33 C36 38 35 43 31.5 43 C28 43 28 33 24 33 C20 33 20 43 16.5 43 C13 43 12 38 11.5 33 C11 27 8 24 7 18 C6 11.5 8.5 7 14 7 Z" fill="#FFFFFF"/>
    <path class="hl" d="M11.5 17 C11.5 13.5 13 11.5 16 11.2" fill="none" stroke="#D8F7F7" stroke-width="2.2" stroke-linecap="round"/>
    <path class="dt" d="M20 22 Q24 25 28 22" fill="none" stroke="#119C9C" stroke-width="1.6" stroke-linecap="round"/>
    </g>
    <g data-part="sparkle">
    <path class="sh" d="M39 2.5 Q40.2 8.3 46 9.5 Q40.2 10.7 39 16.5 Q37.8 10.7 32 9.5 Q37.8 8.3 39 2.5 Z" fill="#119C9C" transform="translate(0 1)"/>
    <path d="M39 2.5 Q40.2 8.3 46 9.5 Q40.2 10.7 39 16.5 Q37.8 10.7 32 9.5 Q37.8 8.3 39 2.5 Z" fill="#22C7C7"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FFC83D"/>
    <path d="M34.15 30.4 A1.45 1.45 0 0 1 37.05 30.4 L37.05 35.3 A1.45 1.45 0 0 1 34.15 35.3 Z" fill="#fff"/>
    <path d="M33.92 38.6 A1.68 1.68 0 1 0 37.28 38.6 A1.68 1.68 0 1 0 33.92 38.6 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="tooth">
    <path d="M14 7 C18 7 20 9 24 9 C28 9 30 7 34 7 C39.5 7 42 11.5 41 18 C40 24 37 27 36.5 33 C36 38 35 43 31.5 43 C28 43 28 33 24 33 C20 33 20 43 16.5 43 C13 43 12 38 11.5 33 C11 27 8 24 7 18 C6 11.5 8.5 7 14 7 Z"/>
    <path class="ko dt" d="M10.6 17 C10.6 12.8 12.5 10.4 16 10.1 V12.3 C13.8 12.6 12.6 14.3 12.6 17 Z"/>
    </g>
    <g data-part="sparkle">
    <path class="gap" d="M39 2.5 Q40.2 8.3 46 9.5 Q40.2 10.7 39 16.5 Q37.8 10.7 32 9.5 Q37.8 8.3 39 2.5 Z"/>
    <path d="M39 2.5 Q40.2 8.3 46 9.5 Q40.2 10.7 39 16.5 Q37.8 10.7 32 9.5 Q37.8 8.3 39 2.5 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M34.15 30.4 A1.45 1.45 0 0 1 37.05 30.4 L37.05 35.3 A1.45 1.45 0 0 1 34.15 35.3 Z"/>
    <path class="ko" d="M33.92 38.6 A1.68 1.68 0 1 0 37.28 38.6 A1.68 1.68 0 1 0 33.92 38.6 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="tooth">
    <path class="s lt" d="M14 7 C18 7 20 9 24 9 C28 9 30 7 34 7 C39.5 7 42 11.5 41 18 C40 24 37 27 36.5 33 C36 38 35 43 31.5 43 C28 43 28 33 24 33 C20 33 20 43 16.5 43 C13 43 12 38 11.5 33 C11 27 8 24 7 18 C6 11.5 8.5 7 14 7 Z"/>
    <path class="dt" d="M11.5 17 C11.5 13.5 13 11.5 16 11.2"/>
    </g>
    <g data-part="sparkle">
    <path class="s" d="M39 2.5 Q40.2 8.3 46 9.5 Q40.2 10.7 39 16.5 Q37.8 10.7 32 9.5 Q37.8 8.3 39 2.5 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M35.6 30.4 L35.6 35.3"/>
    <circle class="dot" cx="35.6" cy="38.6" r="1.4"/>
    </g>`,
  pen: { 0: [3.8, 7.4] },
  parts: { base: null, tooth: "base", sparkle: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, -2], hold: 50, sfx: "sparkle", part: "base" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150 },
  ],
};
