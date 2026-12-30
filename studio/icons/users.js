// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "users", label: "Users", group: "Users", story: "Two people nod, one after the other", color: "#12B5CB", accent: "#FF8F6B",
  body: "creature", size: 0.9,
  glass: { front: ["front", "face1"], back: ["back", "face2"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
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
    </svg>`,
  glyph: `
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
    </g>`,
  line: `
    <g data-part="back">
    <path class="s ac" d="M22.24 40 A1.85 1.85 0 0 1 20.39 38.15 V36.6 A8.58 8.58 0 0 1 28.97 28.01 H36.23 A8.58 8.58 0 0 1 44.81 36.6 V38.15 A1.85 1.85 0 0 1 42.96 40 Z"/>
    </g>
    <g data-part="face2">
    <path class="s ac" d="M26.24 18.54 A6.36 6.36 0 1 0 38.96 18.54 A6.36 6.36 0 1 0 26.24 18.54 Z"/>
    </g>
    <g data-part="front">
    <path class="s" d="M6.08 43 A2.2 2.2 0 0 1 3.88 40.8 V38.95 A10.21 10.21 0 0 1 14.09 28.74 H22.71 A10.21 10.21 0 0 1 32.92 38.95 V40.8 A2.2 2.2 0 0 1 30.72 43 Z"/>
    </g>
    <g data-part="face1">
    <path class="s" d="M10.83 17.48 A7.57 7.57 0 1 0 25.97 17.48 A7.57 7.57 0 1 0 10.83 17.48 Z"/>
    </g>`,
  pen: { 0: [29.6, 5.6], 2: [19.4, 5.8] },
  parts: { back: null, face2: null, front: null, face1: null },
  motion: [
    { verb: "ring", part: "face1", pivot: [18.4, 27], amp: 10, cycles: 1, tone: "none", sfx: "beep" },
    { verb: "ring", part: "face2", pivot: [32.6, 27], amp: -10, cycles: 1, tone: "none", delay: 170 },
  ],
};
