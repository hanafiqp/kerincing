// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "heart-x", label: "Heart x", group: "Interface", story: "Heart beats, x shakes no", color: "#FF4D7D", accent: "#FFC83D",
  body: "creature", size: 0.6,
  glass: { front: ["mark"], back: ["heart"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="heart">
    <path class="sh" d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z" fill="#c13e69" transform="translate(0 1.6)"/>
    <path d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z" fill="#FF4D7D"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M27.1 34.4 A8.7 8.7 0 1 0 44.5 34.4 A8.7 8.7 0 1 0 27.1 34.4 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M27.1 34.4 A8.7 8.7 0 1 0 44.5 34.4 A8.7 8.7 0 1 0 27.1 34.4 Z" fill="#FFC83D"/>
    <path d="M31.87 32.53 A1.45 1.45 0 0 1 33.93 30.47 L39.73 36.27 A1.45 1.45 0 0 1 37.67 38.33 Z" fill="#fff"/>
    <path d="M37.67 30.47 A1.45 1.45 0 0 1 39.73 32.53 L33.93 38.33 A1.45 1.45 0 0 1 31.87 36.27 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="heart">
    <path class="gap" d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z"/>
    <path d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M27.1 34.4 A8.7 8.7 0 1 0 44.5 34.4 A8.7 8.7 0 1 0 27.1 34.4 Z"/>
    <path d="M27.1 34.4 A8.7 8.7 0 1 0 44.5 34.4 A8.7 8.7 0 1 0 27.1 34.4 Z"/>
    <path class="ko" d="M31.87 32.53 A1.45 1.45 0 0 1 33.93 30.47 L39.73 36.27 A1.45 1.45 0 0 1 37.67 38.33 Z"/>
    <path class="ko" d="M37.67 30.47 A1.45 1.45 0 0 1 39.73 32.53 L33.93 38.33 A1.45 1.45 0 0 1 31.87 36.27 Z"/>
    </g>`,
  line: `
    <g data-part="heart">
    <path class="s" d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.8" cy="34.4" r="8.7"/>
    <path d="M32.9 31.5 L38.7 37.3 M38.7 31.5 L32.9 37.3"/>
    </g>`,
  pen: { 0: [78.8, 7.4] },
  parts: { heart: null, mark: null },
  motion: [
    { verb: "pop", part: "heart", scale: 1.12, tone: "beat", beats: 2, gap: 190 },
    { verb: "ring", part: "mark", pivot: [35.8, 34.4], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
