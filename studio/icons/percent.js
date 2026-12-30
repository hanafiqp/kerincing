// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "percent", label: "Percent", group: "Basics", story: "Both rings pop", color: "#8B6CFF", accent: "#FFC83D",
  body: "ui", size: 1.2,
  glass: { front: ["ringA", "ringB"], back: ["slash"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="slash">
    <path class="sh" d="M11.87 40.71 Q14.1 42.52 15.92 40.29 L38.29 12.76 Q40.1 10.52 37.87 8.71 L36.13 7.29 Q33.9 5.48 32.08 7.71 L9.71 35.24 Q7.9 37.48 10.13 39.29 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M11.87 40.71 Q14.1 42.52 15.92 40.29 L38.29 12.76 Q40.1 10.52 37.87 8.71 L36.13 7.29 Q33.9 5.48 32.08 7.71 L9.71 35.24 Q7.9 37.48 10.13 39.29 Z" fill="#8B6CFF"/>
    </g>
    <g data-part="ringA">
    <path class="sh" d="M4 13 A8.4 8.4 0 1 0 20.8 13 A8.4 8.4 0 1 0 4 13 Z" fill="#c1993a" transform="translate(0 1.6)"/>
    <path d="M4 13 A8.4 8.4 0 1 0 20.8 13 A8.4 8.4 0 1 0 4 13 Z" fill="#FFC83D"/>
    <path d="M9.4 13 A3 3 0 1 0 15.4 13 A3 3 0 1 0 9.4 13 Z" fill="#fff3d4"/>
    </g>
    <g data-part="ringB">
    <path class="sh" d="M27.2 35 A8.4 8.4 0 1 0 44 35 A8.4 8.4 0 1 0 27.2 35 Z" fill="#c1993a" transform="translate(0 1.6)"/>
    <path d="M27.2 35 A8.4 8.4 0 1 0 44 35 A8.4 8.4 0 1 0 27.2 35 Z" fill="#FFC83D"/>
    <path d="M32.6 35 A3 3 0 1 0 38.6 35 A3 3 0 1 0 32.6 35 Z" fill="#fff3d4"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="slash">
    <path class="gap" d="M11.87 40.71 Q14.1 42.52 15.92 40.29 L38.29 12.76 Q40.1 10.52 37.87 8.71 L36.13 7.29 Q33.9 5.48 32.08 7.71 L9.71 35.24 Q7.9 37.48 10.13 39.29 Z"/>
    <path d="M11.87 40.71 Q14.1 42.52 15.92 40.29 L38.29 12.76 Q40.1 10.52 37.87 8.71 L36.13 7.29 Q33.9 5.48 32.08 7.71 L9.71 35.24 Q7.9 37.48 10.13 39.29 Z"/>
    </g>
    <g data-part="ringA">
    <path class="gap" d="M4 13 A8.4 8.4 0 1 0 20.8 13 A8.4 8.4 0 1 0 4 13 Z"/>
    <path d="M4 13 A8.4 8.4 0 1 0 20.8 13 A8.4 8.4 0 1 0 4 13 Z"/>
    <path class="ko" d="M9.4 13 A3 3 0 1 0 15.4 13 A3 3 0 1 0 9.4 13 Z"/>
    </g>
    <g data-part="ringB">
    <path class="gap" d="M27.2 35 A8.4 8.4 0 1 0 44 35 A8.4 8.4 0 1 0 27.2 35 Z"/>
    <path d="M27.2 35 A8.4 8.4 0 1 0 44 35 A8.4 8.4 0 1 0 27.2 35 Z"/>
    <path class="ko" d="M32.6 35 A3 3 0 1 0 38.6 35 A3 3 0 1 0 32.6 35 Z"/>
    </g>`,
  line: `
    <g data-part="slash">
    <path class="s" d="M11.87 40.71 Q14.1 42.52 15.92 40.29 L38.29 12.76 Q40.1 10.52 37.87 8.71 L36.13 7.29 Q33.9 5.48 32.08 7.71 L9.71 35.24 Q7.9 37.48 10.13 39.29 Z"/>
    </g>
    <g data-part="ringA">
    <path class="s ac" d="M4 13 A8.4 8.4 0 1 0 20.8 13 A8.4 8.4 0 1 0 4 13 Z"/>
    <path class="s lt" d="M9.4 13 A3 3 0 1 0 15.4 13 A3 3 0 1 0 9.4 13 Z"/>
    </g>
    <g data-part="ringB">
    <path class="s ac" d="M27.2 35 A8.4 8.4 0 1 0 44 35 A8.4 8.4 0 1 0 27.2 35 Z"/>
    <path class="s lt" d="M32.6 35 A3 3 0 1 0 38.6 35 A3 3 0 1 0 32.6 35 Z"/>
    </g>`,
  pen: { 0: "M11 40 L37 8", 1: [27.8, 6.2], 3: [27.8, 6.2] },
  parts: { slash: null, ringA: null, ringB: null },
  motion: [
    { verb: "pop", part: "ringA", scale: 1.22, sfx: "percent" },
    { verb: "pop", part: "ringB", scale: 1.22, delay: 140, sfx: "none" },
  ],
};
