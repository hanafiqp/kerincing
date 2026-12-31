// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bell-mail", label: "Bell mail", group: "Reminders", story: "Bell swings, letter hops", color: "#FFB020", accent: "#3F9BFF",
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
    <path class="sh" d="M27.9 12.4 A8.7 8.7 0 1 0 45.3 12.4 A8.7 8.7 0 1 0 27.9 12.4 Z" fill="#3378c9" transform="translate(0 1.1)"/>
    <path d="M27.9 12.4 A8.7 8.7 0 1 0 45.3 12.4 A8.7 8.7 0 1 0 27.9 12.4 Z" fill="#3F9BFF"/>
    <path d="M33.3 9 H39.9 A1.2 1.2 0 0 1 41.1 10.2 V14.6 A1.2 1.2 0 0 1 39.9 15.8 H33.3 A1.2 1.2 0 0 1 32.1 14.6 V10.2 A1.2 1.2 0 0 1 33.3 9 Z M39.5 11 Q38.96 10.28 38.24 10.83 L36.92 11.83 Q36.6 12.07 36.28 11.83 L34.96 10.83 Q34.24 10.28 33.7 11 L33.7 11 Q33.16 11.72 33.87 12.26 L36.28 14.09 Q36.6 14.33 36.92 14.09 L39.33 12.26 Q40.04 11.72 39.5 11 Z" fill="#fff"/>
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
    <path class="ko" d="M33.3 9 H39.9 A1.2 1.2 0 0 1 41.1 10.2 V14.6 A1.2 1.2 0 0 1 39.9 15.8 H33.3 A1.2 1.2 0 0 1 32.1 14.6 V10.2 A1.2 1.2 0 0 1 33.3 9 Z M39.5 11 Q38.96 10.28 38.24 10.83 L36.92 11.83 Q36.6 12.07 36.28 11.83 L34.96 10.83 Q34.24 10.28 33.7 11 L33.7 11 Q33.16 11.72 33.87 12.26 L36.28 14.09 Q36.6 14.33 36.92 14.09 L39.33 12.26 Q40.04 11.72 39.5 11 Z"/>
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
    <path class="s lt" d="M33.3 9 H39.9 A1.2 1.2 0 0 1 41.1 10.2 V14.6 A1.2 1.2 0 0 1 39.9 15.8 H33.3 A1.2 1.2 0 0 1 32.1 14.6 V10.2 A1.2 1.2 0 0 1 33.3 9 Z"/>
    <path d="M33.7 11 L36.6 13.2 L39.5 11"/>
    </g>`,
  pen: { 2: [9.2, 6.9] },
  parts: { bell: null, clapper: "bell", mark: null },
  motion: [
    { verb: "ring", part: "bell", pivot: [20.6, 7], amp: 12, cycles: 2, tone: "bell", pitch: 1180, lag: { part: "clapper", pivot: [20.6, 33], amp: 16 } },
    { part: "mark", verb: "slide", by: [0, -2.6], hold: 70, sfx: "rustle", delay: 150 },
  ],
};
