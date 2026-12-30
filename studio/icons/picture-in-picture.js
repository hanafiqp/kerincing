// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "picture-in-picture", label: "Picture in picture", group: "Layout", story: "Small window pops out", color: "#4B5BD6", accent: "#FFB52E",
  body: "ui", size: 0.9,
  glass: { front: ["big"], back: ["small"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="big">
    <path class="sh" d="M10 6 H38 A6 6 0 0 1 44 12 V21 H37 V13 H11 V32 H20 V39 H10 A6 6 0 0 1 4 33 V12 A6 6 0 0 1 10 6 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M10 6 H38 A6 6 0 0 1 44 12 V21 H37 V13 H11 V32 H20 V39 H10 A6 6 0 0 1 4 33 V12 A6 6 0 0 1 10 6 Z" fill="#4B5BD6"/>
    </g>
    <g data-part="small">
    <path class="sh" d="M27.4 24 H41 A4 4 0 0 1 45 28 V38 A4 4 0 0 1 41 42 H27.4 A4 4 0 0 1 23.4 38 V28 A4 4 0 0 1 27.4 24 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M27.4 24 H41 A4 4 0 0 1 45 28 V38 A4 4 0 0 1 41 42 H27.4 A4 4 0 0 1 23.4 38 V28 A4 4 0 0 1 27.4 24 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="big">
    <path class="gap" d="M10 6 H38 A6 6 0 0 1 44 12 V21 H37 V13 H11 V32 H20 V39 H10 A6 6 0 0 1 4 33 V12 A6 6 0 0 1 10 6 Z"/>
    <path d="M10 6 H38 A6 6 0 0 1 44 12 V21 H37 V13 H11 V32 H20 V39 H10 A6 6 0 0 1 4 33 V12 A6 6 0 0 1 10 6 Z"/>
    </g>
    <g data-part="small">
    <path class="gap" d="M27.4 24 H41 A4 4 0 0 1 45 28 V38 A4 4 0 0 1 41 42 H27.4 A4 4 0 0 1 23.4 38 V28 A4 4 0 0 1 27.4 24 Z"/>
    <path d="M27.4 24 H41 A4 4 0 0 1 45 28 V38 A4 4 0 0 1 41 42 H27.4 A4 4 0 0 1 23.4 38 V28 A4 4 0 0 1 27.4 24 Z"/>
    </g>`,
  line: `
    <g data-part="big">
    <path class="s" d="M10 6 H38 A6 6 0 0 1 44 12 V21 H37 V13 H11 V32 H20 V39 H10 A6 6 0 0 1 4 33 V12 A6 6 0 0 1 10 6 Z"/>
    </g>
    <g data-part="small">
    <path class="s ac" d="M27.4 24 H41 A4 4 0 0 1 45 28 V38 A4 4 0 0 1 41 42 H27.4 A4 4 0 0 1 23.4 38 V28 A4 4 0 0 1 27.4 24 Z"/>
    </g>`,
  pen: { 0: "M18.7 35.5 L9.31 35.5 L7.5 33.69 L7.5 11.31 L9.31 9.5 L38.69 9.5 L40.5 11.31 L40.5 19.7", 1: [21.2, 5.6] },
  parts: { big: null, small: null },
  motion: [
    { verb: "slide", part: "small", by: [-3, -3], hold: 160, sfx: "pop" },
  ],
};
