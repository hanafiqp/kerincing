// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "paper-boat", label: "Paper boat", group: "Play & wonders", story: "Sails across the puddle", color: "#4A90FF", accent: "#FFBE2E",
  body: "paper", size: 0.3,
  glass: { front: ["hull"], back: ["sail"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="sail">
    <path class="sh" d="M24 5 L36 26 H12 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M24 5 L36 26 H12 Z" fill="#FFBE2E"/>
    <path d="M24 12 L24 24" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="hull">
    <path class="sh" d="M3 23 L18 28 H30 L45 23 L37 38 A3 3 0 0 1 34.4 40 H13.6 A3 3 0 0 1 11 38 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M3 23 L18 28 H30 L45 23 L37 38 A3 3 0 0 1 34.4 40 H13.6 A3 3 0 0 1 11 38 Z" fill="#4A90FF"/>
    <path d="M18 33.6 L30 33.6" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="sail">
    <path class="gap" d="M24 5 L36 26 H12 Z"/>
    <path d="M24 5 L36 26 H12 Z"/>
    <path class="ko" d="M23.89 12 Q22.49 12 22.49 13.4 L22.49 22.6 Q22.49 24 23.89 24 L24.11 24 Q25.51 24 25.51 22.6 L25.51 13.4 Q25.51 12 24.11 12 Z"/>
    </g>
    <g data-part="hull">
    <path class="gap" d="M3 23 L18 28 H30 L45 23 L37 38 A3 3 0 0 1 34.4 40 H13.6 A3 3 0 0 1 11 38 Z"/>
    <path d="M3 23 L18 28 H30 L45 23 L37 38 A3 3 0 0 1 34.4 40 H13.6 A3 3 0 0 1 11 38 Z"/>
    <path class="ko" d="M18 33.71 Q18 35.11 19.4 35.11 L28.6 35.11 Q30 35.11 30 33.71 L30 33.49 Q30 32.09 28.6 32.09 L19.4 32.09 Q18 32.09 18 33.49 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="sail">
    <path class="s ac" d="M24 5 L36 26 H12 Z"/>
    <path d="M24 12 L24 24"/>
    </g>
    <g data-part="hull">
    <path class="s" d="M3 23 L18 28 H30 L45 23 L37 38 A3 3 0 0 1 34.4 40 H13.6 A3 3 0 0 1 11 38 Z"/>
    <path d="M18 33.6 L30 33.6"/>
    </g>
    </g>`,
  pen: { 0: "M24 12 L24 6.6 M35.47 25.15 L24 6.6 L12.53 25.15", 2: [45.8, 7.3] },
  parts: { all: null, sail: "all", hull: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 44], amp: 7, cycles: 2, tone: "none", sfx: "water" },
  ],
};
