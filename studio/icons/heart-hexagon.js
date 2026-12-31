// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "heart-hexagon", label: "Heart hexagon", group: "Hexagon & road signs", story: "Nut turns, heart beats", color: "#FF5C93",
  body: "metal", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z" fill="#c14979" transform="translate(0 1.7)"/>
    <path d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z" fill="#FF5C93"/>
    <g data-part="mark">
    <path d="M24 34.43 C18.32 30.42 12.3 25.74 12.3 20.39 C12.3 13.36 20.99 12.03 24 18.38 C27.01 12.03 35.7 13.36 35.7 20.39 C35.7 25.74 29.68 30.42 24 34.43 Z" fill="#ffdbe7"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z"/>
    <g data-part="mark">
    <path class="ko" d="M24 34.43 C18.32 30.42 12.3 25.74 12.3 20.39 C12.3 13.36 20.99 12.03 24 18.38 C27.01 12.03 35.7 13.36 35.7 20.39 C35.7 25.74 29.68 30.42 24 34.43 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M24 34.43 C18.32 30.42 12.3 25.74 12.3 20.39 C12.3 13.36 20.99 12.03 24 18.38 C27.01 12.03 35.7 13.36 35.7 20.39 C35.7 25.74 29.68 30.42 24 34.43 Z"/>
    </g>
    </g>`,
  pen: { 0: [98.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "spin", part: "face1", pivot: [24, 24], turns: 1, duration: 700, sfx: "none" },
    { verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150 },
  ],
};
