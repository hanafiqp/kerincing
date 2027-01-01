// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "test-tube-search", label: "Test tube search", group: "Tool actions", story: "Mix fizzes, lens looks round", color: "#D946EF", accent: "#46C8FF",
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
    <path class="sh" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#46C8FF"/>
    <path class="sh" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#46C8FF"/>
    <path d="M30.17 33 A3.83 3.83 0 1 0 37.83 33 A3.83 3.83 0 1 0 30.17 33 Z" fill="#fff"/>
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
    <path class="gap" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path class="gap" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path class="ko" d="M30.37 33 A3.63 3.63 0 1 0 37.63 33 A3.63 3.63 0 1 0 30.37 33 Z"/>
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
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 0: [98, 7.4], 2: "M36.2 4 L11.8 4", 5: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, tube: "base", bubbles: "tube", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 8, cycles: 1, tone: "none", sfx: "bubble", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
