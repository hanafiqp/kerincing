// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "layout-split-diagonal", label: "Layout split diagonal", group: "Page layouts", story: "Cut from corner to corner", color: "#8B6CFF", accent: "#FFB52E",
  body: "ui", size: 1,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#8B6CFF"/>
    <path d="M37.2 9.4 Q39.6 9.4 39.6 11.8 L39.6 33.6 Q39.6 36 37.9 34.3 L14.7 11.1 Q13 9.4 15.4 9.4 Z" fill="#e5dfff"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M10.8 38.6 Q8.4 38.6 8.4 36.2 L8.4 14.4 Q8.4 12 10.1 13.7 L33.3 36.9 Q35 38.6 32.6 38.6 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M10.8 38.6 Q8.4 38.6 8.4 36.2 L8.4 14.4 Q8.4 12 10.1 13.7 L33.3 36.9 Q35 38.6 32.6 38.6 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="ko" d="M37.2 9.4 Q39.6 9.4 39.6 11.8 L39.6 33.6 Q39.6 36 37.9 34.3 L14.7 11.1 Q13 9.4 15.4 9.4 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M10.8 38.6 Q8.4 38.6 8.4 36.2 L8.4 14.4 Q8.4 12 10.1 13.7 L33.3 36.9 Q35 38.6 32.6 38.6 Z"/>
    <path d="M10.8 38.6 Q8.4 38.6 8.4 36.2 L8.4 14.4 Q8.4 12 10.1 13.7 L33.3 36.9 Q35 38.6 32.6 38.6 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="s lt" d="M37.2 9.4 Q39.6 9.4 39.6 11.8 L39.6 33.6 Q39.6 36 37.9 34.3 L14.7 11.1 Q13 9.4 15.4 9.4 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M10.8 38.6 Q8.4 38.6 8.4 36.2 L8.4 14.4 Q8.4 12 10.1 13.7 L33.3 36.9 Q35 38.6 32.6 38.6 Z"/>
    </g>`,
  pen: { 0: [39.2, 7.4], 2: [42.2, 6.3] },
  parts: { frame: null, main: null },
  motion: [
    { verb: "slide", part: "main", by: [-1.4, 1.4], hold: 50, sfx: "split" },
  ],
};
