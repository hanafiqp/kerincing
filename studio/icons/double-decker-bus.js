// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "double-decker-bus", label: "Double decker bus", group: "Vehicles", story: "Sways round the corner", color: "#FF5263", accent: "#7A88B8",
  body: "metal", size: 8,
  glass: { front: ["body"], back: ["wheels"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="body">
    <path class="sh" d="M9.4 4 H38.6 A4.4 4.4 0 0 1 43 8.4 V33.6 A4.4 4.4 0 0 1 38.6 38 H9.4 A4.4 4.4 0 0 1 5 33.6 V8.4 A4.4 4.4 0 0 1 9.4 4 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M9.4 4 H38.6 A4.4 4.4 0 0 1 43 8.4 V33.6 A4.4 4.4 0 0 1 38.6 38 H9.4 A4.4 4.4 0 0 1 5 33.6 V8.4 A4.4 4.4 0 0 1 9.4 4 Z" fill="#FF5263"/>
    <path d="M10.6 8.4 H37.4 A1.6 1.6 0 0 1 39 10 V14.4 A1.6 1.6 0 0 1 37.4 16 H10.6 A1.6 1.6 0 0 1 9 14.4 V10 A1.6 1.6 0 0 1 10.6 8.4 Z" fill="#ffd9dd"/>
    <path d="M10.6 21 H28.4 A1.6 1.6 0 0 1 30 22.6 V27 A1.6 1.6 0 0 1 28.4 28.6 H10.6 A1.6 1.6 0 0 1 9 27 V22.6 A1.6 1.6 0 0 1 10.6 21 Z" fill="#ffd9dd"/>
    <path d="M19 9.4 L19 15 M29 9.4 L29 15" fill="none" stroke="#c14256" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="wheels">
    <path class="sh" d="M8.6 38.4 A5.4 5.4 0 1 0 19.4 38.4 A5.4 5.4 0 1 0 8.6 38.4 Z" fill="#5e6a95" transform="translate(0 1.6)"/>
    <path d="M8.6 38.4 A5.4 5.4 0 1 0 19.4 38.4 A5.4 5.4 0 1 0 8.6 38.4 Z" fill="#7A88B8"/>
    <path class="sh" d="M28.6 38.4 A5.4 5.4 0 1 0 39.4 38.4 A5.4 5.4 0 1 0 28.6 38.4 Z" fill="#5e6a95" transform="translate(0 1.6)"/>
    <path d="M28.6 38.4 A5.4 5.4 0 1 0 39.4 38.4 A5.4 5.4 0 1 0 28.6 38.4 Z" fill="#7A88B8"/>
    <circle cx="14" cy="38.4" r="1.9" fill="#fff"/>
    <circle cx="34" cy="38.4" r="1.9" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="body">
    <path class="gap" d="M9.4 4 H38.6 A4.4 4.4 0 0 1 43 8.4 V33.6 A4.4 4.4 0 0 1 38.6 38 H9.4 A4.4 4.4 0 0 1 5 33.6 V8.4 A4.4 4.4 0 0 1 9.4 4 Z"/>
    <path d="M9.4 4 H38.6 A4.4 4.4 0 0 1 43 8.4 V33.6 A4.4 4.4 0 0 1 38.6 38 H9.4 A4.4 4.4 0 0 1 5 33.6 V8.4 A4.4 4.4 0 0 1 9.4 4 Z"/>
    <path class="ko" d="M10.6 8.4 H37.4 A1.6 1.6 0 0 1 39 10 V14.4 A1.6 1.6 0 0 1 37.4 16 H10.6 A1.6 1.6 0 0 1 9 14.4 V10 A1.6 1.6 0 0 1 10.6 8.4 Z"/>
    <path class="ko" d="M10.6 21 H28.4 A1.6 1.6 0 0 1 30 22.6 V27 A1.6 1.6 0 0 1 28.4 28.6 H10.6 A1.6 1.6 0 0 1 9 27 V22.6 A1.6 1.6 0 0 1 10.6 21 Z"/>
    <path class="ko" d="M18.9 9.4 Q17.6 9.4 17.6 10.7 L17.6 13.7 Q17.6 15 18.9 15 L19.1 15 Q20.4 15 20.4 13.7 L20.4 10.7 Q20.4 9.4 19.1 9.4 Z"/>
    <path class="ko" d="M28.9 9.4 Q27.6 9.4 27.6 10.7 L27.6 13.7 Q27.6 15 28.9 15 L29.1 15 Q30.4 15 30.4 13.7 L30.4 10.7 Q30.4 9.4 29.1 9.4 Z"/>
    </g>
    <g data-part="wheels">
    <path class="gap" d="M8.6 38.4 A5.4 5.4 0 1 0 19.4 38.4 A5.4 5.4 0 1 0 8.6 38.4 Z"/>
    <path d="M8.6 38.4 A5.4 5.4 0 1 0 19.4 38.4 A5.4 5.4 0 1 0 8.6 38.4 Z"/>
    <path class="gap" d="M28.6 38.4 A5.4 5.4 0 1 0 39.4 38.4 A5.4 5.4 0 1 0 28.6 38.4 Z"/>
    <path d="M28.6 38.4 A5.4 5.4 0 1 0 39.4 38.4 A5.4 5.4 0 1 0 28.6 38.4 Z"/>
    <circle class="ko" cx="14" cy="38.4" r="1.9"/>
    <circle class="ko" cx="34" cy="38.4" r="1.9"/>
    </g>`,
  line: `
    <g data-part="body">
    <path class="s" d="M9.4 4 H38.6 A4.4 4.4 0 0 1 43 8.4 V33.6 A4.4 4.4 0 0 1 38.6 38 H9.4 A4.4 4.4 0 0 1 5 33.6 V8.4 A4.4 4.4 0 0 1 9.4 4 Z"/>
    <path class="s lt" d="M10.6 8.4 H37.4 A1.6 1.6 0 0 1 39 10 V14.4 A1.6 1.6 0 0 1 37.4 16 H10.6 A1.6 1.6 0 0 1 9 14.4 V10 A1.6 1.6 0 0 1 10.6 8.4 Z"/>
    <path class="s lt" d="M10.6 21 H28.4 A1.6 1.6 0 0 1 30 22.6 V27 A1.6 1.6 0 0 1 28.4 28.6 H10.6 A1.6 1.6 0 0 1 9 27 V22.6 A1.6 1.6 0 0 1 10.6 21 Z"/>
    <path d="M19 9.4 L19 15 M29 9.4 L29 15"/>
    </g>
    <g data-part="wheels">
    <path class="s ac" d="M8.6 38.4 A5.4 5.4 0 1 0 19.4 38.4 A5.4 5.4 0 1 0 8.6 38.4 Z"/>
    <path class="s ac" d="M28.6 38.4 A5.4 5.4 0 1 0 39.4 38.4 A5.4 5.4 0 1 0 28.6 38.4 Z"/>
    <circle class="dot" cx="14" cy="38.4" r="1.61"/>
    <circle class="dot" cx="34" cy="38.4" r="1.61"/>
    </g>`,
  pen: { 0: [38, 7.4], 1: "M10.3 12.2 L37.7 12.2", 2: "M10.3 24.8 L28.7 24.8" },
  parts: { body: null, wheels: null },
  motion: [
    { verb: "ring", part: "body", pivot: [24, 42], amp: 4, cycles: 2, tone: "none", sfx: "motor" },
  ],
};
