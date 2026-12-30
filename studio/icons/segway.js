// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "segway", label: "Segway", group: "Vehicles", story: "Leans and rolls", color: "#8B5CF6", accent: "#7C8DB5",
  body: "metal", size: 1,
  glass: { front: ["base"], back: ["pole", "wheel"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="pole">
    <path class="sh" d="M29.15 35.54 A2.2 2.2 0 0 1 24.85 36.46 L18.85 8.46 A2.2 2.2 0 0 1 23.15 7.54 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M29.15 35.54 A2.2 2.2 0 0 1 24.85 36.46 L18.85 8.46 A2.2 2.2 0 0 1 23.15 7.54 Z" fill="#7C8DB5"/>
    <path class="sh" d="M14 9.9 A2.5 2.5 0 0 1 14 4.9 L27 4.9 A2.5 2.5 0 0 1 27 9.9 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M14 9.9 A2.5 2.5 0 0 1 14 4.9 L27 4.9 A2.5 2.5 0 0 1 27 9.9 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="base">
    <path class="sh" d="M15 28 H33 A3 3 0 0 1 36 31 V32.4 A3 3 0 0 1 33 35.4 H15 A3 3 0 0 1 12 32.4 V31 A3 3 0 0 1 15 28 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M15 28 H33 A3 3 0 0 1 36 31 V32.4 A3 3 0 0 1 33 35.4 H15 A3 3 0 0 1 12 32.4 V31 A3 3 0 0 1 15 28 Z" fill="#8B5CF6"/>
    </g>
    <g data-part="wheel">
    <path class="sh" d="M14.4 35 A9.6 9.6 0 1 0 33.6 35 A9.6 9.6 0 1 0 14.4 35 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M14.4 35 A9.6 9.6 0 1 0 33.6 35 A9.6 9.6 0 1 0 14.4 35 Z" fill="#FF8A3D"/>
    <circle cx="24" cy="35" r="3" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="pole">
    <path class="gap" d="M29.15 35.54 A2.2 2.2 0 0 1 24.85 36.46 L18.85 8.46 A2.2 2.2 0 0 1 23.15 7.54 Z"/>
    <path d="M29.15 35.54 A2.2 2.2 0 0 1 24.85 36.46 L18.85 8.46 A2.2 2.2 0 0 1 23.15 7.54 Z"/>
    <path class="gap" d="M14 9.9 A2.5 2.5 0 0 1 14 4.9 L27 4.9 A2.5 2.5 0 0 1 27 9.9 Z"/>
    <path d="M14 9.9 A2.5 2.5 0 0 1 14 4.9 L27 4.9 A2.5 2.5 0 0 1 27 9.9 Z"/>
    </g>
    <g data-part="base">
    <path class="gap" d="M15 28 H33 A3 3 0 0 1 36 31 V32.4 A3 3 0 0 1 33 35.4 H15 A3 3 0 0 1 12 32.4 V31 A3 3 0 0 1 15 28 Z"/>
    <path d="M15 28 H33 A3 3 0 0 1 36 31 V32.4 A3 3 0 0 1 33 35.4 H15 A3 3 0 0 1 12 32.4 V31 A3 3 0 0 1 15 28 Z"/>
    </g>
    <g data-part="wheel">
    <path class="gap" d="M14.4 35 A9.6 9.6 0 1 0 33.6 35 A9.6 9.6 0 1 0 14.4 35 Z"/>
    <path d="M14.4 35 A9.6 9.6 0 1 0 33.6 35 A9.6 9.6 0 1 0 14.4 35 Z"/>
    <circle class="ko" cx="24" cy="35" r="3"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="pole">
    <path class="s ac" d="M29.15 35.54 A2.2 2.2 0 0 1 24.85 36.46 L18.85 8.46 A2.2 2.2 0 0 1 23.15 7.54 Z"/>
    <path class="s ac" d="M14 9.9 A2.5 2.5 0 0 1 14 4.9 L27 4.9 A2.5 2.5 0 0 1 27 9.9 Z"/>
    </g>
    <g data-part="base">
    <path class="s" d="M15 28 H33 A3 3 0 0 1 36 31 V32.4 A3 3 0 0 1 33 35.4 H15 A3 3 0 0 1 12 32.4 V31 A3 3 0 0 1 15 28 Z"/>
    </g>
    <g data-part="wheel">
    <path class="s ac" d="M14.4 35 A9.6 9.6 0 1 0 33.6 35 A9.6 9.6 0 1 0 14.4 35 Z"/>
    <circle class="dot" cx="24" cy="35" r="2.55"/>
    </g>
    </g>`,
  pen: { 0: "M27.15 36.68 L20.85 7.32", 1: "M13 7.4 L28 7.4", 2: "M34.7 31.7 L13.3 31.7", 3: [21.2, 5.6] },
  parts: { all: null, pole: "all", base: "all", wheel: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 44], amp: 9, cycles: 2, tone: "none", sfx: "whistle" },
  ],
};
