// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "grid-edit", label: "Grid edit", group: "Lists & layers", story: "Tiles pop, pencil scribbles", color: "#4C7DFF", accent: "#FF8F4A", accent2: "#FFC933",
  body: "ui", size: 0.8,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="tl">
    <path class="sh" d="M8.5 7 H18 A3.5 3.5 0 0 1 21.5 10.5 V18 A3.5 3.5 0 0 1 18 21.5 H8.5 A3.5 3.5 0 0 1 5 18 V10.5 A3.5 3.5 0 0 1 8.5 7 Z" fill="#3a5fc2" transform="translate(0 1.4)"/>
    <path d="M8.5 7 H18 A3.5 3.5 0 0 1 21.5 10.5 V18 A3.5 3.5 0 0 1 18 21.5 H8.5 A3.5 3.5 0 0 1 5 18 V10.5 A3.5 3.5 0 0 1 8.5 7 Z" fill="#4C7DFF"/>
    </g>
    <g data-part="tr">
    <path class="sh" d="M30 7 H39.5 A3.5 3.5 0 0 1 43 10.5 V18 A3.5 3.5 0 0 1 39.5 21.5 H30 A3.5 3.5 0 0 1 26.5 18 V10.5 A3.5 3.5 0 0 1 30 7 Z" fill="#cca129" transform="translate(0 1.4)"/>
    <path d="M30 7 H39.5 A3.5 3.5 0 0 1 43 10.5 V18 A3.5 3.5 0 0 1 39.5 21.5 H30 A3.5 3.5 0 0 1 26.5 18 V10.5 A3.5 3.5 0 0 1 30 7 Z" fill="#FFC933"/>
    </g>
    <g data-part="br">
    <path class="sh" d="M30 26.5 H39.5 A3.5 3.5 0 0 1 43 30 V37.5 A3.5 3.5 0 0 1 39.5 41 H30 A3.5 3.5 0 0 1 26.5 37.5 V30 A3.5 3.5 0 0 1 30 26.5 Z" fill="#3a5fc2" transform="translate(0 1.4)"/>
    <path d="M30 26.5 H39.5 A3.5 3.5 0 0 1 43 30 V37.5 A3.5 3.5 0 0 1 39.5 41 H30 A3.5 3.5 0 0 1 26.5 37.5 V30 A3.5 3.5 0 0 1 30 26.5 Z" fill="#4C7DFF"/>
    </g>
    <g data-part="bl">
    <path class="sh" d="M8.5 26.5 H18 A3.5 3.5 0 0 1 21.5 30 V37.5 A3.5 3.5 0 0 1 18 41 H8.5 A3.5 3.5 0 0 1 5 37.5 V30 A3.5 3.5 0 0 1 8.5 26.5 Z" fill="#E3D3AA" transform="translate(0 1.4)"/>
    <path d="M8.5 26.5 H18 A3.5 3.5 0 0 1 21.5 30 V37.5 A3.5 3.5 0 0 1 18 41 H8.5 A3.5 3.5 0 0 1 5 37.5 V30 A3.5 3.5 0 0 1 8.5 26.5 Z" fill="#FFF6DF"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M27.93 42.07 L28.35 36.84 L37.83 27.36 Q39.38 25.81 40.94 27.36 L42.64 29.06 Q44.19 30.62 42.64 32.17 L33.16 41.65 Z" fill="#c16f43" transform="translate(0 1.1)"/>
    <path d="M27.93 42.07 L28.35 36.84 L37.83 27.36 Q39.38 25.81 40.94 27.36 L42.64 29.06 Q44.19 30.62 42.64 32.17 L33.16 41.65 Z" fill="#FF8F4A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="tl">
    <path d="M8.5 7 H18 A3.5 3.5 0 0 1 21.5 10.5 V18 A3.5 3.5 0 0 1 18 21.5 H8.5 A3.5 3.5 0 0 1 5 18 V10.5 A3.5 3.5 0 0 1 8.5 7 Z"/>
    </g>
    <g data-part="tr">
    <path class="t2" d="M30 7 H39.5 A3.5 3.5 0 0 1 43 10.5 V18 A3.5 3.5 0 0 1 39.5 21.5 H30 A3.5 3.5 0 0 1 26.5 18 V10.5 A3.5 3.5 0 0 1 30 7 Z"/>
    </g>
    <g data-part="br">
    <path d="M30 26.5 H39.5 A3.5 3.5 0 0 1 43 30 V37.5 A3.5 3.5 0 0 1 39.5 41 H30 A3.5 3.5 0 0 1 26.5 37.5 V30 A3.5 3.5 0 0 1 30 26.5 Z"/>
    </g>
    <g data-part="bl">
    <path class="t2" d="M8.5 26.5 H18 A3.5 3.5 0 0 1 21.5 30 V37.5 A3.5 3.5 0 0 1 18 41 H8.5 A3.5 3.5 0 0 1 5 37.5 V30 A3.5 3.5 0 0 1 8.5 26.5 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M27.93 42.07 L28.35 36.84 L37.83 27.36 Q39.38 25.81 40.94 27.36 L42.64 29.06 Q44.19 30.62 42.64 32.17 L33.16 41.65 Z"/>
    <path d="M27.93 42.07 L28.35 36.84 L37.83 27.36 Q39.38 25.81 40.94 27.36 L42.64 29.06 Q44.19 30.62 42.64 32.17 L33.16 41.65 Z"/>
    <path class="ko" d="M35.35 30.12 A.9 .9 0 0 1 36.63 28.84 L41.16 33.37 A.9 .9 0 0 1 39.88 34.65 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="tl">
    <path class="s" d="M8.5 7 H18 A3.5 3.5 0 0 1 21.5 10.5 V18 A3.5 3.5 0 0 1 18 21.5 H8.5 A3.5 3.5 0 0 1 5 18 V10.5 A3.5 3.5 0 0 1 8.5 7 Z"/>
    </g>
    <g data-part="tr">
    <path class="s a2" d="M30 7 H39.5 A3.5 3.5 0 0 1 43 10.5 V18 A3.5 3.5 0 0 1 39.5 21.5 H30 A3.5 3.5 0 0 1 26.5 18 V10.5 A3.5 3.5 0 0 1 30 7 Z"/>
    </g>
    <g data-part="br">
    <path class="s" d="M30 26.5 H39.5 A3.5 3.5 0 0 1 43 30 V37.5 A3.5 3.5 0 0 1 39.5 41 H30 A3.5 3.5 0 0 1 26.5 37.5 V30 A3.5 3.5 0 0 1 30 26.5 Z"/>
    </g>
    <g data-part="bl">
    <path class="s lt" d="M8.5 26.5 H18 A3.5 3.5 0 0 1 21.5 30 V37.5 A3.5 3.5 0 0 1 18 41 H8.5 A3.5 3.5 0 0 1 5 37.5 V30 A3.5 3.5 0 0 1 8.5 26.5 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M27.93 42.07 L28.35 36.84 L37.83 27.36 Q39.38 25.81 40.94 27.36 L42.64 29.06 Q44.19 30.62 42.64 32.17 L33.16 41.65 Z"/>
    <path class="dt" d="M28.35 36.84 L33.16 41.65"/>
    </g>`,
  pen: { 0: [14, 6.2], 1: [14, 6.2] },
  parts: { base: null, tl: "base", tr: "base", br: "base", bl: "base", mark: null },
  motion: [
    { verb: "pop", part: "tl", scale: 1.16, tone: "pop" },
    { verb: "ring", part: "mark", pivot: [41, 29], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150 },
  ],
};
