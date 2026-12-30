// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bell-off", label: "Bell off", group: "Alerts & status", story: "Bell swings, line strikes it out", color: "#FFB020", accent: "#FF5263",
  body: "metal", size: 0.8,
  glass: { front: ["mark"], back: ["bell", "clapper"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bell">
    <path d="M20.8 8.4 A3.2 3.2 0 1 0 27.2 8.4 A3.2 3.2 0 1 0 20.8 8.4 Z" fill="#c18724"/>
    <g data-part="clapper">
    <path d="M20.2 40.2 A3.8 3.8 0 1 0 27.8 40.2 A3.8 3.8 0 1 0 20.2 40.2 Z" fill="#c18724"/>
    </g>
    <path class="sh" d="M13 30 V21 A11 11 0 0 1 35 21 V30 L38.6 34.2 A2 2 0 0 1 37.1 37.5 H10.9 A2 2 0 0 1 9.4 34.2 Z" fill="#c18724" transform="translate(0 1.6)"/>
    <path d="M13 30 V21 A11 11 0 0 1 35 21 V30 L38.6 34.2 A2 2 0 0 1 37.1 37.5 H10.9 A2 2 0 0 1 9.4 34.2 Z" fill="#FFB020"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bell">
    <path d="M20.8 8.4 A3.2 3.2 0 1 0 27.2 8.4 A3.2 3.2 0 1 0 20.8 8.4 Z"/>
    <g data-part="clapper">
    <path d="M20.2 40.2 A3.8 3.8 0 1 0 27.8 40.2 A3.8 3.8 0 1 0 20.2 40.2 Z"/>
    </g>
    <path class="gap" d="M13 30 V21 A11 11 0 0 1 35 21 V30 L38.6 34.2 A2 2 0 0 1 37.1 37.5 H10.9 A2 2 0 0 1 9.4 34.2 Z"/>
    <path d="M13 30 V21 A11 11 0 0 1 35 21 V30 L38.6 34.2 A2 2 0 0 1 37.1 37.5 H10.9 A2 2 0 0 1 9.4 34.2 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  line: `
    <g data-part="bell">
    <path class="s" d="M21 8.4 A3 3 0 1 0 27 8.4 A3 3 0 1 0 21 8.4 Z"/>
    <g data-part="clapper">
    <path class="s" d="M20.4 40.2 A3.6 3.6 0 1 0 27.6 40.2 A3.6 3.6 0 1 0 20.4 40.2 Z"/>
    </g>
    <path class="s" d="M13 30 V21 A11 11 0 0 1 35 21 V30 L38.6 34.2 A2 2 0 0 1 37.1 37.5 H10.9 A2 2 0 0 1 9.4 34.2 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  pen: { 2: [36.8, 6.9], 3: "M6.45 5.42 L41.55 42.58" },
  parts: { bell: null, clapper: "bell", mark: null },
  motion: [
    { verb: "ring", part: "bell", pivot: [24, 7], amp: 12, cycles: 2, tone: "bell", pitch: 1180, lag: { part: "clapper", pivot: [24, 33], amp: 16 } },
    { verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150 },
  ],
};
