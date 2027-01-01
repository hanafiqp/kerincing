// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "test-tube-warning", label: "Test tube warning", group: "Tool actions", story: "Mix fizzes, warning wobbles", color: "#D946EF", accent: "#FFC83D",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FFC83D"/>
    <path d="M34.15 30.4 A1.45 1.45 0 0 1 37.05 30.4 L37.05 35.3 A1.45 1.45 0 0 1 34.15 35.3 Z" fill="#fff"/>
    <path d="M33.92 38.6 A1.68 1.68 0 1 0 37.28 38.6 A1.68 1.68 0 1 0 33.92 38.6 Z" fill="#fff"/>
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
    <path class="ko" d="M34.15 30.4 A1.45 1.45 0 0 1 37.05 30.4 L37.05 35.3 A1.45 1.45 0 0 1 34.15 35.3 Z"/>
    <path class="ko" d="M33.92 38.6 A1.68 1.68 0 1 0 37.28 38.6 A1.68 1.68 0 1 0 33.92 38.6 Z"/>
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
    <path d="M35.6 30.4 L35.6 35.3"/>
    <circle class="dot" cx="35.6" cy="38.6" r="1.4"/>
    </g>`,
  pen: { 0: [98, 7.4], 2: "M36.2 4 L11.8 4" },
  parts: { base: null, tube: "base", bubbles: "tube", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 8, cycles: 1, tone: "none", sfx: "bubble", part: "base" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150 },
  ],
};
