// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "layout-cards", label: "Layout cards", group: "Layout", story: "Card hops forward", color: "#8B6CFF", accent: "#FFB52E",
  body: "ui", size: 1,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#8B6CFF"/>
    <path d="M10.4 15 H13.8 A2 2 0 0 1 15.8 17 V31 A2 2 0 0 1 13.8 33 H10.4 A2 2 0 0 1 8.4 31 V17 A2 2 0 0 1 10.4 15 Z" fill="#e5dfff"/>
    <path d="M34.2 15 H37.6 A2 2 0 0 1 39.6 17 V31 A2 2 0 0 1 37.6 33 H34.2 A2 2 0 0 1 32.2 31 V17 A2 2 0 0 1 34.2 15 Z" fill="#e5dfff"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M20.8 12.4 H27.2 A2 2 0 0 1 29.2 14.4 V33.6 A2 2 0 0 1 27.2 35.6 H20.8 A2 2 0 0 1 18.8 33.6 V14.4 A2 2 0 0 1 20.8 12.4 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M20.8 12.4 H27.2 A2 2 0 0 1 29.2 14.4 V33.6 A2 2 0 0 1 27.2 35.6 H20.8 A2 2 0 0 1 18.8 33.6 V14.4 A2 2 0 0 1 20.8 12.4 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="ko" d="M10.4 15 H13.8 A2 2 0 0 1 15.8 17 V31 A2 2 0 0 1 13.8 33 H10.4 A2 2 0 0 1 8.4 31 V17 A2 2 0 0 1 10.4 15 Z"/>
    <path class="ko" d="M34.2 15 H37.6 A2 2 0 0 1 39.6 17 V31 A2 2 0 0 1 37.6 33 H34.2 A2 2 0 0 1 32.2 31 V17 A2 2 0 0 1 34.2 15 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M20.8 12.4 H27.2 A2 2 0 0 1 29.2 14.4 V33.6 A2 2 0 0 1 27.2 35.6 H20.8 A2 2 0 0 1 18.8 33.6 V14.4 A2 2 0 0 1 20.8 12.4 Z"/>
    <path d="M20.8 12.4 H27.2 A2 2 0 0 1 29.2 14.4 V33.6 A2 2 0 0 1 27.2 35.6 H20.8 A2 2 0 0 1 18.8 33.6 V14.4 A2 2 0 0 1 20.8 12.4 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="s lt" d="M10.4 15 H13.8 A2 2 0 0 1 15.8 17 V31 A2 2 0 0 1 13.8 33 H10.4 A2 2 0 0 1 8.4 31 V17 A2 2 0 0 1 10.4 15 Z"/>
    <path class="s lt" d="M34.2 15 H37.6 A2 2 0 0 1 39.6 17 V31 A2 2 0 0 1 37.6 33 H34.2 A2 2 0 0 1 32.2 31 V17 A2 2 0 0 1 34.2 15 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M20.8 12.4 H27.2 A2 2 0 0 1 29.2 14.4 V33.6 A2 2 0 0 1 27.2 35.6 H20.8 A2 2 0 0 1 18.8 33.6 V14.4 A2 2 0 0 1 20.8 12.4 Z"/>
    </g>`,
  pen: { 0: [39.2, 7.4] },
  parts: { frame: null, main: null },
  motion: [
    { verb: "slide", part: "main", by: [0, -2.4], hold: 50, sfx: "count" },
  ],
};
