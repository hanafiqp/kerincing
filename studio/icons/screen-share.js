// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "screen-share", label: "Screen share", group: "Plans & scans", story: "Now everyone sees it", color: "#8B5CF6", accent: "#FF8A3D",
  body: "plastic", size: 1,
  glass: { front: ["screen"], back: ["foot"], top: ["arrow"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="screen">
    <path class="sh" d="M8 5 H40 A5 5 0 0 1 45 10 V30 A5 5 0 0 1 40 35 H8 A5 5 0 0 1 3 30 V10 A5 5 0 0 1 8 5 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M8 5 H40 A5 5 0 0 1 45 10 V30 A5 5 0 0 1 40 35 H8 A5 5 0 0 1 3 30 V10 A5 5 0 0 1 8 5 Z" fill="#8B5CF6"/>
    </g>
    <g data-part="arrow">
    <path d="M24 28 L24 13 M17.6 18.6 L24 12.4 L30.4 18.6" fill="none" stroke="#fff" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="foot">
    <path class="sh" d="M16.4 38.4 H31.6 A2.4 2.4 0 0 1 34 40.8 V41.4 A2.4 2.4 0 0 1 31.6 43.8 H16.4 A2.4 2.4 0 0 1 14 41.4 V40.8 A2.4 2.4 0 0 1 16.4 38.4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M16.4 38.4 H31.6 A2.4 2.4 0 0 1 34 40.8 V41.4 A2.4 2.4 0 0 1 31.6 43.8 H16.4 A2.4 2.4 0 0 1 14 41.4 V40.8 A2.4 2.4 0 0 1 16.4 38.4 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="screen">
    <path class="gap" d="M8 5 H40 A5 5 0 0 1 45 10 V30 A5 5 0 0 1 40 35 H8 A5 5 0 0 1 3 30 V10 A5 5 0 0 1 8 5 Z"/>
    <path d="M8 5 H40 A5 5 0 0 1 45 10 V30 A5 5 0 0 1 40 35 H8 A5 5 0 0 1 3 30 V10 A5 5 0 0 1 8 5 Z"/>
    </g>
    <g data-part="arrow">
    <path class="ko" d="M24.18 28 Q26.38 28 26.38 25.8 L26.38 15.2 Q26.38 13 24.18 13 L23.82 13 Q21.62 13 21.62 15.2 L21.62 25.8 Q21.62 28 23.82 28 Z"/>
    <path class="ko" d="M17.72 18.73 Q19.25 20.31 20.83 18.78 L23.43 16.26 Q24 15.71 24.57 16.26 L27.17 18.78 Q28.75 20.31 30.28 18.73 L30.52 18.47 Q32.05 16.89 30.47 15.36 L24.57 9.65 Q24 9.09 23.43 9.65 L17.53 15.36 Q15.95 16.89 17.48 18.47 Z"/>
    </g>
    <g data-part="foot">
    <path class="gap" d="M16.4 38.4 H31.6 A2.4 2.4 0 0 1 34 40.8 V41.4 A2.4 2.4 0 0 1 31.6 43.8 H16.4 A2.4 2.4 0 0 1 14 41.4 V40.8 A2.4 2.4 0 0 1 16.4 38.4 Z"/>
    <path d="M16.4 38.4 H31.6 A2.4 2.4 0 0 1 34 40.8 V41.4 A2.4 2.4 0 0 1 31.6 43.8 H16.4 A2.4 2.4 0 0 1 14 41.4 V40.8 A2.4 2.4 0 0 1 16.4 38.4 Z"/>
    </g>`,
  line: `
    <g data-part="screen">
    <path class="s" d="M8 5 H40 A5 5 0 0 1 45 10 V30 A5 5 0 0 1 40 35 H8 A5 5 0 0 1 3 30 V10 A5 5 0 0 1 8 5 Z"/>
    </g>
    <g data-part="arrow">
    <path d="M24 28 L24 13 M17.6 18.6 L24 12.4 L30.4 18.6"/>
    </g>
    <g data-part="foot">
    <path class="s ac" d="M16.4 38.4 H31.6 A2.4 2.4 0 0 1 34 40.8 V41.4 A2.4 2.4 0 0 1 31.6 43.8 H16.4 A2.4 2.4 0 0 1 14 41.4 V40.8 A2.4 2.4 0 0 1 16.4 38.4 Z"/>
    </g>`,
  pen: { 0: [41.6, 7.4], 2: "M32.7 41.1 L15.3 41.1" },
  parts: { screen: null, arrow: null, foot: null },
  motion: [
    { verb: "slide", part: "arrow", by: [0, -3], hold: 50, sfx: "sent" },
  ],
};
