// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "test-tube-star", label: "Test tube star", group: "Tool actions", story: "Mix fizzes, star twirls", color: "#D946EF", accent: "#FFC83D",
  body: "glass", size: 0.1,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g transform="rotate(30 24 24)">
    <g data-part="tube">
    <path d="M15 5 H33 V37 A9 9 0 0 1 15 37 Z" fill="#F6E3FA"/>
    <path class="sh" d="M15 25.2 L33 14.8 V37 A9 9 0 0 1 15 37 Z" fill="#A92BBD" transform="translate(0 1)"/>
    <path d="M15 25.2 L33 14.8 V37 A9 9 0 0 1 15 37 Z" fill="#D946EF"/>
    <path class="sh" d="M13.7 0.5 H34.3 A3.2 3.2 0 0 1 37.5 3.7 V4.3 A3.2 3.2 0 0 1 34.3 7.5 H13.7 A3.2 3.2 0 0 1 10.5 4.3 V3.7 A3.2 3.2 0 0 1 13.7 0.5 Z" fill="#A92BBD" transform="translate(0 1)"/>
    <path d="M13.7 0.5 H34.3 A3.2 3.2 0 0 1 37.5 3.7 V4.3 A3.2 3.2 0 0 1 34.3 7.5 H13.7 A3.2 3.2 0 0 1 10.5 4.3 V3.7 A3.2 3.2 0 0 1 13.7 0.5 Z" fill="#D946EF"/>
    <g data-part="bubbles">
    <circle cx="26.5" cy="27" r="2.6" fill="#fff" opacity=".85"/>
    <circle cx="21.5" cy="35" r="2" fill="#fff" opacity=".85"/>
    </g>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z" fill="#FFC83D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g transform="rotate(30 24 24)">
    <g data-part="tube">
    <path d="M15 5 H33 V37 A9 9 0 0 1 15 37 Z"/>
    <path class="ko" d="M18.5 9 H29.5 V15.6 L18.5 21.9 Z"/>
    <path class="gap" d="M13.7 0.5 H34.3 A3.2 3.2 0 0 1 37.5 3.7 V4.3 A3.2 3.2 0 0 1 34.3 7.5 H13.7 A3.2 3.2 0 0 1 10.5 4.3 V3.7 A3.2 3.2 0 0 1 13.7 0.5 Z"/>
    <path d="M13.7 0.5 H34.3 A3.2 3.2 0 0 1 37.5 3.7 V4.3 A3.2 3.2 0 0 1 34.3 7.5 H13.7 A3.2 3.2 0 0 1 10.5 4.3 V3.7 A3.2 3.2 0 0 1 13.7 0.5 Z"/>
    <g data-part="bubbles">
    <circle class="ko" cx="26.5" cy="27" r="2.6"/>
    <circle class="ko" cx="21.5" cy="35" r="2"/>
    </g>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z"/>
    <path d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g transform="rotate(30 24 24)">
    <g data-part="tube">
    <path class="s lt" d="M15 5 H33 V37 A9 9 0 0 1 15 37 Z"/>
    <path class="s" d="M15 25.2 L33 14.8 V37 A9 9 0 0 1 15 37 Z"/>
    <path class="s" d="M13.7 0.5 H34.3 A3.2 3.2 0 0 1 37.5 3.7 V4.3 A3.2 3.2 0 0 1 34.3 7.5 H13.7 A3.2 3.2 0 0 1 10.5 4.3 V3.7 A3.2 3.2 0 0 1 13.7 0.5 Z"/>
    <g data-part="bubbles">
    <circle class="s lt" cx="26.5" cy="27" r="2.6"/>
    <circle class="dot" cx="21" cy="35.5" r="1.6"/>
    </g>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z"/>
    </g>`,
  pen: { 0: [98, 7.4], 2: "M36.2 4 L11.8 4" },
  parts: { base: null, tube: "base", bubbles: "tube", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 8, cycles: 1, tone: "none", sfx: "bubble", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 35.2], turns: 1, duration: 700, sfx: "sparkle", delay: 150 },
  ],
};
