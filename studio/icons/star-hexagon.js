// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "star-hexagon", label: "Star hexagon", group: "Hexagon & road signs", story: "Nut turns, star twirls", color: "#FFAE1F",
  body: "metal", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z" fill="#c18623" transform="translate(0 1.7)"/>
    <path d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z" fill="#FFAE1F"/>
    <g data-part="mark">
    <path d="M24 12.35 L27.6 19.64 L35.66 20.81 L29.83 26.49 L31.2 34.51 L24 30.73 L16.8 34.51 L18.17 26.49 L12.34 20.81 L20.4 19.64 Z" fill="#ffedce"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z"/>
    <g data-part="mark">
    <path class="ko" d="M24 12.35 L27.6 19.64 L35.66 20.81 L29.83 26.49 L31.2 34.51 L24 30.73 L16.8 34.51 L18.17 26.49 L12.34 20.81 L20.4 19.64 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M24 12.35 L27.6 19.64 L35.66 20.81 L29.83 26.49 L31.2 34.51 L24 30.73 L16.8 34.51 L18.17 26.49 L12.34 20.81 L20.4 19.64 Z"/>
    </g>
    </g>`,
  pen: { 0: [98.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "spin", part: "face1", pivot: [24, 24], turns: 1, duration: 700, sfx: "none" },
    { verb: "spin", part: "mark", pivot: [24, 24.6], turns: 1, duration: 700, sfx: "sparkle", delay: 150 },
  ],
};
