// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "image", label: "Image", group: "Basics", story: "Sun hops over the hills", color: "#3F9BFF", accent: "#FFC83D",
  body: "paper", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 7 H38 A6 6 0 0 1 44 13 V35 A6 6 0 0 1 38 41 H10 A6 6 0 0 1 4 35 V13 A6 6 0 0 1 10 7 Z" fill="#3378c9" transform="translate(0 1.6)"/>
    <path d="M10 7 H38 A6 6 0 0 1 44 13 V35 A6 6 0 0 1 38 41 H10 A6 6 0 0 1 4 35 V13 A6 6 0 0 1 10 7 Z" fill="#3F9BFF"/>
    <path d="M9.4 33.4 L17 23.6 Q18.6 21.8 20.4 23.4 L25.4 28 L29.4 23.8 Q31 22.2 32.6 23.8 L38.6 30.6 V32.6 A3 3 0 0 1 35.6 35.6 H11.4 Q8.2 35.6 9.4 33.4 Z" fill="#d5e9ff"/>
    </g>
    <g data-part="sun">
    <path class="sh" d="M10.5 16.4 A3.9 3.9 0 1 0 18.3 16.4 A3.9 3.9 0 1 0 10.5 16.4 Z" fill="#c1993a" transform="translate(0 1.6)"/>
    <path d="M10.5 16.4 A3.9 3.9 0 1 0 18.3 16.4 A3.9 3.9 0 1 0 10.5 16.4 Z" fill="#FFC83D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 7 H38 A6 6 0 0 1 44 13 V35 A6 6 0 0 1 38 41 H10 A6 6 0 0 1 4 35 V13 A6 6 0 0 1 10 7 Z"/>
    <path d="M10 7 H38 A6 6 0 0 1 44 13 V35 A6 6 0 0 1 38 41 H10 A6 6 0 0 1 4 35 V13 A6 6 0 0 1 10 7 Z"/>
    <path class="ko" d="M9.4 33.4 L17 23.6 Q18.6 21.8 20.4 23.4 L25.4 28 L29.4 23.8 Q31 22.2 32.6 23.8 L38.6 30.6 V32.6 A3 3 0 0 1 35.6 35.6 H11.4 Q8.2 35.6 9.4 33.4 Z"/>
    </g>
    <g data-part="sun">
    <path class="ko" d="M10.5 16.4 A3.9 3.9 0 1 0 18.3 16.4 A3.9 3.9 0 1 0 10.5 16.4 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 7 H38 A6 6 0 0 1 44 13 V35 A6 6 0 0 1 38 41 H10 A6 6 0 0 1 4 35 V13 A6 6 0 0 1 10 7 Z"/>
    <path class="s lt" d="M9.4 33.4 L17 23.6 Q18.6 21.8 20.4 23.4 L25.4 28 L29.4 23.8 Q31 22.2 32.6 23.8 L38.6 30.6 V32.6 A3 3 0 0 1 35.6 35.6 H11.4 Q8.2 35.6 9.4 33.4 Z"/>
    </g>
    <g data-part="sun">
    <path class="s ac" d="M10.5 16.4 A3.9 3.9 0 1 0 18.3 16.4 A3.9 3.9 0 1 0 10.5 16.4 Z"/>
    </g>`,
  pen: { 0: [39.2, 7.4] },
  parts: { frame: null, sun: null },
  motion: [
    { verb: "slide", part: "sun", by: [17, 0], hold: 160, sfx: "view" },
  ],
};
