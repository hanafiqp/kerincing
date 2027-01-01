// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "kill-switch", label: "Kill switch", group: "Running & uptime", story: "Only if you mean it", color: "#FF5263", accent: "#FFBE2E",
  body: "ui", size: 0.5,
  glass: { front: ["base", "button"], back: ["neck"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M8.4 29 H39.6 A4.4 4.4 0 0 1 44 33.4 V39.6 A4.4 4.4 0 0 1 39.6 44 H8.4 A4.4 4.4 0 0 1 4 39.6 V33.4 A4.4 4.4 0 0 1 8.4 29 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M8.4 29 H39.6 A4.4 4.4 0 0 1 44 33.4 V39.6 A4.4 4.4 0 0 1 39.6 44 H8.4 A4.4 4.4 0 0 1 4 39.6 V33.4 A4.4 4.4 0 0 1 8.4 29 Z" fill="#FFBE2E"/>
    <path d="M11 36.6 L37 36.6" fill="none" stroke="#26315C" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="neck">
    <path class="sh" d="M19 21 H29 A2 2 0 0 1 31 23 V29 A2 2 0 0 1 29 31 H19 A2 2 0 0 1 17 29 V23 A2 2 0 0 1 19 21 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M19 21 H29 A2 2 0 0 1 31 23 V29 A2 2 0 0 1 29 31 H19 A2 2 0 0 1 17 29 V23 A2 2 0 0 1 19 21 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="button">
    <path class="sh" d="M7.6 20 C7.6 10.6 14 5 24 5 C34 5 40.4 10.6 40.4 20 A3 3 0 0 1 37.4 23 H10.6 A3 3 0 0 1 7.6 20 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M7.6 20 C7.6 10.6 14 5 24 5 C34 5 40.4 10.6 40.4 20 A3 3 0 0 1 37.4 23 H10.6 A3 3 0 0 1 7.6 20 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path class="gap" d="M8.4 29 H39.6 A4.4 4.4 0 0 1 44 33.4 V39.6 A4.4 4.4 0 0 1 39.6 44 H8.4 A4.4 4.4 0 0 1 4 39.6 V33.4 A4.4 4.4 0 0 1 8.4 29 Z"/>
    <path d="M8.4 29 H39.6 A4.4 4.4 0 0 1 44 33.4 V39.6 A4.4 4.4 0 0 1 39.6 44 H8.4 A4.4 4.4 0 0 1 4 39.6 V33.4 A4.4 4.4 0 0 1 8.4 29 Z"/>
    <path class="ko" d="M11 36.73 Q11 38.33 12.6 38.33 L35.4 38.33 Q37 38.33 37 36.73 L37 36.47 Q37 34.87 35.4 34.87 L12.6 34.87 Q11 34.87 11 36.47 Z"/>
    </g>
    <g data-part="neck">
    <path class="gap" d="M19 21 H29 A2 2 0 0 1 31 23 V29 A2 2 0 0 1 29 31 H19 A2 2 0 0 1 17 29 V23 A2 2 0 0 1 19 21 Z"/>
    <path d="M19 21 H29 A2 2 0 0 1 31 23 V29 A2 2 0 0 1 29 31 H19 A2 2 0 0 1 17 29 V23 A2 2 0 0 1 19 21 Z"/>
    </g>
    <g data-part="button">
    <path class="gap" d="M7.6 20 C7.6 10.6 14 5 24 5 C34 5 40.4 10.6 40.4 20 A3 3 0 0 1 37.4 23 H10.6 A3 3 0 0 1 7.6 20 Z"/>
    <path d="M7.6 20 C7.6 10.6 14 5 24 5 C34 5 40.4 10.6 40.4 20 A3 3 0 0 1 37.4 23 H10.6 A3 3 0 0 1 7.6 20 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s ac" d="M8.4 29 H39.6 A4.4 4.4 0 0 1 44 33.4 V39.6 A4.4 4.4 0 0 1 39.6 44 H8.4 A4.4 4.4 0 0 1 4 39.6 V33.4 A4.4 4.4 0 0 1 8.4 29 Z"/>
    <path d="M11 36.6 L37 36.6"/>
    </g>
    <g data-part="neck">
    <path class="s ac" d="M19 21 H29 A2 2 0 0 1 31 23 V29 A2 2 0 0 1 29 31 H19 A2 2 0 0 1 17 29 V23 A2 2 0 0 1 19 21 Z"/>
    </g>
    <g data-part="button">
    <path class="s" d="M7.6 20 C7.6 10.6 14 5 24 5 C34 5 40.4 10.6 40.4 20 A3 3 0 0 1 37.4 23 H10.6 A3 3 0 0 1 7.6 20 Z"/>
    </g>`,
  pen: { 0: [34.4, 7.1], 3: [35.6, 6.3] },
  parts: { base: null, neck: null, button: null },
  motion: [
    { verb: "slide", part: "button", by: [0, 4], hold: 140, sfx: "halt" },
  ],
};
