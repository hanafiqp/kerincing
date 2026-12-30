// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "eyedropper", label: "Eyedropper", group: "Drawing tools", story: "Sucks up a drop of color", color: "#3F9BFF", accent: "#FF6B5E",
  body: "glass", size: 0.4,
  glass: { front: ["tube"], back: ["bulb"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="bulb">
    <path class="sh" d="M30.4 12.4 L35.6 7 A6.4 6.4 0 0 1 44 16 L38.8 20.8 Z" fill="#c15452" transform="translate(0 1.6)"/>
    <path d="M30.4 12.4 L35.6 7 A6.4 6.4 0 0 1 44 16 L38.8 20.8 Z" fill="#FF6B5E"/>
    </g>
    <g data-part="tube">
    <path class="sh" d="M26 15.6 L35.4 25 L17 43 H9.4 L5 44.4 L6.4 39.4 V34.6 Z" fill="#3378c9" transform="translate(0 1.6)"/>
    <path d="M26 15.6 L35.4 25 L17 43 H9.4 L5 44.4 L6.4 39.4 V34.6 Z" fill="#3F9BFF"/>
    <path class="sh" d="M25.09 10.24 Q26.4 9 27.66 10.28 L40.34 23.12 Q41.6 24.4 40.33 25.67 L39.27 26.73 Q38 28 36.73 26.73 L23.87 13.87 Q22.6 12.6 23.91 11.36 Z" fill="#3378c9" transform="translate(0 1.6)"/>
    <path d="M25.09 10.24 Q26.4 9 27.66 10.28 L40.34 23.12 Q41.6 24.4 40.33 25.67 L39.27 26.73 Q38 28 36.73 26.73 L23.87 13.87 Q22.6 12.6 23.91 11.36 Z" fill="#3F9BFF"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="bulb">
    <path class="gap" d="M30.4 12.4 L35.6 7 A6.4 6.4 0 0 1 44 16 L38.8 20.8 Z"/>
    <path d="M30.4 12.4 L35.6 7 A6.4 6.4 0 0 1 44 16 L38.8 20.8 Z"/>
    </g>
    <g data-part="tube">
    <path class="gap" d="M26 15.6 L35.4 25 L17 43 H9.4 L5 44.4 L6.4 39.4 V34.6 Z"/>
    <path d="M26 15.6 L35.4 25 L17 43 H9.4 L5 44.4 L6.4 39.4 V34.6 Z"/>
    <path class="gap" d="M25.09 10.24 Q26.4 9 27.66 10.28 L40.34 23.12 Q41.6 24.4 40.33 25.67 L39.27 26.73 Q38 28 36.73 26.73 L23.87 13.87 Q22.6 12.6 23.91 11.36 Z"/>
    <path d="M25.09 10.24 Q26.4 9 27.66 10.28 L40.34 23.12 Q41.6 24.4 40.33 25.67 L39.27 26.73 Q38 28 36.73 26.73 L23.87 13.87 Q22.6 12.6 23.91 11.36 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="bulb">
    <path class="s ac" d="M30.4 12.4 L35.6 7 A6.4 6.4 0 0 1 44 16 L38.8 20.8 Z"/>
    </g>
    <g data-part="tube">
    <path class="s" d="M26 15.6 L35.4 25 L17 43 H9.4 L5 44.4 L6.4 39.4 V34.6 Z"/>
    <path class="s" d="M25.09 10.24 Q26.4 9 27.66 10.28 L40.34 23.12 Q41.6 24.4 40.33 25.67 L39.27 26.73 Q38 28 36.73 26.73 L23.87 13.87 Q22.6 12.6 23.91 11.36 Z"/>
    </g>
    </g>`,
  pen: { 1: [18.2, 6.4], 2: "M25.4 11.71 L38.89 25.28" },
  parts: { all: null, bulb: "all", tube: "all" },
  motion: [
    { verb: "slide", part: "all", by: [3, -3], hold: 180, sfx: "slurp" },
  ],
};
