// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bag-heart", label: "Bag heart", group: "Basic shopping", story: "Bag swings, heart beats", color: "#FF8A3D", accent: "#FF5C93", accent2: "#7C5CFA",
  body: "paper", size: 1.3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="bag">
    <path d="M16.5 19 V14 A7.5 7.5 0 0 1 31.5 14 V19" fill="none" stroke="#D9661C" stroke-width="2.4" stroke-linecap="round"/>
    <g data-part="item">
    <path d="M19.5 13 H28.5 A1.5 1.5 0 0 1 30 14.5 V24 H18 V14.5 A1.5 1.5 0 0 1 19.5 13 Z" fill="#7C5CFA"/>
    <rect class="dt" x="22.6" y="13" width="2.8" height="11" fill="#FFE3CC" opacity=".8"/>
    </g>
    <path class="sh" d="M11.5 18 H36.5 A2 2 0 0 1 38.5 19.9 L40 41 A3 3 0 0 1 37 44 H11 A3 3 0 0 1 8 41 L9.5 19.9 A2 2 0 0 1 11.5 18 Z" fill="#D9661C" transform="translate(0 1.6)"/>
    <path d="M11.5 18 H36.5 A2 2 0 0 1 38.5 19.9 L40 41 A3 3 0 0 1 37 44 H11 A3 3 0 0 1 8 41 L9.5 19.9 A2 2 0 0 1 11.5 18 Z" fill="#FF8A3D"/>
    <rect class="dt" x="9.4" y="18" width="29.2" height="2.6" fill="#D9661C" opacity=".5"/>
    <circle cx="24" cy="31.5" r="4.5" fill="#FFE3CC"/>
    <rect class="hl" x="12" y="24" width="9" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z" fill="#c14979" transform="translate(0 1.1)"/>
    <path d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z" fill="#FF5C93"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="bag">
    <path d="M15.3 19 V14 A8.7 8.7 0 0 1 32.7 14 V19 H30.3 V14 A6.3 6.3 0 0 0 17.7 14 V19 Z"/>
    <g data-part="item">
    <path class="gap" d="M19.5 13 H28.5 A1.5 1.5 0 0 1 30 14.5 V24 H18 V14.5 A1.5 1.5 0 0 1 19.5 13 Z"/>
    <path d="M19.5 13 H28.5 A1.5 1.5 0 0 1 30 14.5 V24 H18 V14.5 A1.5 1.5 0 0 1 19.5 13 Z"/>
    </g>
    <path class="gap" d="M11.5 18 H36.5 A2 2 0 0 1 38.5 19.9 L40 41 A3 3 0 0 1 37 44 H11 A3 3 0 0 1 8 41 L9.5 19.9 A2 2 0 0 1 11.5 18 Z"/>
    <path d="M11.5 18 H36.5 A2 2 0 0 1 38.5 19.9 L40 41 A3 3 0 0 1 37 44 H11 A3 3 0 0 1 8 41 L9.5 19.9 A2 2 0 0 1 11.5 18 Z"/>
    <circle class="ko" cx="24" cy="31.5" r="4.5"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z"/>
    <path d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="bag">
    <path d="M16.5 19 V14 A7.5 7.5 0 0 1 31.5 14 V19"/>
    <g data-part="item">
    <path class="s a2" d="M19.5 13 H28.5 A1.5 1.5 0 0 1 30 14.5 V24 H18 V14.5 A1.5 1.5 0 0 1 19.5 13 Z"/>
    </g>
    <path class="s" d="M11.5 18 H36.5 A2 2 0 0 1 38.5 19.9 L40 41 A3 3 0 0 1 37 44 H11 A3 3 0 0 1 8 41 L9.5 19.9 A2 2 0 0 1 11.5 18 Z"/>
    <circle class="s lt" cx="24" cy="31.5" r="4.5"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z"/>
    </g>`,
  pen: { 2: [96.8, 7.4] },
  parts: { base: null, bag: "base", item: "bag", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 7], amp: 6, cycles: 1, tone: "none", sfx: "touch", part: "base" },
    { verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150 },
  ],
};
