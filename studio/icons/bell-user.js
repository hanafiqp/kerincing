// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bell-user", label: "Bell user", group: "Reminders", story: "Bell swings, face nods", color: "#FFB020", accent: "#20C997",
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
    <path class="sh" d="M28.28 20.98 V19.68 A6.24 6.24 0 0 1 34.52 13.96 H38.68 A6.24 6.24 0 0 1 44.92 19.68 V20.98 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M28.28 20.98 V19.68 A6.24 6.24 0 0 1 34.52 13.96 H38.68 A6.24 6.24 0 0 1 44.92 19.68 V20.98 Z" fill="#20C997"/>
    <g data-part="face">
    <path class="sh" d="M32.31 7.98 A4.29 4.29 0 1 0 40.89 7.98 A4.29 4.29 0 1 0 32.31 7.98 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M32.31 7.98 A4.29 4.29 0 1 0 40.89 7.98 A4.29 4.29 0 1 0 32.31 7.98 Z" fill="#20C997"/>
    </g>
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
    <path class="gap" d="M28.28 20.98 V19.68 A6.24 6.24 0 0 1 34.52 13.96 H38.68 A6.24 6.24 0 0 1 44.92 19.68 V20.98 Z"/>
    <path d="M28.28 20.98 V19.68 A6.24 6.24 0 0 1 34.52 13.96 H38.68 A6.24 6.24 0 0 1 44.92 19.68 V20.98 Z"/>
    <g data-part="face">
    <path class="gap" d="M32.31 7.98 A4.29 4.29 0 1 0 40.89 7.98 A4.29 4.29 0 1 0 32.31 7.98 Z"/>
    <path d="M32.31 7.98 A4.29 4.29 0 1 0 40.89 7.98 A4.29 4.29 0 1 0 32.31 7.98 Z"/>
    </g>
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
    <path class="s ac" d="M28.28 20.98 V19.68 A6.24 6.24 0 0 1 34.52 13.96 H38.68 A6.24 6.24 0 0 1 44.92 19.68 V20.98 Z"/>
    <g data-part="face">
    <path class="s ac" d="M32.31 7.98 A4.29 4.29 0 1 0 40.89 7.98 A4.29 4.29 0 1 0 32.31 7.98 Z"/>
    </g>
    </g>`,
  pen: { 2: [9.2, 6.9] },
  parts: { bell: null, clapper: "bell", mark: null, face: "mark" },
  motion: [
    { verb: "ring", part: "bell", pivot: [20.6, 7], amp: 12, cycles: 2, tone: "bell", pitch: 1180, lag: { part: "clapper", pivot: [20.6, 33], amp: 16 } },
    { verb: "ring", part: "face", pivot: [36.6, 12.4], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
