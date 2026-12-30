// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "package-arrow-down", label: "Package arrow down", group: "Orders & delivery", story: "Box thuds, arrow darts", color: "#F0A04B", accent: "#5B7CFF", accent2: "#FFD65C",
  body: "paper", size: 1.4,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="box">
    <path class="sh" d="M6 15.6 L24 25.4 L42 15.6 V31 A5 5 0 0 1 39.4 35.4 L26.4 42.4 A5 5 0 0 1 21.6 42.4 L8.6 35.4 A5 5 0 0 1 6 31 Z" fill="#C47A2A" transform="translate(0 1.6)"/>
    <path d="M6 15.6 L24 25.4 L42 15.6 V31 A5 5 0 0 1 39.4 35.4 L26.4 42.4 A5 5 0 0 1 21.6 42.4 L8.6 35.4 A5 5 0 0 1 6 31 Z" fill="#F0A04B"/>
    <rect x="22.8" y="25" width="2.4" height="17.6" fill="#C47A2A"/>
    <path d="M21.8 5.4 A4.6 4.6 0 0 1 26.2 5.4 L40.4 13 A1.6 1.6 0 0 1 40.4 15.8 L26.2 23.4 A4.6 4.6 0 0 1 21.8 23.4 L7.6 15.8 A1.6 1.6 0 0 1 7.6 13 Z" fill="#C47A2A"/>
    <path d="M24 7.5 L36.5 14.4 L24 21.2 L11.5 14.4 Z" fill="#FFD65C"/>
    <g data-part="lid">
    <path class="sh" d="M21.8 5.4 A4.6 4.6 0 0 1 26.2 5.4 L40.4 13 A1.6 1.6 0 0 1 40.4 15.8 L26.2 23.4 A4.6 4.6 0 0 1 21.8 23.4 L7.6 15.8 A1.6 1.6 0 0 1 7.6 13 Z" fill="#C47A2A" transform="translate(0 1)"/>
    <path d="M21.8 5.4 A4.6 4.6 0 0 1 26.2 5.4 L40.4 13 A1.6 1.6 0 0 1 40.4 15.8 L26.2 23.4 A4.6 4.6 0 0 1 21.8 23.4 L7.6 15.8 A1.6 1.6 0 0 1 7.6 13 Z" fill="#FFE3B8"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#5B7CFF"/>
    <path d="M35.6 30.5 Q34.15 30.5 34.15 31.95 L34.15 36.85 Q34.15 38.3 35.6 38.3 L35.6 38.3 Q37.05 38.3 37.05 36.85 L37.05 31.95 Q37.05 30.5 35.6 30.5 Z" fill="#fff"/>
    <path d="M39.1 35 Q38.07 33.97 37.05 35 L36.17 35.88 Q35.6 36.45 35.03 35.88 L34.15 35 Q33.13 33.97 32.1 35 L32.1 35 Q31.07 36.03 32.1 37.05 L35.03 39.98 Q35.6 40.55 36.17 39.98 L39.1 37.05 Q40.13 36.03 39.1 35 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="box">
    <path d="M6 17 L24 26.8 L42 17 V31 A5 5 0 0 1 39.4 35.4 L26.4 42.4 A5 5 0 0 1 21.6 42.4 L8.6 35.4 A5 5 0 0 1 6 31 Z"/>
    <rect class="ko" x="22.6" y="25" width="2.8" height="18"/>
    <g data-part="lid">
    <path class="gap" d="M21.8 5.4 A4.6 4.6 0 0 1 26.2 5.4 L40.4 13 A1.6 1.6 0 0 1 40.4 15.8 L26.2 23.4 A4.6 4.6 0 0 1 21.8 23.4 L7.6 15.8 A1.6 1.6 0 0 1 7.6 13 Z"/>
    <path d="M21.8 5.4 A4.6 4.6 0 0 1 26.2 5.4 L40.4 13 A1.6 1.6 0 0 1 40.4 15.8 L26.2 23.4 A4.6 4.6 0 0 1 21.8 23.4 L7.6 15.8 A1.6 1.6 0 0 1 7.6 13 Z"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M35.6 30.5 Q34.15 30.5 34.15 31.95 L34.15 36.85 Q34.15 38.3 35.6 38.3 L35.6 38.3 Q37.05 38.3 37.05 36.85 L37.05 31.95 Q37.05 30.5 35.6 30.5 Z"/>
    <path class="ko" d="M39.1 35 Q38.07 33.97 37.05 35 L36.17 35.88 Q35.6 36.45 35.03 35.88 L34.15 35 Q33.13 33.97 32.1 35 L32.1 35 Q31.07 36.03 32.1 37.05 L35.03 39.98 Q35.6 40.55 36.17 39.98 L39.1 37.05 Q40.13 36.03 39.1 35 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="box">
    <path class="s" d="M6 15.6 L24 25.4 L42 15.6 V31 A5 5 0 0 1 39.4 35.4 L26.4 42.4 A5 5 0 0 1 21.6 42.4 L8.6 35.4 A5 5 0 0 1 6 31 Z"/>
    <path d="M24 25 V42"/>
    <path class="s" d="M21.8 5.4 A4.6 4.6 0 0 1 26.2 5.4 L40.4 13 A1.6 1.6 0 0 1 40.4 15.8 L26.2 23.4 A4.6 4.6 0 0 1 21.8 23.4 L7.6 15.8 A1.6 1.6 0 0 1 7.6 13 Z"/>
    <path class="s a2" d="M24 7.5 L36.5 14.4 L24 21.2 L11.5 14.4 Z"/>
    <g data-part="lid">
    <path class="s lt" d="M21.8 5.4 A4.6 4.6 0 0 1 26.2 5.4 L40.4 13 A1.6 1.6 0 0 1 40.4 15.8 L26.2 23.4 A4.6 4.6 0 0 1 21.8 23.4 L7.6 15.8 A1.6 1.6 0 0 1 7.6 13 Z"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M35.6 30.5 L35.6 38.3 M39.1 35 L35.6 38.5 L32.1 35"/>
    </g>`,
  pen: { 0: [102.8, 7.4], 3: 0 },
  parts: { base: null, box: "base", lid: "box", mark: null },
  motion: [
    { verb: "press", depth: 1.6, sfx: "chop", part: "base" },
    { part: "mark", verb: "slide", by: [0, 3.4], hold: 70, sfx: "fall", delay: 150 },
  ],
};
