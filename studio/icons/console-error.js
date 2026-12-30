// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "console-error", label: "Console error", group: "Developer", story: "Something went red", color: "#FF5263",
  body: "ui", size: 0.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="window">
    <path class="sh" d="M9 5 H39 A5.4 5.4 0 0 1 44.4 10.4 V37.6 A5.4 5.4 0 0 1 39 43 H9 A5.4 5.4 0 0 1 3.6 37.6 V10.4 A5.4 5.4 0 0 1 9 5 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M9 5 H39 A5.4 5.4 0 0 1 44.4 10.4 V37.6 A5.4 5.4 0 0 1 39 43 H9 A5.4 5.4 0 0 1 3.6 37.6 V10.4 A5.4 5.4 0 0 1 9 5 Z" fill="#FF5263"/>
    <path d="M5 14.4 L43 14.4 M18 23 L30 35 M30 23 L18 35" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="10.6" cy="9.8" r="1.7" fill="#fff"/>
    <circle cx="16.6" cy="9.8" r="1.7" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="window">
    <path class="gap" d="M9 5 H39 A5.4 5.4 0 0 1 44.4 10.4 V37.6 A5.4 5.4 0 0 1 39 43 H9 A5.4 5.4 0 0 1 3.6 37.6 V10.4 A5.4 5.4 0 0 1 9 5 Z"/>
    <path d="M9 5 H39 A5.4 5.4 0 0 1 44.4 10.4 V37.6 A5.4 5.4 0 0 1 39 43 H9 A5.4 5.4 0 0 1 3.6 37.6 V10.4 A5.4 5.4 0 0 1 9 5 Z"/>
    <path class="ko" d="M5 14.52 Q5 16.02 6.5 16.02 L41.5 16.02 Q43 16.02 43 14.52 L43 14.28 Q43 12.78 41.5 12.78 L6.5 12.78 Q5 12.78 5 14.28 Z"/>
    <path class="ko" d="M17.92 23.08 Q16.85 24.15 17.92 25.21 L27.79 35.08 Q28.85 36.15 29.92 35.08 L30.08 34.92 Q31.15 33.85 30.08 32.79 L20.21 22.92 Q19.15 21.85 18.08 22.92 Z"/>
    <path class="ko" d="M29.92 22.92 Q28.85 21.85 27.79 22.92 L17.92 32.79 Q16.85 33.85 17.92 34.92 L18.08 35.08 Q19.15 36.15 20.21 35.08 L30.08 25.21 Q31.15 24.15 30.08 23.08 Z"/>
    <circle class="ko" cx="10.6" cy="9.8" r="1.7"/>
    <circle class="ko" cx="16.6" cy="9.8" r="1.7"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="window">
    <path class="s" d="M9 5 H39 A5.4 5.4 0 0 1 44.4 10.4 V37.6 A5.4 5.4 0 0 1 39 43 H9 A5.4 5.4 0 0 1 3.6 37.6 V10.4 A5.4 5.4 0 0 1 9 5 Z"/>
    <path d="M5 14.4 L43 14.4 M18 23 L30 35 M30 23 L18 35"/>
    <circle class="dot" cx="10.6" cy="9.8" r="1.44"/>
    <circle class="dot" cx="16.6" cy="9.8" r="1.44"/>
    </g>
    </g>`,
  pen: { 0: [20.6, 7.4] },
  parts: { all: null, window: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], style: "rattle", amp: 4, cycles: 3, tone: "none", sfx: "deny" },
  ],
};
