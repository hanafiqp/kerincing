// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "user-flag", label: "User flag", group: "User roles", story: "Head turns, flag waves", color: "#12B5CB", accent: "#FF5263",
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
    <path class="sh" d="M27.7 34.6 A8.7 8.7 0 1 0 45.1 34.6 A8.7 8.7 0 1 0 27.7 34.6 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M27.7 34.6 A8.7 8.7 0 1 0 45.1 34.6 A8.7 8.7 0 1 0 27.7 34.6 Z" fill="#FF5263"/>
    <path d="M33.3 30.4 Q32.28 30.4 32.28 31.42 L32.28 37.98 Q32.28 39 33.3 39 L33.3 39 Q34.31 39 34.31 37.98 L34.31 31.42 Q34.31 30.4 33.3 30.4 Z" fill="#fff"/>
    <path d="M33.1 30.3 C34.8 29.4 36.2 30 37.4 30.6 C38.6 31.2 39.6 31.2 40.5 30.8 V35.8 C39.4 36.4 38.2 36.2 37 35.6 C35.8 35 34.4 34.8 33.1 35.6 Z" fill="#fff"/>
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
    <path class="ko" d="M33.3 30.4 Q32.28 30.4 32.28 31.42 L32.28 37.98 Q32.28 39 33.3 39 L33.3 39 Q34.31 39 34.31 37.98 L34.31 31.42 Q34.31 30.4 33.3 30.4 Z"/>
    <path class="ko" d="M33.1 30.3 C34.8 29.4 36.2 30 37.4 30.6 C38.6 31.2 39.6 31.2 40.5 30.8 V35.8 C39.4 36.4 38.2 36.2 37 35.6 C35.8 35 34.4 34.8 33.1 35.6 Z"/>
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
    <path class="s lt" d="M33.1 30.3 C34.8 29.4 36.2 30 37.4 30.6 C38.6 31.2 39.6 31.2 40.5 30.8 V35.8 C39.4 36.4 38.2 36.2 37 35.6 C35.8 35 34.4 34.8 33.1 35.6 Z"/>
    <path d="M33.3 30.4 L33.3 39"/>
    </g>`,
  pen: { 0: [26.6, 6.3], 2: [0.2, 6.2] },
  parts: { body: null, head: null, mark: null },
  motion: [
    { verb: "ring", part: "head", pivot: [21, 24], amp: 9, cycles: 1, tone: "none", sfx: "rustle" },
    { part: "mark", verb: "ring", pivot: [36.4, 34.6], amp: 9, cycles: 3, tone: "none", sfx: "flap", delay: 150 },
  ],
};
