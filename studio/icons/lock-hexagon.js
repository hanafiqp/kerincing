// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "lock-hexagon", label: "Lock hexagon", group: "Hexagon & road signs", story: "Nut turns, lock snaps", color: "#FFAE1F",
  body: "metal", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z" fill="#c18623" transform="translate(0 1.7)"/>
    <path d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z" fill="#FFAE1F"/>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M17.07 27.92 V19.56 A6.93 6.93 0 0 1 30.93 19.56 V27.92 H27.27 V19.56 A3.27 3.27 0 0 0 20.73 19.56 V27.92 Z" fill="#ffedce"/>
    </g>
    <path d="M18.25 21.91 H29.75 A3.4 3.4 0 0 1 33.15 25.31 V32.1 A3.4 3.4 0 0 1 29.75 35.5 H18.25 A3.4 3.4 0 0 1 14.85 32.1 V25.31 A3.4 3.4 0 0 1 18.25 21.91 Z" fill="#ffedce"/>
    <path d="M21.91 28.58 A2.09 2.09 0 1 0 26.09 28.58 A2.09 2.09 0 1 0 21.91 28.58 Z" fill="#FFAE1F"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z"/>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="ko" d="M17.07 27.92 V19.56 A6.93 6.93 0 0 1 30.93 19.56 V27.92 H27.27 V19.56 A3.27 3.27 0 0 0 20.73 19.56 V27.92 Z"/>
    </g>
    <path class="ko" d="M18.25 21.91 H29.75 A3.4 3.4 0 0 1 33.15 25.31 V32.1 A3.4 3.4 0 0 1 29.75 35.5 H18.25 A3.4 3.4 0 0 1 14.85 32.1 V25.31 A3.4 3.4 0 0 1 18.25 21.91 Z"/>
    <path d="M21.78 28.58 A2.22 2.22 0 1 0 26.22 28.58 A2.22 2.22 0 1 0 21.78 28.58 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z"/>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M18.77 24 V19.56 A5.23 5.23 0 0 1 29.23 19.56 V24"/>
    </g>
    <path class="s lt" d="M18.25 21.91 H29.75 A3.4 3.4 0 0 1 33.15 25.31 V32.1 A3.4 3.4 0 0 1 29.75 35.5 H18.25 A3.4 3.4 0 0 1 14.85 32.1 V25.31 A3.4 3.4 0 0 1 18.25 21.91 Z"/>
    <circle class="dot" cx="24" cy="28.58" r="1.4"/>
    </g>
    </g>`,
  pen: { 0: [98.6, 7.4] },
  parts: { face1: null, mark: "face1", shackle: "mark" },
  motion: [
    { verb: "spin", part: "face1", pivot: [24, 24], turns: 1, duration: 700, sfx: "none" },
    { verb: "slide", part: "shackle", by: [0, -3.9215999999999998], hold: 320, sfx: "latch", delay: 150 },
  ],
};
