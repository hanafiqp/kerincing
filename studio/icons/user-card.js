// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "user-card", label: "User card", group: "User roles", story: "Head turns, card slides", color: "#12B5CB", accent: "#5B7CFF",
  body: "creature", size: 0.8,
  glass: { front: ["mark"], back: ["body", "head"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="body">
    <path class="sh" d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z" fill="#118ba3" transform="translate(0 1.6)"/>
    <path d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z" fill="#12B5CB"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z" fill="#118ba3" transform="translate(0 1.6)"/>
    <path d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z" fill="#12B5CB"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M27.7 34.6 A8.7 8.7 0 1 0 45.1 34.6 A8.7 8.7 0 1 0 27.7 34.6 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M27.7 34.6 A8.7 8.7 0 1 0 45.1 34.6 A8.7 8.7 0 1 0 27.7 34.6 Z" fill="#5B7CFF"/>
    <path d="M33.1 31.1 H39.7 A1.3 1.3 0 0 1 41 32.4 V36.8 A1.3 1.3 0 0 1 39.7 38.1 H33.1 A1.3 1.3 0 0 1 31.8 36.8 V32.4 A1.3 1.3 0 0 1 33.1 31.1 Z M39.8 33.5 Q39.8 32.77 39.07 32.77 L33.73 32.77 Q33 32.77 33 33.5 L33 33.5 Q33 34.23 33.73 34.23 L39.07 34.23 Q39.8 34.23 39.8 33.5 Z M35.2 36.2 Q35.2 35.48 34.47 35.48 L34.23 35.48 Q33.5 35.48 33.5 36.2 L33.5 36.2 Q33.5 36.93 34.23 36.93 L34.47 36.93 Q35.2 36.93 35.2 36.2 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="body">
    <path class="gap" d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z"/>
    <path d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z"/>
    <path d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M27.7 34.6 A8.7 8.7 0 1 0 45.1 34.6 A8.7 8.7 0 1 0 27.7 34.6 Z"/>
    <path d="M27.7 34.6 A8.7 8.7 0 1 0 45.1 34.6 A8.7 8.7 0 1 0 27.7 34.6 Z"/>
    <path class="ko" d="M33.1 31.1 H39.7 A1.3 1.3 0 0 1 41 32.4 V36.8 A1.3 1.3 0 0 1 39.7 38.1 H33.1 A1.3 1.3 0 0 1 31.8 36.8 V32.4 A1.3 1.3 0 0 1 33.1 31.1 Z M39.8 33.5 Q39.8 32.77 39.07 32.77 L33.73 32.77 Q33 32.77 33 33.5 L33 33.5 Q33 34.23 33.73 34.23 L39.07 34.23 Q39.8 34.23 39.8 33.5 Z M35.2 36.2 Q35.2 35.48 34.47 35.48 L34.23 35.48 Q33.5 35.48 33.5 36.2 L33.5 36.2 Q33.5 36.93 34.23 36.93 L34.47 36.93 Q35.2 36.93 35.2 36.2 Z"/>
    </g>`,
  line: `
    <g data-part="body">
    <path class="s" d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="36.4" cy="34.6" r="8.7"/>
    <path class="s lt" d="M33.1 31.1 H39.7 A1.3 1.3 0 0 1 41 32.4 V36.8 A1.3 1.3 0 0 1 39.7 38.1 H33.1 A1.3 1.3 0 0 1 31.8 36.8 V32.4 A1.3 1.3 0 0 1 33.1 31.1 Z"/>
    <path d="M33 33.5 L39.8 33.5 M33.5 36.2 L35.2 36.2"/>
    </g>`,
  pen: { 0: [26.6, 6.3], 2: [46.4, 6.2] },
  parts: { body: null, head: null, mark: null },
  motion: [
    { verb: "ring", part: "head", pivot: [21, 24], amp: 9, cycles: 1, tone: "none", sfx: "rustle" },
    { part: "mark", verb: "slide", by: [2.8, 0], hold: 70, sfx: "card", delay: 150 },
  ],
};
