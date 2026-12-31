// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "grid-sync", label: "Grid sync", group: "Lists & layers", story: "Tiles pop, arrows turn", color: "#4C7DFF", accent: "#16C1C8", accent2: "#FFC933",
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
    <path class="sh" d="M26.1 35 A8.9 8.9 0 1 0 43.9 35 A8.9 8.9 0 1 0 26.1 35 Z" fill="#1494a0" transform="translate(0 1.1)"/>
    <path d="M26.1 35 A8.9 8.9 0 1 0 43.9 35 A8.9 8.9 0 1 0 26.1 35 Z" fill="#16C1C8"/>
    <path d="M30.48 32.39 A5.22 5.22 0 0 1 39.97 33.39 L37.83 34.08 A2.97 2.97 0 0 0 32.42 33.51 Z" fill="#fff"/>
    <path d="M39.52 37.61 A5.22 5.22 0 0 1 30.03 36.61 L32.17 35.92 A2.97 2.97 0 0 0 37.58 36.49 Z" fill="#fff"/>
    <path d="M36.15 34.58 L41.55 32.61 L38.8 36.54 Z" fill="#fff"/>
    <path d="M33.85 35.42 L28.45 37.39 L31.2 33.46 Z" fill="#fff"/>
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
    <path class="gap" d="M26.1 35 A8.9 8.9 0 1 0 43.9 35 A8.9 8.9 0 1 0 26.1 35 Z"/>
    <path d="M26.1 35 A8.9 8.9 0 1 0 43.9 35 A8.9 8.9 0 1 0 26.1 35 Z"/>
    <path class="ko" d="M30.37 32.33 A5.35 5.35 0 0 1 40.09 33.35 L37.71 34.12 A2.85 2.85 0 0 0 32.53 33.58 Z"/>
    <path class="ko" d="M39.63 37.67 A5.35 5.35 0 0 1 29.91 36.65 L32.29 35.88 A2.85 2.85 0 0 0 37.47 36.42 Z"/>
    <path class="ko" d="M36.15 34.58 L41.55 32.61 L38.8 36.54 Z"/>
    <path class="ko" d="M33.85 35.42 L28.45 37.39 L31.2 33.46 Z"/>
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
    <circle class="s ac" cx="35" cy="35" r="8.9"/>
    <path d="M31.15 33.6 A4.1 4.1 0 0 1 39.09 35.29 M38.85 36.4 A4.1 4.1 0 0 1 30.91 34.71 M41.03 32.57 L39.09 35.29 L36.75 33.99 M28.97 37.43 L30.91 34.71 L33.25 36.01"/>
    </g>`,
  pen: { 0: [14, 6.2], 1: [14, 6.2] },
  parts: { base: null, tl: "base", tr: "base", br: "base", bl: "base", mark: null },
  motion: [
    { verb: "pop", part: "tl", scale: 1.16, tone: "pop" },
    { verb: "spin", part: "mark", pivot: [35, 35], turns: 1, duration: 760, sfx: "loop", delay: 150 },
  ],
};
