// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "panel-left-dashed", label: "Panel left dashed", group: "Page layouts", story: "The panel may go here", color: "#5B7CFF", accent: "#FFB52E",
  body: "ui", size: 1,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#5B7CFF"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M17.8 9.4 H18.2 A2 2 0 0 1 20.2 11.4 V15.8 A2 2 0 0 1 18.2 17.8 H17.8 A2 2 0 0 1 15.8 15.8 V11.4 A2 2 0 0 1 17.8 9.4 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M17.8 9.4 H18.2 A2 2 0 0 1 20.2 11.4 V15.8 A2 2 0 0 1 18.2 17.8 H17.8 A2 2 0 0 1 15.8 15.8 V11.4 A2 2 0 0 1 17.8 9.4 Z" fill="#FFB52E"/>
    <path class="sh" d="M17.8 19.8 H18.2 A2 2 0 0 1 20.2 21.8 V26.2 A2 2 0 0 1 18.2 28.2 H17.8 A2 2 0 0 1 15.8 26.2 V21.8 A2 2 0 0 1 17.8 19.8 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M17.8 19.8 H18.2 A2 2 0 0 1 20.2 21.8 V26.2 A2 2 0 0 1 18.2 28.2 H17.8 A2 2 0 0 1 15.8 26.2 V21.8 A2 2 0 0 1 17.8 19.8 Z" fill="#FFB52E"/>
    <path class="sh" d="M17.8 30.2 H18.2 A2 2 0 0 1 20.2 32.2 V36.6 A2 2 0 0 1 18.2 38.6 H17.8 A2 2 0 0 1 15.8 36.6 V32.2 A2 2 0 0 1 17.8 30.2 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M17.8 30.2 H18.2 A2 2 0 0 1 20.2 32.2 V36.6 A2 2 0 0 1 18.2 38.6 H17.8 A2 2 0 0 1 15.8 36.6 V32.2 A2 2 0 0 1 17.8 30.2 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M17.8 9.4 H18.2 A2 2 0 0 1 20.2 11.4 V15.8 A2 2 0 0 1 18.2 17.8 H17.8 A2 2 0 0 1 15.8 15.8 V11.4 A2 2 0 0 1 17.8 9.4 Z"/>
    <path d="M17.8 9.4 H18.2 A2 2 0 0 1 20.2 11.4 V15.8 A2 2 0 0 1 18.2 17.8 H17.8 A2 2 0 0 1 15.8 15.8 V11.4 A2 2 0 0 1 17.8 9.4 Z"/>
    <path class="gap" d="M17.8 19.8 H18.2 A2 2 0 0 1 20.2 21.8 V26.2 A2 2 0 0 1 18.2 28.2 H17.8 A2 2 0 0 1 15.8 26.2 V21.8 A2 2 0 0 1 17.8 19.8 Z"/>
    <path d="M17.8 19.8 H18.2 A2 2 0 0 1 20.2 21.8 V26.2 A2 2 0 0 1 18.2 28.2 H17.8 A2 2 0 0 1 15.8 26.2 V21.8 A2 2 0 0 1 17.8 19.8 Z"/>
    <path class="gap" d="M17.8 30.2 H18.2 A2 2 0 0 1 20.2 32.2 V36.6 A2 2 0 0 1 18.2 38.6 H17.8 A2 2 0 0 1 15.8 36.6 V32.2 A2 2 0 0 1 17.8 30.2 Z"/>
    <path d="M17.8 30.2 H18.2 A2 2 0 0 1 20.2 32.2 V36.6 A2 2 0 0 1 18.2 38.6 H17.8 A2 2 0 0 1 15.8 36.6 V32.2 A2 2 0 0 1 17.8 30.2 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M17.8 9.4 H18.2 A2 2 0 0 1 20.2 11.4 V15.8 A2 2 0 0 1 18.2 17.8 H17.8 A2 2 0 0 1 15.8 15.8 V11.4 A2 2 0 0 1 17.8 9.4 Z"/>
    <path class="s ac" d="M17.8 19.8 H18.2 A2 2 0 0 1 20.2 21.8 V26.2 A2 2 0 0 1 18.2 28.2 H17.8 A2 2 0 0 1 15.8 26.2 V21.8 A2 2 0 0 1 17.8 19.8 Z"/>
    <path class="s ac" d="M17.8 30.2 H18.2 A2 2 0 0 1 20.2 32.2 V36.6 A2 2 0 0 1 18.2 38.6 H17.8 A2 2 0 0 1 15.8 36.6 V32.2 A2 2 0 0 1 17.8 30.2 Z"/>
    </g>`,
  pen: { 0: [39.2, 7.4] },
  parts: { frame: null, main: null },
  motion: [
    { verb: "press", part: "main", depth: 1.4, sfx: "dashes" },
  ],
};
