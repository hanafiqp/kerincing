// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "panel-right-dashed", label: "Panel right dashed", group: "Page layouts", story: "The panel may go here", color: "#8B6CFF", accent: "#FFB52E",
  body: "ui", size: 1,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#8B6CFF"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M29.8 9.4 H30.2 A2 2 0 0 1 32.2 11.4 V15.8 A2 2 0 0 1 30.2 17.8 H29.8 A2 2 0 0 1 27.8 15.8 V11.4 A2 2 0 0 1 29.8 9.4 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M29.8 9.4 H30.2 A2 2 0 0 1 32.2 11.4 V15.8 A2 2 0 0 1 30.2 17.8 H29.8 A2 2 0 0 1 27.8 15.8 V11.4 A2 2 0 0 1 29.8 9.4 Z" fill="#FFB52E"/>
    <path class="sh" d="M29.8 19.8 H30.2 A2 2 0 0 1 32.2 21.8 V26.2 A2 2 0 0 1 30.2 28.2 H29.8 A2 2 0 0 1 27.8 26.2 V21.8 A2 2 0 0 1 29.8 19.8 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M29.8 19.8 H30.2 A2 2 0 0 1 32.2 21.8 V26.2 A2 2 0 0 1 30.2 28.2 H29.8 A2 2 0 0 1 27.8 26.2 V21.8 A2 2 0 0 1 29.8 19.8 Z" fill="#FFB52E"/>
    <path class="sh" d="M29.8 30.2 H30.2 A2 2 0 0 1 32.2 32.2 V36.6 A2 2 0 0 1 30.2 38.6 H29.8 A2 2 0 0 1 27.8 36.6 V32.2 A2 2 0 0 1 29.8 30.2 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M29.8 30.2 H30.2 A2 2 0 0 1 32.2 32.2 V36.6 A2 2 0 0 1 30.2 38.6 H29.8 A2 2 0 0 1 27.8 36.6 V32.2 A2 2 0 0 1 29.8 30.2 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M29.8 9.4 H30.2 A2 2 0 0 1 32.2 11.4 V15.8 A2 2 0 0 1 30.2 17.8 H29.8 A2 2 0 0 1 27.8 15.8 V11.4 A2 2 0 0 1 29.8 9.4 Z"/>
    <path d="M29.8 9.4 H30.2 A2 2 0 0 1 32.2 11.4 V15.8 A2 2 0 0 1 30.2 17.8 H29.8 A2 2 0 0 1 27.8 15.8 V11.4 A2 2 0 0 1 29.8 9.4 Z"/>
    <path class="gap" d="M29.8 19.8 H30.2 A2 2 0 0 1 32.2 21.8 V26.2 A2 2 0 0 1 30.2 28.2 H29.8 A2 2 0 0 1 27.8 26.2 V21.8 A2 2 0 0 1 29.8 19.8 Z"/>
    <path d="M29.8 19.8 H30.2 A2 2 0 0 1 32.2 21.8 V26.2 A2 2 0 0 1 30.2 28.2 H29.8 A2 2 0 0 1 27.8 26.2 V21.8 A2 2 0 0 1 29.8 19.8 Z"/>
    <path class="gap" d="M29.8 30.2 H30.2 A2 2 0 0 1 32.2 32.2 V36.6 A2 2 0 0 1 30.2 38.6 H29.8 A2 2 0 0 1 27.8 36.6 V32.2 A2 2 0 0 1 29.8 30.2 Z"/>
    <path d="M29.8 30.2 H30.2 A2 2 0 0 1 32.2 32.2 V36.6 A2 2 0 0 1 30.2 38.6 H29.8 A2 2 0 0 1 27.8 36.6 V32.2 A2 2 0 0 1 29.8 30.2 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M29.8 9.4 H30.2 A2 2 0 0 1 32.2 11.4 V15.8 A2 2 0 0 1 30.2 17.8 H29.8 A2 2 0 0 1 27.8 15.8 V11.4 A2 2 0 0 1 29.8 9.4 Z"/>
    <path class="s ac" d="M29.8 19.8 H30.2 A2 2 0 0 1 32.2 21.8 V26.2 A2 2 0 0 1 30.2 28.2 H29.8 A2 2 0 0 1 27.8 26.2 V21.8 A2 2 0 0 1 29.8 19.8 Z"/>
    <path class="s ac" d="M29.8 30.2 H30.2 A2 2 0 0 1 32.2 32.2 V36.6 A2 2 0 0 1 30.2 38.6 H29.8 A2 2 0 0 1 27.8 36.6 V32.2 A2 2 0 0 1 29.8 30.2 Z"/>
    </g>`,
  pen: { 0: [39.2, 7.4] },
  parts: { frame: null, main: null },
  motion: [
    { verb: "press", part: "main", depth: 1.4, sfx: "dashes" },
  ],
};
