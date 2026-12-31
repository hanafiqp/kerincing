// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "image-share", label: "Image share", group: "Photo & film actions", story: "Sun hops, share spreads", color: "#3F9BFF", accent: "#FFC83D",
  body: "paper", size: 0.9,
  glass: { front: ["mark"], back: ["frame", "sun"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 6 H35 A6 6 0 0 1 41 12 V32 A6 6 0 0 1 35 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z" fill="#3378c9" transform="translate(0 1.6)"/>
    <path d="M10 6 H35 A6 6 0 0 1 41 12 V32 A6 6 0 0 1 35 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z" fill="#3F9BFF"/>
    <path d="M8.8 30.8 L15.4 21.8 Q17 20 18.8 21.6 L23.4 26 L27 22.2 Q28.6 20.6 30.2 22.2 L36 28.6 V30 A2.8 2.8 0 0 1 33.2 32.8 H10.8 Q7.6 32.8 8.8 30.8 Z" fill="#d5e9ff"/>
    </g>
    <g data-part="sun">
    <path d="M10 14.4 A3.4 3.4 0 1 0 16.8 14.4 A3.4 3.4 0 1 0 10 14.4 Z" fill="#FFE08A"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M27.1 34.4 A8.7 8.7 0 1 0 44.5 34.4 A8.7 8.7 0 1 0 27.1 34.4 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M27.1 34.4 A8.7 8.7 0 1 0 44.5 34.4 A8.7 8.7 0 1 0 27.1 34.4 Z" fill="#FFC83D"/>
    <path d="M38.7 31.4 Q38.3 30.63 37.53 31.03 L31.72 34.03 Q31.01 34.4 31.72 34.77 L37.53 37.77 Q38.3 38.17 38.7 37.4 L38.7 37.4 Q39.1 36.63 38.33 36.23 L35.5 34.77 Q34.79 34.4 35.5 34.03 L38.33 32.57 Q39.1 32.17 38.7 31.4 Z" fill="#fff"/>
    <path d="M37.15 31.4 A1.55 1.55 0 1 0 40.25 31.4 A1.55 1.55 0 1 0 37.15 31.4 Z" fill="#fff"/>
    <path d="M31.35 34.4 A1.55 1.55 0 1 0 34.45 34.4 A1.55 1.55 0 1 0 31.35 34.4 Z" fill="#fff"/>
    <path d="M37.15 37.4 A1.55 1.55 0 1 0 40.25 37.4 A1.55 1.55 0 1 0 37.15 37.4 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 6 H35 A6 6 0 0 1 41 12 V32 A6 6 0 0 1 35 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z"/>
    <path d="M10 6 H35 A6 6 0 0 1 41 12 V32 A6 6 0 0 1 35 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z"/>
    <path class="ko" d="M8.8 30.8 L15.4 21.8 Q17 20 18.8 21.6 L23.4 26 L27 22.2 Q28.6 20.6 30.2 22.2 L36 28.6 V30 A2.8 2.8 0 0 1 33.2 32.8 H10.8 Q7.6 32.8 8.8 30.8 Z"/>
    </g>
    <g data-part="sun">
    <path class="ko" d="M10 14.4 A3.4 3.4 0 1 0 16.8 14.4 A3.4 3.4 0 1 0 10 14.4 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M27.1 34.4 A8.7 8.7 0 1 0 44.5 34.4 A8.7 8.7 0 1 0 27.1 34.4 Z"/>
    <path d="M27.1 34.4 A8.7 8.7 0 1 0 44.5 34.4 A8.7 8.7 0 1 0 27.1 34.4 Z"/>
    <path class="ko" d="M38.7 31.4 Q38.3 30.63 37.53 31.03 L31.72 34.03 Q31.01 34.4 31.72 34.77 L37.53 37.77 Q38.3 38.17 38.7 37.4 L38.7 37.4 Q39.1 36.63 38.33 36.23 L35.5 34.77 Q34.79 34.4 35.5 34.03 L38.33 32.57 Q39.1 32.17 38.7 31.4 Z"/>
    <path class="ko" d="M37.15 31.4 A1.55 1.55 0 1 0 40.25 31.4 A1.55 1.55 0 1 0 37.15 31.4 Z"/>
    <path class="ko" d="M31.35 34.4 A1.55 1.55 0 1 0 34.45 34.4 A1.55 1.55 0 1 0 31.35 34.4 Z"/>
    <path class="ko" d="M37.15 37.4 A1.55 1.55 0 1 0 40.25 37.4 A1.55 1.55 0 1 0 37.15 37.4 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 6 H35 A6 6 0 0 1 41 12 V32 A6 6 0 0 1 35 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z"/>
    <path class="s lt" d="M8.8 30.8 L15.4 21.8 Q17 20 18.8 21.6 L23.4 26 L27 22.2 Q28.6 20.6 30.2 22.2 L36 28.6 V30 A2.8 2.8 0 0 1 33.2 32.8 H10.8 Q7.6 32.8 8.8 30.8 Z"/>
    </g>
    <g data-part="sun">
    <path class="s lt" d="M10 14.4 A3.4 3.4 0 1 0 16.8 14.4 A3.4 3.4 0 1 0 10 14.4 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.8" cy="34.4" r="8.7"/>
    <path d="M38.7 31.4 L32.9 34.4 L38.7 37.4"/>
    <circle class="s lt" cx="38.7" cy="31.4" r="1.4"/>
    <circle class="s lt" cx="32.9" cy="34.4" r="1.4"/>
    <circle class="s lt" cx="38.7" cy="37.4" r="1.4"/>
    </g>`,
  pen: { 0: [34.4, 7.4] },
  parts: { frame: null, sun: null, mark: null },
  motion: [
    { verb: "slide", part: "sun", by: [14, 0], hold: 100, sfx: "shutter" },
    { part: "mark", verb: "pop", scale: 1.3, sfx: "spread", delay: 150 },
  ],
};
