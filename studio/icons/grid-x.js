// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "grid-x", label: "Grid x", group: "Basic tools", story: "Tiles pop, x shakes no", color: "#4C7DFF", accent: "#FF5263", accent2: "#FFC933",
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
    <path class="sh" d="M26.3 35 A8.7 8.7 0 1 0 43.7 35 A8.7 8.7 0 1 0 26.3 35 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M26.3 35 A8.7 8.7 0 1 0 43.7 35 A8.7 8.7 0 1 0 26.3 35 Z" fill="#FF5263"/>
    <path d="M31.07 33.13 A1.45 1.45 0 0 1 33.13 31.07 L38.93 36.87 A1.45 1.45 0 0 1 36.87 38.93 Z" fill="#fff"/>
    <path d="M36.87 31.07 A1.45 1.45 0 0 1 38.93 33.13 L33.13 38.93 A1.45 1.45 0 0 1 31.07 36.87 Z" fill="#fff"/>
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
    <path class="gap" d="M26.3 35 A8.7 8.7 0 1 0 43.7 35 A8.7 8.7 0 1 0 26.3 35 Z"/>
    <path d="M26.3 35 A8.7 8.7 0 1 0 43.7 35 A8.7 8.7 0 1 0 26.3 35 Z"/>
    <path class="ko" d="M31.07 33.13 A1.45 1.45 0 0 1 33.13 31.07 L38.93 36.87 A1.45 1.45 0 0 1 36.87 38.93 Z"/>
    <path class="ko" d="M36.87 31.07 A1.45 1.45 0 0 1 38.93 33.13 L33.13 38.93 A1.45 1.45 0 0 1 31.07 36.87 Z"/>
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
    <circle class="s ac" cx="35" cy="35" r="8.7"/>
    <path d="M32.1 32.1 L37.9 37.9 M37.9 32.1 L32.1 37.9"/>
    </g>`,
  pen: { 0: [14.6, 5.6], 1: [14.6, 5.6] },
  parts: { base: null, tl: "base", tr: "base", br: "base", bl: "base", mark: null },
  motion: [
    { verb: "pop", part: "tl", scale: 1.16, tone: "pop", sfx: "touch" },
    { verb: "ring", part: "mark", pivot: [35, 35], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
