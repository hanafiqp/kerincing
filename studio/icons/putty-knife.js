// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "putty-knife", label: "Putty knife", group: "Outdoors & workshop", story: "Fills every hole", color: "#16B8C4", accent: "#A3B1CC",
  body: "metal", size: 1,
  glass: { front: ["blade", "grip"], back: [], top: ["putty"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="blade">
    <path class="sh" d="M7 5 H41 L32 27 H16 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M7 5 H41 L32 27 H16 Z" fill="#A3B1CC"/>
    </g>
    <g data-part="grip">
    <path class="sh" d="M22.6 26 H25.4 A4.6 4.6 0 0 1 30 30.6 V40.4 A4.6 4.6 0 0 1 25.4 45 H22.6 A4.6 4.6 0 0 1 18 40.4 V30.6 A4.6 4.6 0 0 1 22.6 26 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M22.6 26 H25.4 A4.6 4.6 0 0 1 30 30.6 V40.4 A4.6 4.6 0 0 1 25.4 45 H22.6 A4.6 4.6 0 0 1 18 40.4 V30.6 A4.6 4.6 0 0 1 22.6 26 Z" fill="#16B8C4"/>
    <path d="M24 33 L24 39" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="putty">
    <path class="sh" d="M7 4 H41 C41 9 36 7 33 10 C29 13 26 8 22 10 C17 13 14 8 7 9 Z" fill="#c110NaN" transform="translate(0 1.6)"/>
    <path d="M7 4 H41 C41 9 36 7 33 10 C29 13 26 8 22 10 C17 13 14 8 7 9 Z" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="blade">
    <path class="gap" d="M7 5 H41 L32 27 H16 Z"/>
    <path d="M7 5 H41 L32 27 H16 Z"/>
    </g>
    <g data-part="grip">
    <path class="gap" d="M22.6 26 H25.4 A4.6 4.6 0 0 1 30 30.6 V40.4 A4.6 4.6 0 0 1 25.4 45 H22.6 A4.6 4.6 0 0 1 18 40.4 V30.6 A4.6 4.6 0 0 1 22.6 26 Z"/>
    <path d="M22.6 26 H25.4 A4.6 4.6 0 0 1 30 30.6 V40.4 A4.6 4.6 0 0 1 25.4 45 H22.6 A4.6 4.6 0 0 1 18 40.4 V30.6 A4.6 4.6 0 0 1 22.6 26 Z"/>
    <path class="ko" d="M23.87 33 Q22.27 33 22.27 34.6 L22.27 37.4 Q22.27 39 23.87 39 L24.13 39 Q25.73 39 25.73 37.4 L25.73 34.6 Q25.73 33 24.13 33 Z"/>
    </g>
    <g data-part="putty">
    <path class="gap" d="M7 4 H41 C41 9 36 7 33 10 C29 13 26 8 22 10 C17 13 14 8 7 9 Z"/>
    <path d="M7 4 H41 C41 9 36 7 33 10 C29 13 26 8 22 10 C17 13 14 8 7 9 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="blade">
    <path class="s ac" d="M7 5 H41 L32 27 H16 Z"/>
    </g>
    <g data-part="grip">
    <path class="s" d="M22.6 26 H25.4 A4.6 4.6 0 0 1 30 30.6 V40.4 A4.6 4.6 0 0 1 25.4 45 H22.6 A4.6 4.6 0 0 1 18 40.4 V30.6 A4.6 4.6 0 0 1 22.6 26 Z"/>
    <path d="M24 33 L24 39"/>
    </g>
    <g data-part="putty">
    <path class="s ac" d="M7 4 H41 C41 9 36 7 33 10 C29 13 26 8 22 10 C17 13 14 8 7 9 Z"/>
    </g>
    </g>`,
  pen: { 0: [45.2, 6.9] },
  parts: { all: null, blade: "all", grip: "all", putty: "all" },
  motion: [
    { verb: "slide", part: "all", by: [4, 0], hold: 50, sfx: "squish" },
  ],
};
