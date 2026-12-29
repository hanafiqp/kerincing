// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "biohazard", label: "Biohazard", group: "Science", story: "Rattles a warning", color: "#FF8A2B",
  body: "metal", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="plate">
    <path class="sh" d="M21.05 8.62 Q24 3.4 26.95 8.62 L42.05 35.38 Q45 40.6 39 40.6 L9 40.6 Q3 40.6 5.95 35.38 Z" fill="#c16b2c" transform="translate(0 1.6)"/>
    <path d="M21.05 8.62 Q24 3.4 26.95 8.62 L42.05 35.38 Q45 40.6 39 40.6 L9 40.6 Q3 40.6 5.95 35.38 Z" fill="#FF8A2B"/>
    <path d="M18.6 21.4 A5.4 5.4 0 1 0 29.4 21.4 A5.4 5.4 0 1 0 18.6 21.4 Z M24 18.6 A2.8 2.8 0 1 1 24 24.2 A2.8 2.8 0 1 1 24 18.6 Z" fill="#4A2505"/>
    <path d="M13 31 A5.4 5.4 0 1 0 23.8 31 A5.4 5.4 0 1 0 13 31 Z M18.4 28.2 A2.8 2.8 0 1 1 18.4 33.8 A2.8 2.8 0 1 1 18.4 28.2 Z" fill="#4A2505"/>
    <path d="M24.2 31 A5.4 5.4 0 1 0 35 31 A5.4 5.4 0 1 0 24.2 31 Z M29.6 28.2 A2.8 2.8 0 1 1 29.6 33.8 A2.8 2.8 0 1 1 29.6 28.2 Z" fill="#4A2505"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="plate">
    <path class="gap" d="M21.05 8.62 Q24 3.4 26.95 8.62 L42.05 35.38 Q45 40.6 39 40.6 L9 40.6 Q3 40.6 5.95 35.38 Z"/>
    <path d="M21.05 8.62 Q24 3.4 26.95 8.62 L42.05 35.38 Q45 40.6 39 40.6 L9 40.6 Q3 40.6 5.95 35.38 Z"/>
    <path class="ko" d="M18.6 21.4 A5.4 5.4 0 1 0 29.4 21.4 A5.4 5.4 0 1 0 18.6 21.4 Z M24 18.6 A2.8 2.8 0 1 1 24 24.2 A2.8 2.8 0 1 1 24 18.6 Z"/>
    <path class="ko" d="M13 31 A5.4 5.4 0 1 0 23.8 31 A5.4 5.4 0 1 0 13 31 Z M18.4 28.2 A2.8 2.8 0 1 1 18.4 33.8 A2.8 2.8 0 1 1 18.4 28.2 Z"/>
    <path class="ko" d="M24.2 31 A5.4 5.4 0 1 0 35 31 A5.4 5.4 0 1 0 24.2 31 Z M29.6 28.2 A2.8 2.8 0 1 1 29.6 33.8 A2.8 2.8 0 1 1 29.6 28.2 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="plate">
    <path class="s" d="M21.05 8.62 Q24 3.4 26.95 8.62 L42.05 35.38 Q45 40.6 39 40.6 L9 40.6 Q3 40.6 5.95 35.38 Z"/>
    <path class="s lt" d="M18.6 21.4 A5.4 5.4 0 1 0 29.4 21.4 A5.4 5.4 0 1 0 18.6 21.4 Z M24 18.6 A2.8 2.8 0 1 1 24 24.2 A2.8 2.8 0 1 1 24 18.6 Z"/>
    <path class="s lt" d="M13 31 A5.4 5.4 0 1 0 23.8 31 A5.4 5.4 0 1 0 13 31 Z M18.4 28.2 A2.8 2.8 0 1 1 18.4 33.8 A2.8 2.8 0 1 1 18.4 28.2 Z"/>
    <path class="s lt" d="M24.2 31 A5.4 5.4 0 1 0 35 31 A5.4 5.4 0 1 0 24.2 31 Z M29.6 28.2 A2.8 2.8 0 1 1 29.6 33.8 A2.8 2.8 0 1 1 29.6 28.2 Z"/>
    </g>
    </g>`,
  parts: { all: null, plate: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 40], style: "rattle", amp: 5, cycles: 3, tone: "none", sfx: "siren" },
  ],
};
