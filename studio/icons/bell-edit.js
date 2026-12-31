// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bell-edit", label: "Bell edit", group: "Reminders", story: "Bell swings, pencil scribbles", color: "#FFB020", accent: "#5B7CFF",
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
    <path class="sh" d="M29.53 19.47 L29.95 14.24 L39.43 4.76 Q40.98 3.21 42.54 4.76 L44.24 6.46 Q45.79 8.02 44.24 9.57 L34.76 19.05 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M29.53 19.47 L29.95 14.24 L39.43 4.76 Q40.98 3.21 42.54 4.76 L44.24 6.46 Q45.79 8.02 44.24 9.57 L34.76 19.05 Z" fill="#5B7CFF"/>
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
    <path class="gap" d="M29.53 19.47 L29.95 14.24 L39.43 4.76 Q40.98 3.21 42.54 4.76 L44.24 6.46 Q45.79 8.02 44.24 9.57 L34.76 19.05 Z"/>
    <path d="M29.53 19.47 L29.95 14.24 L39.43 4.76 Q40.98 3.21 42.54 4.76 L44.24 6.46 Q45.79 8.02 44.24 9.57 L34.76 19.05 Z"/>
    <path class="ko" d="M36.95 7.52 A.9 .9 0 0 1 38.23 6.24 L42.76 10.77 A.9 .9 0 0 1 41.48 12.05 Z"/>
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
    <path class="s ac" d="M29.53 19.47 L29.95 14.24 L39.43 4.76 Q40.98 3.21 42.54 4.76 L44.24 6.46 Q45.79 8.02 44.24 9.57 L34.76 19.05 Z"/>
    <path class="dt" d="M29.95 14.24 L34.76 19.05"/>
    </g>`,
  pen: { 2: [9.2, 6.9] },
  parts: { bell: null, clapper: "bell", mark: null },
  motion: [
    { verb: "ring", part: "bell", pivot: [20.6, 7], amp: 12, cycles: 2, tone: "bell", pitch: 1180, lag: { part: "clapper", pivot: [20.6, 33], amp: 16 } },
    { verb: "ring", part: "mark", pivot: [42.6, 6.4], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150 },
  ],
};
