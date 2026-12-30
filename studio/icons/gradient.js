// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "gradient", label: "Gradient", group: "Drawing tools", story: "Color fades down", color: "#8B6CFF",
  body: "ui", size: 0.7,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="sheet">
    <path class="sh" d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z" fill="#8B6CFF"/>
    <path d="M11.2 25 H36.8 A1.8 1.8 0 0 1 38.6 26.8 V27.2 A1.8 1.8 0 0 1 36.8 29 H11.2 A1.8 1.8 0 0 1 9.4 27.2 V26.8 A1.8 1.8 0 0 1 11.2 25 Z" fill="#e5dfff"/>
    <path d="M11.8 31.6 H36.2 A2.4 2.4 0 0 1 38.6 34 V36.2 A2.4 2.4 0 0 1 36.2 38.6 H11.8 A2.4 2.4 0 0 1 9.4 36.2 V34 A2.4 2.4 0 0 1 11.8 31.6 Z" fill="#e5dfff"/>
    <path d="M10.4 20 L37.6 20" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="sheet">
    <path class="gap" d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z"/>
    <path d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z"/>
    <path class="ko" d="M11.2 25 H36.8 A1.8 1.8 0 0 1 38.6 26.8 V27.2 A1.8 1.8 0 0 1 36.8 29 H11.2 A1.8 1.8 0 0 1 9.4 27.2 V26.8 A1.8 1.8 0 0 1 11.2 25 Z"/>
    <path class="ko" d="M11.8 31.6 H36.2 A2.4 2.4 0 0 1 38.6 34 V36.2 A2.4 2.4 0 0 1 36.2 38.6 H11.8 A2.4 2.4 0 0 1 9.4 36.2 V34 A2.4 2.4 0 0 1 11.8 31.6 Z"/>
    <path class="ko" d="M10.4 20.08 Q10.4 21.08 11.4 21.08 L36.6 21.08 Q37.6 21.08 37.6 20.08 L37.6 19.92 Q37.6 18.92 36.6 18.92 L11.4 18.92 Q10.4 18.92 10.4 19.92 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="sheet">
    <path class="s" d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z"/>
    <path class="s lt" d="M11.2 25 H36.8 A1.8 1.8 0 0 1 38.6 26.8 V27.2 A1.8 1.8 0 0 1 36.8 29 H11.2 A1.8 1.8 0 0 1 9.4 27.2 V26.8 A1.8 1.8 0 0 1 11.2 25 Z"/>
    <path class="s lt" d="M11.8 31.6 H36.2 A2.4 2.4 0 0 1 38.6 34 V36.2 A2.4 2.4 0 0 1 36.2 38.6 H11.8 A2.4 2.4 0 0 1 9.4 36.2 V34 A2.4 2.4 0 0 1 11.8 31.6 Z"/>
    <path d="M10.4 20 L37.6 20"/>
    </g>
    </g>`,
  pen: { 0: [38.6, 7.4], 1: "M10.7 27 L37.3 27", 2: "M10.7 35.1 L37.3 35.1" },
  parts: { all: null, sheet: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, 3], hold: 200, sfx: "wind" },
  ],
};
