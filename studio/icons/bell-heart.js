// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bell-heart", label: "Bell heart", group: "Alerts & status", story: "Bell swings, heart beats", color: "#FFB020", accent: "#FF5C93",
  body: "metal", size: 0.8,
  glass: { front: ["mark"], back: ["bell", "clapper"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bell">
    <path d="M17.4 8.4 A3.2 3.2 0 1 0 23.8 8.4 A3.2 3.2 0 1 0 17.4 8.4 Z" fill="#c18724"/>
    <g data-part="clapper">
    <path d="M16.8 40.2 A3.8 3.8 0 1 0 24.4 40.2 A3.8 3.8 0 1 0 16.8 40.2 Z" fill="#c18724"/>
    </g>
    <path class="sh" d="M9.6 30 V21 A11 11 0 0 1 31.6 21 V30 L35.2 34.2 A2 2 0 0 1 33.7 37.5 H7.5 A2 2 0 0 1 6 34.2 Z" fill="#c18724" transform="translate(0 1.6)"/>
    <path d="M9.6 30 V21 A11 11 0 0 1 31.6 21 V30 L35.2 34.2 A2 2 0 0 1 33.7 37.5 H7.5 A2 2 0 0 1 6 34.2 Z" fill="#FFB020"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M36.6 20.6 C32.18 17.48 27.5 13.84 27.5 9.68 C27.5 4.22 34.26 3.18 36.6 8.12 C38.94 3.18 45.7 4.22 45.7 9.68 C45.7 13.84 41.02 17.48 36.6 20.6 Z" fill="#c14979" transform="translate(0 1.1)"/>
    <path d="M36.6 20.6 C32.18 17.48 27.5 13.84 27.5 9.68 C27.5 4.22 34.26 3.18 36.6 8.12 C38.94 3.18 45.7 4.22 45.7 9.68 C45.7 13.84 41.02 17.48 36.6 20.6 Z" fill="#FF5C93"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bell">
    <path d="M17.4 8.4 A3.2 3.2 0 1 0 23.8 8.4 A3.2 3.2 0 1 0 17.4 8.4 Z"/>
    <g data-part="clapper">
    <path d="M16.8 40.2 A3.8 3.8 0 1 0 24.4 40.2 A3.8 3.8 0 1 0 16.8 40.2 Z"/>
    </g>
    <path class="gap" d="M9.6 30 V21 A11 11 0 0 1 31.6 21 V30 L35.2 34.2 A2 2 0 0 1 33.7 37.5 H7.5 A2 2 0 0 1 6 34.2 Z"/>
    <path d="M9.6 30 V21 A11 11 0 0 1 31.6 21 V30 L35.2 34.2 A2 2 0 0 1 33.7 37.5 H7.5 A2 2 0 0 1 6 34.2 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M36.6 20.6 C32.18 17.48 27.5 13.84 27.5 9.68 C27.5 4.22 34.26 3.18 36.6 8.12 C38.94 3.18 45.7 4.22 45.7 9.68 C45.7 13.84 41.02 17.48 36.6 20.6 Z"/>
    <path d="M36.6 20.6 C32.18 17.48 27.5 13.84 27.5 9.68 C27.5 4.22 34.26 3.18 36.6 8.12 C38.94 3.18 45.7 4.22 45.7 9.68 C45.7 13.84 41.02 17.48 36.6 20.6 Z"/>
    </g>`,
  line: `
    <g data-part="bell">
    <path class="s" d="M17.6 8.4 A3 3 0 1 0 23.6 8.4 A3 3 0 1 0 17.6 8.4 Z"/>
    <g data-part="clapper">
    <path class="s" d="M17 40.2 A3.6 3.6 0 1 0 24.2 40.2 A3.6 3.6 0 1 0 17 40.2 Z"/>
    </g>
    <path class="s" d="M9.6 30 V21 A11 11 0 0 1 31.6 21 V30 L35.2 34.2 A2 2 0 0 1 33.7 37.5 H7.5 A2 2 0 0 1 6 34.2 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M36.6 20.6 C32.18 17.48 27.5 13.84 27.5 9.68 C27.5 4.22 34.26 3.18 36.6 8.12 C38.94 3.18 45.7 4.22 45.7 9.68 C45.7 13.84 41.02 17.48 36.6 20.6 Z"/>
    </g>`,
  pen: { 2: [9.2, 6.9] },
  parts: { bell: null, clapper: "bell", mark: null },
  motion: [
    { verb: "ring", part: "bell", pivot: [20.6, 7], amp: 12, cycles: 2, tone: "bell", pitch: 1180, lag: { part: "clapper", pivot: [20.6, 33], amp: 16 } },
    { verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150 },
  ],
};
