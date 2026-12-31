// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bell-code", label: "Bell code", group: "Reminders", story: "Bell swings, brackets type", color: "#FFB020", accent: "#B98CFF",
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
    <path class="sh" d="M27.9 12.4 A8.7 8.7 0 1 0 45.3 12.4 A8.7 8.7 0 1 0 27.9 12.4 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M27.9 12.4 A8.7 8.7 0 1 0 45.3 12.4 A8.7 8.7 0 1 0 27.9 12.4 Z" fill="#B98CFF"/>
    <path d="M33.66 8.49 A1.45 1.45 0 0 1 35.74 10.51 L32.94 13.41 A1.45 1.45 0 0 1 30.86 11.39 Z" fill="#fff"/>
    <path d="M30.86 13.41 A1.45 1.45 0 0 1 32.94 11.39 L35.74 14.29 A1.45 1.45 0 0 1 33.66 16.31 Z" fill="#fff"/>
    <path d="M37.46 10.51 A1.45 1.45 0 0 1 39.54 8.49 L42.34 11.39 A1.45 1.45 0 0 1 40.26 13.41 Z" fill="#fff"/>
    <path d="M40.26 11.39 A1.45 1.45 0 0 1 42.34 13.41 L39.54 16.31 A1.45 1.45 0 0 1 37.46 14.29 Z" fill="#fff"/>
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
    <path class="ko" d="M33.66 8.49 A1.45 1.45 0 0 1 35.74 10.51 L32.94 13.41 A1.45 1.45 0 0 1 30.86 11.39 Z"/>
    <path class="ko" d="M30.86 13.41 A1.45 1.45 0 0 1 32.94 11.39 L35.74 14.29 A1.45 1.45 0 0 1 33.66 16.31 Z"/>
    <path class="ko" d="M37.46 10.51 A1.45 1.45 0 0 1 39.54 8.49 L42.34 11.39 A1.45 1.45 0 0 1 40.26 13.41 Z"/>
    <path class="ko" d="M40.26 11.39 A1.45 1.45 0 0 1 42.34 13.41 L39.54 16.31 A1.45 1.45 0 0 1 37.46 14.29 Z"/>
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
    <path d="M34.7 9.5 L31.9 12.4 L34.7 15.3 M38.5 9.5 L41.3 12.4 L38.5 15.3"/>
    </g>`,
  pen: { 2: [9.2, 6.9] },
  parts: { bell: null, clapper: "bell", mark: null },
  motion: [
    { verb: "ring", part: "bell", pivot: [20.6, 7], amp: 12, cycles: 2, tone: "bell", pitch: 1180, lag: { part: "clapper", pivot: [20.6, 33], amp: 16 } },
    { verb: "pop", part: "mark", scale: 1.18, sfx: "pair", beats: 2, gap: 190, delay: 150 },
  ],
};
