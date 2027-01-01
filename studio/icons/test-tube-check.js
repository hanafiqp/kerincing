// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "test-tube-check", label: "Test tube check", group: "Tool actions", story: "Mix fizzes, check lands", color: "#D946EF", accent: "#2FC274",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#279562" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#2FC274"/>
    <path d="M30.67 35.93 A1.45 1.45 0 0 1 32.73 33.87 L35.33 36.47 A1.45 1.45 0 0 1 33.27 38.53 Z" fill="#fff"/>
    <path d="M35.37 38.48 A1.45 1.45 0 0 1 33.23 36.52 L38.43 30.82 A1.45 1.45 0 0 1 40.57 32.78 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M30.67 35.93 A1.45 1.45 0 0 1 32.73 33.87 L35.33 36.47 A1.45 1.45 0 0 1 33.27 38.53 Z"/>
    <path class="ko" d="M35.37 38.48 A1.45 1.45 0 0 1 33.23 36.52 L38.43 30.82 A1.45 1.45 0 0 1 40.57 32.78 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M31.7 34.9 L34.3 37.5 L39.5 31.8"/>
    </g>`,
  pen: { 0: [98, 7.4], 2: "M36.2 4 L11.8 4" },
  parts: { base: null, tube: "base", bubbles: "tube", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 8, cycles: 1, tone: "none", sfx: "bubble", part: "base" },
    { verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150 },
  ],
};
