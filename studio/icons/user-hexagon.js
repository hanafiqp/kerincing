// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "user-hexagon", label: "User hexagon", group: "Hexagon & road signs", story: "Nut turns, face nods", color: "#20C997",
  body: "metal", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z" fill="#1c9a7c" transform="translate(0 1.7)"/>
    <path d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z" fill="#20C997"/>
    <g data-part="mark">
    <path d="M14.42 33.88 V32.38 A7.18 7.18 0 0 1 21.61 25.8 H26.39 A7.18 7.18 0 0 1 33.58 32.38 V33.88 Z" fill="#cef3e8"/>
    <g data-part="face">
    <path d="M19.06 18.91 A4.94 4.94 0 1 0 28.94 18.91 A4.94 4.94 0 1 0 19.06 18.91 Z" fill="#cef3e8"/>
    </g>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z"/>
    <g data-part="mark">
    <path class="ko" d="M14.42 33.88 V32.38 A7.18 7.18 0 0 1 21.61 25.8 H26.39 A7.18 7.18 0 0 1 33.58 32.38 V33.88 Z"/>
    <g data-part="face">
    <path class="ko" d="M19.06 18.91 A4.94 4.94 0 1 0 28.94 18.91 A4.94 4.94 0 1 0 19.06 18.91 Z"/>
    </g>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M14.42 33.88 V32.38 A7.18 7.18 0 0 1 21.61 25.8 H26.39 A7.18 7.18 0 0 1 33.58 32.38 V33.88 Z"/>
    <g data-part="face">
    <path class="s lt" d="M19.06 18.91 A4.94 4.94 0 1 0 28.94 18.91 A4.94 4.94 0 1 0 19.06 18.91 Z"/>
    </g>
    </g>
    </g>`,
  pen: { 0: [98.6, 7.4] },
  parts: { face1: null, mark: "face1", face: "mark" },
  motion: [
    { verb: "spin", part: "face1", pivot: [24, 24], turns: 1, duration: 700, sfx: "none" },
    { verb: "ring", part: "face", pivot: [24, 24], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
