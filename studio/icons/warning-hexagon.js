// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "warning-hexagon", label: "Warning hexagon", group: "Hexagon & road signs", story: "Nut turns, warning wobbles", color: "#FFAE1F",
  body: "metal", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z" fill="#c18623" transform="translate(0 1.7)"/>
    <path d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z" fill="#FFAE1F"/>
    <g data-part="mark">
    <path d="M22.25 14.93 A1.75 1.75 0 0 1 25.75 14.93 L25.75 25.51 A1.75 1.75 0 0 1 22.25 25.51 Z" fill="#ffedce"/>
    <path d="M21.97 32.64 A2.03 2.03 0 1 0 26.03 32.64 A2.03 2.03 0 1 0 21.97 32.64 Z" fill="#ffedce"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z"/>
    <g data-part="mark">
    <path class="ko" d="M22.25 14.93 A1.75 1.75 0 0 1 25.75 14.93 L25.75 25.51 A1.75 1.75 0 0 1 22.25 25.51 Z"/>
    <path class="ko" d="M21.97 32.64 A2.03 2.03 0 1 0 26.03 32.64 A2.03 2.03 0 1 0 21.97 32.64 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z"/>
    <g data-part="mark">
    <path d="M24 14.93 L24 25.51"/>
    <circle class="dot" cx="24" cy="32.64" r="1.4"/>
    </g>
    </g>`,
  pen: { 0: [98.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "spin", part: "face1", pivot: [24, 24], turns: 1, duration: 700, sfx: "none" },
    { verb: "ring", part: "mark", pivot: [24, 34.8], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150 },
  ],
};
