// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "jelly", label: "Jelly", group: "Food", story: "Jiggles", color: "#8B5CF6", accent: "#FFBE2E",
  body: "food", size: 0.3,
  glass: { front: ["jelly"], back: ["plate"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="plate">
    <path class="sh" d="M5 44.5 A2.5 2.5 0 0 1 5 39.5 L43 39.5 A2.5 2.5 0 0 1 43 44.5 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M5 44.5 A2.5 2.5 0 0 1 5 39.5 L43 39.5 A2.5 2.5 0 0 1 43 44.5 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="jelly">
    <path class="sh" d="M14 10 A5 5 0 0 1 19 5 H29 A5 5 0 0 1 34 10 L40 35 A2.6 2.6 0 0 1 37.4 38 H10.6 A2.6 2.6 0 0 1 8 35 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M14 10 A5 5 0 0 1 19 5 H29 A5 5 0 0 1 34 10 L40 35 A2.6 2.6 0 0 1 37.4 38 H10.6 A2.6 2.6 0 0 1 8 35 Z" fill="#8B5CF6"/>
    <path d="M19.4 13 L16.4 30 M28.6 13 L31.6 30" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="plate">
    <path class="gap" d="M5 44.5 A2.5 2.5 0 0 1 5 39.5 L43 39.5 A2.5 2.5 0 0 1 43 44.5 Z"/>
    <path d="M5 44.5 A2.5 2.5 0 0 1 5 39.5 L43 39.5 A2.5 2.5 0 0 1 43 44.5 Z"/>
    </g>
    <g data-part="jelly">
    <path class="gap" d="M14 10 A5 5 0 0 1 19 5 H29 A5 5 0 0 1 34 10 L40 35 A2.6 2.6 0 0 1 37.4 38 H10.6 A2.6 2.6 0 0 1 8 35 Z"/>
    <path d="M14 10 A5 5 0 0 1 19 5 H29 A5 5 0 0 1 34 10 L40 35 A2.6 2.6 0 0 1 37.4 38 H10.6 A2.6 2.6 0 0 1 8 35 Z"/>
    <path class="ko" d="M19.28 12.98 Q17.8 12.72 17.54 14.2 L15.07 28.24 Q14.8 29.72 16.28 29.98 L16.52 30.02 Q18 30.28 18.26 28.8 L20.73 14.76 Q21 13.28 19.52 13.02 Z"/>
    <path class="ko" d="M28.48 13.02 Q27 13.28 27.27 14.76 L29.74 28.8 Q30 30.28 31.48 30.02 L31.72 29.98 Q33.2 29.72 32.93 28.24 L30.46 14.2 Q30.2 12.72 28.72 12.98 Z"/>
    </g>`,
  line: `
    <g data-part="plate">
    <path class="s ac" d="M5 44.5 A2.5 2.5 0 0 1 5 39.5 L43 39.5 A2.5 2.5 0 0 1 43 44.5 Z"/>
    </g>
    <g data-part="jelly">
    <path class="s" d="M14 10 A5 5 0 0 1 19 5 H29 A5 5 0 0 1 34 10 L40 35 A2.6 2.6 0 0 1 37.4 38 H10.6 A2.6 2.6 0 0 1 8 35 Z"/>
    <path d="M19.4 13 L16.4 30 M28.6 13 L31.6 30"/>
    </g>`,
  pen: { 0: "M4 42 L44 42", 1: [27.8, 7.4] },
  parts: { plate: null, jelly: null },
  motion: [
    { verb: "ring", part: "jelly", pivot: [24, 40], style: "rattle", amp: 8, cycles: 4, tone: "none", sfx: "boing" },
  ],
};
