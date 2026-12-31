// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bell-question", label: "Bell question", group: "Reminders", story: "Bell swings, question tilts", color: "#FFB020", accent: "#5B7CFF",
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
    <path class="sh" d="M27.9 12.4 A8.7 8.7 0 1 0 45.3 12.4 A8.7 8.7 0 1 0 27.9 12.4 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M27.9 12.4 A8.7 8.7 0 1 0 45.3 12.4 A8.7 8.7 0 1 0 27.9 12.4 Z" fill="#5B7CFF"/>
    <path d="M35.65 12.36 A1.45 1.45 0 0 1 38.35 13.44 L37.95 14.44 A1.45 1.45 0 0 1 35.25 13.36 Z" fill="#fff"/>
    <path d="M32.71 9.81 A3.95 3.95 0 1 1 37.95 14.21 L36.96 11.49 A1.05 1.05 0 1 0 35.57 10.32 Z" fill="#fff"/>
    <path d="M34.92 16.7 A1.68 1.68 0 1 0 38.28 16.7 A1.68 1.68 0 1 0 34.92 16.7 Z" fill="#fff"/>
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
    <path class="gap" d="M27.9 12.4 A8.7 8.7 0 1 0 45.3 12.4 A8.7 8.7 0 1 0 27.9 12.4 Z"/>
    <path d="M27.9 12.4 A8.7 8.7 0 1 0 45.3 12.4 A8.7 8.7 0 1 0 27.9 12.4 Z"/>
    <path class="ko" d="M35.65 12.36 A1.45 1.45 0 0 1 38.35 13.44 L37.95 14.44 A1.45 1.45 0 0 1 35.25 13.36 Z"/>
    <path class="ko" d="M32.71 9.81 A3.95 3.95 0 1 1 37.95 14.21 L36.96 11.49 A1.05 1.05 0 1 0 35.57 10.32 Z"/>
    <path class="ko" d="M34.92 16.7 A1.68 1.68 0 1 0 38.28 16.7 A1.68 1.68 0 1 0 34.92 16.7 Z"/>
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
    <circle class="s ac" cx="36.6" cy="12.4" r="8.7"/>
    <path d="M34.14 10.07 A2.5 2.5 0 1 1 37.46 12.85 L36.6 13.9"/>
    <circle class="dot" cx="36.6" cy="16.7" r="1.4"/>
    </g>`,
  pen: { 2: [9.2, 6.9] },
  parts: { bell: null, clapper: "bell", mark: null },
  motion: [
    { verb: "ring", part: "bell", pivot: [20.6, 7], amp: 12, cycles: 2, tone: "bell", pitch: 1180, lag: { part: "clapper", pivot: [20.6, 33], amp: 16 } },
    { verb: "ring", part: "mark", pivot: [36.6, 16.4], amp: 18, cycles: 2, tone: "none", sfx: "query", delay: 150 },
  ],
};
