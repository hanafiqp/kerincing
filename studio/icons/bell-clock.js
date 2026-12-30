// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bell-clock", label: "Bell clock", group: "Alerts & status", story: "Bell swings, hands tick", color: "#FFB020", accent: "#B98CFF",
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
    <path class="sh" d="M27.6 12.4 A9 9 0 1 0 45.6 12.4 A9 9 0 1 0 27.6 12.4 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M27.6 12.4 A9 9 0 1 0 45.6 12.4 A9 9 0 1 0 27.6 12.4 Z" fill="#B98CFF"/>
    <g data-part="hands">
    <path d="M37.7 12.4 A1.1 1.1 0 0 1 35.5 12.4 L35.5 7.72 A1.1 1.1 0 0 1 37.7 7.72 Z" fill="#fff"/>
    <path d="M36.09 13.37 A1.1 1.1 0 0 1 37.11 11.43 L40.53 13.23 A1.1 1.1 0 0 1 39.51 15.17 Z" fill="#fff"/>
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
    <path class="gap" d="M27.6 12.4 A9 9 0 1 0 45.6 12.4 A9 9 0 1 0 27.6 12.4 Z"/>
    <path d="M27.6 12.4 A9 9 0 1 0 45.6 12.4 A9 9 0 1 0 27.6 12.4 Z"/>
    <g data-part="hands">
    <path class="ko" d="M37.9 12.4 A1.3 1.3 0 0 1 35.3 12.4 L35.3 7.72 A1.3 1.3 0 0 1 37.9 7.72 Z"/>
    <path class="ko" d="M35.99 13.55 A1.3 1.3 0 0 1 37.21 11.25 L40.63 13.05 A1.3 1.3 0 0 1 39.41 15.35 Z"/>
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
    <circle class="s ac" cx="36.6" cy="12.4" r="9"/>
    <g data-part="hands">
    <path d="M36.6 7.72 V12.4 L40.02 14.2"/>
    </g>
    </g>`,
  pen: { 2: [9.2, 6.9] },
  parts: { bell: null, clapper: "bell", mark: null, hands: "mark" },
  motion: [
    { verb: "ring", part: "bell", pivot: [20.6, 7], amp: 12, cycles: 2, tone: "bell", pitch: 1180, lag: { part: "clapper", pivot: [20.6, 33], amp: 16 } },
    { verb: "spin", part: "hands", pivot: [36.6, 12.4], style: "tick", step: 90, steps: 4, delay: 150 },
  ],
};
