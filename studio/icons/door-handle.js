// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "door-handle", label: "Door handle", group: "Home & furniture", story: "Clicks down", color: "#FFBE2E", accent: "#7C8DB5",
  body: "metal", size: 0.6,
  glass: { front: ["lever"], back: ["plate"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="plate">
    <path class="sh" d="M11 4 H17 A5 5 0 0 1 22 9 V39 A5 5 0 0 1 17 44 H11 A5 5 0 0 1 6 39 V9 A5 5 0 0 1 11 4 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M11 4 H17 A5 5 0 0 1 22 9 V39 A5 5 0 0 1 17 44 H11 A5 5 0 0 1 6 39 V9 A5 5 0 0 1 11 4 Z" fill="#7C8DB5"/>
    <circle cx="14" cy="34" r="2.6" fill="#fff"/>
    </g>
    <g data-part="lever">
    <path class="sh" d="M9 13 H38 A5 5 0 0 1 43 18 V20 A2 2 0 0 1 41 22 H14 A5 5 0 0 1 9 17 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M9 13 H38 A5 5 0 0 1 43 18 V20 A2 2 0 0 1 41 22 H14 A5 5 0 0 1 9 17 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="plate">
    <path class="gap" d="M11 4 H17 A5 5 0 0 1 22 9 V39 A5 5 0 0 1 17 44 H11 A5 5 0 0 1 6 39 V9 A5 5 0 0 1 11 4 Z"/>
    <path d="M11 4 H17 A5 5 0 0 1 22 9 V39 A5 5 0 0 1 17 44 H11 A5 5 0 0 1 6 39 V9 A5 5 0 0 1 11 4 Z"/>
    <circle class="ko" cx="14" cy="34" r="2.6"/>
    </g>
    <g data-part="lever">
    <path class="gap" d="M9 13 H38 A5 5 0 0 1 43 18 V20 A2 2 0 0 1 41 22 H14 A5 5 0 0 1 9 17 Z"/>
    <path d="M9 13 H38 A5 5 0 0 1 43 18 V20 A2 2 0 0 1 41 22 H14 A5 5 0 0 1 9 17 Z"/>
    </g>`,
  line: `
    <g data-part="plate">
    <path class="s ac" d="M11 4 H17 A5 5 0 0 1 22 9 V39 A5 5 0 0 1 17 44 H11 A5 5 0 0 1 6 39 V9 A5 5 0 0 1 11 4 Z"/>
    <circle class="dot" cx="14" cy="34" r="2.21"/>
    </g>
    <g data-part="lever">
    <path class="s" d="M9 13 H38 A5 5 0 0 1 43 18 V20 A2 2 0 0 1 41 22 H14 A5 5 0 0 1 9 17 Z"/>
    </g>`,
  pen: { 0: [34.4, 7.2], 2: [21.2, 6.2] },
  parts: { plate: null, lever: null },
  motion: [
    { verb: "ring", part: "lever", pivot: [14, 18], amp: 14, cycles: 1, tone: "none", sfx: "click" },
  ],
};
