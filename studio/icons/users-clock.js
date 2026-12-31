// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "users-clock", label: "Users clock", group: "User roles", story: "The team nods, hands tick", color: "#12B5CB", accent: "#B98CFF", accent2: "#FF8F6B",
  body: "creature", size: 0.9,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="back">
    <path class="sh" d="M22.24 40 A1.85 1.85 0 0 1 20.39 38.15 V36.6 A8.58 8.58 0 0 1 28.97 28.01 H36.23 A8.58 8.58 0 0 1 44.81 36.6 V38.15 A1.85 1.85 0 0 1 42.96 40 Z" fill="#c16f5c" transform="translate(0 1.6)"/>
    <path d="M22.24 40 A1.85 1.85 0 0 1 20.39 38.15 V36.6 A8.58 8.58 0 0 1 28.97 28.01 H36.23 A8.58 8.58 0 0 1 44.81 36.6 V38.15 A1.85 1.85 0 0 1 42.96 40 Z" fill="#FF8F6B"/>
    </g>
    <g data-part="face2">
    <path class="sh" d="M26.24 18.54 A6.36 6.36 0 1 0 38.96 18.54 A6.36 6.36 0 1 0 26.24 18.54 Z" fill="#c16f5c" transform="translate(0 1.6)"/>
    <path d="M26.24 18.54 A6.36 6.36 0 1 0 38.96 18.54 A6.36 6.36 0 1 0 26.24 18.54 Z" fill="#FF8F6B"/>
    </g>
    <g data-part="front">
    <path class="sh" d="M6.08 43 A2.2 2.2 0 0 1 3.88 40.8 V38.95 A10.21 10.21 0 0 1 14.09 28.74 H22.71 A10.21 10.21 0 0 1 32.92 38.95 V40.8 A2.2 2.2 0 0 1 30.72 43 Z" fill="#118ba3" transform="translate(0 1.6)"/>
    <path d="M6.08 43 A2.2 2.2 0 0 1 3.88 40.8 V38.95 A10.21 10.21 0 0 1 14.09 28.74 H22.71 A10.21 10.21 0 0 1 32.92 38.95 V40.8 A2.2 2.2 0 0 1 30.72 43 Z" fill="#12B5CB"/>
    </g>
    <g data-part="face1">
    <path class="sh" d="M10.83 17.48 A7.57 7.57 0 1 0 25.97 17.48 A7.57 7.57 0 1 0 10.83 17.48 Z" fill="#118ba3" transform="translate(0 1.6)"/>
    <path d="M10.83 17.48 A7.57 7.57 0 1 0 25.97 17.48 A7.57 7.57 0 1 0 10.83 17.48 Z" fill="#12B5CB"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#B98CFF"/>
    <g data-part="hands">
    <path d="M36.7 34.6 A1.1 1.1 0 0 1 34.5 34.6 L34.5 29.92 A1.1 1.1 0 0 1 36.7 29.92 Z" fill="#fff"/>
    <path d="M35.09 35.57 A1.1 1.1 0 0 1 36.11 33.63 L39.53 35.43 A1.1 1.1 0 0 1 38.51 37.37 Z" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="back">
    <path class="gap" d="M22.24 40 A1.85 1.85 0 0 1 20.39 38.15 V36.6 A8.58 8.58 0 0 1 28.97 28.01 H36.23 A8.58 8.58 0 0 1 44.81 36.6 V38.15 A1.85 1.85 0 0 1 42.96 40 Z"/>
    <path d="M22.24 40 A1.85 1.85 0 0 1 20.39 38.15 V36.6 A8.58 8.58 0 0 1 28.97 28.01 H36.23 A8.58 8.58 0 0 1 44.81 36.6 V38.15 A1.85 1.85 0 0 1 42.96 40 Z"/>
    </g>
    <g data-part="face2">
    <path class="gap" d="M26.24 18.54 A6.36 6.36 0 1 0 38.96 18.54 A6.36 6.36 0 1 0 26.24 18.54 Z"/>
    <path d="M26.24 18.54 A6.36 6.36 0 1 0 38.96 18.54 A6.36 6.36 0 1 0 26.24 18.54 Z"/>
    </g>
    <g data-part="front">
    <path class="gap" d="M6.08 43 A2.2 2.2 0 0 1 3.88 40.8 V38.95 A10.21 10.21 0 0 1 14.09 28.74 H22.71 A10.21 10.21 0 0 1 32.92 38.95 V40.8 A2.2 2.2 0 0 1 30.72 43 Z"/>
    <path d="M6.08 43 A2.2 2.2 0 0 1 3.88 40.8 V38.95 A10.21 10.21 0 0 1 14.09 28.74 H22.71 A10.21 10.21 0 0 1 32.92 38.95 V40.8 A2.2 2.2 0 0 1 30.72 43 Z"/>
    </g>
    <g data-part="face1">
    <path class="gap" d="M10.83 17.48 A7.57 7.57 0 1 0 25.97 17.48 A7.57 7.57 0 1 0 10.83 17.48 Z"/>
    <path d="M10.83 17.48 A7.57 7.57 0 1 0 25.97 17.48 A7.57 7.57 0 1 0 10.83 17.48 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <g data-part="hands">
    <path class="ko" d="M36.9 34.6 A1.3 1.3 0 0 1 34.3 34.6 L34.3 29.92 A1.3 1.3 0 0 1 36.9 29.92 Z"/>
    <path class="ko" d="M34.99 35.75 A1.3 1.3 0 0 1 36.21 33.45 L39.63 35.25 A1.3 1.3 0 0 1 38.41 37.55 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="back">
    <path class="s a2" d="M22.24 40 A1.85 1.85 0 0 1 20.39 38.15 V36.6 A8.58 8.58 0 0 1 28.97 28.01 H36.23 A8.58 8.58 0 0 1 44.81 36.6 V38.15 A1.85 1.85 0 0 1 42.96 40 Z"/>
    </g>
    <g data-part="face2">
    <path class="s a2" d="M26.24 18.54 A6.36 6.36 0 1 0 38.96 18.54 A6.36 6.36 0 1 0 26.24 18.54 Z"/>
    </g>
    <g data-part="front">
    <path class="s" d="M6.08 43 A2.2 2.2 0 0 1 3.88 40.8 V38.95 A10.21 10.21 0 0 1 14.09 28.74 H22.71 A10.21 10.21 0 0 1 32.92 38.95 V40.8 A2.2 2.2 0 0 1 30.72 43 Z"/>
    </g>
    <g data-part="face1">
    <path class="s" d="M10.83 17.48 A7.57 7.57 0 1 0 25.97 17.48 A7.57 7.57 0 1 0 10.83 17.48 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 2: [19.4, 6.2], 3: [32.6, 6.2] },
  parts: { base: null, back: "base", face2: "base", front: "base", face1: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "greet", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
