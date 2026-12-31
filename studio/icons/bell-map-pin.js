// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bell-map-pin", label: "Bell map pin", group: "Reminders", story: "Bell swings, pin lands", color: "#FFB020", accent: "#FF5263",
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
    <path class="sh" d="M27.9 12.4 A8.7 8.7 0 1 0 45.3 12.4 A8.7 8.7 0 1 0 27.9 12.4 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M27.9 12.4 A8.7 8.7 0 1 0 45.3 12.4 A8.7 8.7 0 1 0 27.9 12.4 Z" fill="#FF5263"/>
    <path d="M36.6 17.2 C35 15.2 32.9 13.3 32.9 11.2 A3.7 3.7 0 0 1 40.3 11.2 C40.3 13.3 38.2 15.2 36.6 17.2 Z M35.25 11.2 A1.35 1.35 0 1 0 37.95 11.2 A1.35 1.35 0 1 0 35.25 11.2 Z" fill="#fff"/>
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
    <path class="ko" d="M36.6 17.2 C35 15.2 32.9 13.3 32.9 11.2 A3.7 3.7 0 0 1 40.3 11.2 C40.3 13.3 38.2 15.2 36.6 17.2 Z M35.25 11.2 A1.35 1.35 0 1 0 37.95 11.2 A1.35 1.35 0 1 0 35.25 11.2 Z"/>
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
    <path class="s lt" d="M36.6 17.2 C35 15.2 32.9 13.3 32.9 11.2 A3.7 3.7 0 0 1 40.3 11.2 C40.3 13.3 38.2 15.2 36.6 17.2 Z"/>
    <path class="s" d="M35.25 11.2 A1.35 1.35 0 1 0 37.95 11.2 A1.35 1.35 0 1 0 35.25 11.2 Z"/>
    </g>`,
  pen: { 2: [9.2, 6.9] },
  parts: { bell: null, clapper: "bell", mark: null },
  motion: [
    { verb: "ring", part: "bell", pivot: [20.6, 7], amp: 12, cycles: 2, tone: "bell", pitch: 1180, lag: { part: "clapper", pivot: [20.6, 33], amp: 16 } },
    { part: "mark", verb: "slide", by: [0, -2.8], hold: 70, sfx: "drop", delay: 150 },
  ],
};
