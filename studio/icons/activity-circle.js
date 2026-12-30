// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "activity-circle", label: "Activity circle", group: "Basic circles", story: "Button swells, pulse beats", color: "#FF5263",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c14256" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FF5263"/>
    <g data-part="mark">
    <path d="M14.13 25.05 Q14.13 26.55 15.63 26.55 L19.01 26.55 Q19.81 26.55 20.08 25.8 L21.53 21.74 Q21.8 20.98 22.04 21.75 L26.3 35.47 Q26.54 36.23 26.84 35.49 L30.17 27.3 Q30.47 26.55 31.27 26.55 L32.37 26.55 Q33.87 26.55 33.87 25.05 L33.87 25.05 Q33.87 23.55 32.37 23.55 L29.25 23.55 Q28.45 23.55 28.15 24.29 L27.22 26.57 Q26.92 27.31 26.68 26.54 L22.24 12.24 Q22 11.48 21.73 12.23 L17.96 22.79 Q17.69 23.55 16.89 23.55 L15.63 23.55 Q14.13 23.55 14.13 25.05 Z" fill="#ffd9dd"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M14.13 25.05 Q14.13 26.55 15.63 26.55 L19.01 26.55 Q19.81 26.55 20.08 25.8 L21.53 21.74 Q21.8 20.98 22.04 21.75 L26.3 35.47 Q26.54 36.23 26.84 35.49 L30.17 27.3 Q30.47 26.55 31.27 26.55 L32.37 26.55 Q33.87 26.55 33.87 25.05 L33.87 25.05 Q33.87 23.55 32.37 23.55 L29.25 23.55 Q28.45 23.55 28.15 24.29 L27.22 26.57 Q26.92 27.31 26.68 26.54 L22.24 12.24 Q22 11.48 21.73 12.23 L17.96 22.79 Q17.69 23.55 16.89 23.55 L15.63 23.55 Q14.13 23.55 14.13 25.05 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M14.13 25.05 L18.75 25.05 L21.9 16.23 L26.73 31.77 L29.46 25.05 L33.87 25.05"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "pop", scale: 1.2, beats: 2, gap: 180, sfx: "heartbeat", delay: 150 },
  ],
};
