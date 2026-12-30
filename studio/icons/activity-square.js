// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "activity-square", label: "Activity square", group: "Basic squares", story: "Button presses, pulse beats", color: "#FF5263",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c14256" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FF5263"/>
    <g data-part="mark">
    <path d="M14.6 25 Q14.6 26.5 16.1 26.5 L19.26 26.5 Q20.06 26.5 20.33 25.75 L21.63 22.11 Q21.9 21.35 22.14 22.12 L26.17 35.1 Q26.41 35.86 26.71 35.12 L29.91 27.25 Q30.21 26.5 31.01 26.5 L31.89 26.5 Q33.4 26.5 33.4 25 L33.4 25 Q33.4 23.5 31.89 23.5 L28.99 23.5 Q28.19 23.5 27.89 24.24 L27.09 26.2 Q26.79 26.94 26.55 26.17 L22.34 12.61 Q22.1 11.85 21.83 12.6 L18.21 22.74 Q17.94 23.5 17.14 23.5 L16.1 23.5 Q14.6 23.5 14.6 25 Z" fill="#ffd9dd"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M14.6 25 Q14.6 26.5 16.1 26.5 L19.26 26.5 Q20.06 26.5 20.33 25.75 L21.63 22.11 Q21.9 21.35 22.14 22.12 L26.17 35.1 Q26.41 35.86 26.71 35.12 L29.91 27.25 Q30.21 26.5 31.01 26.5 L31.89 26.5 Q33.4 26.5 33.4 25 L33.4 25 Q33.4 23.5 31.89 23.5 L28.99 23.5 Q28.19 23.5 27.89 24.24 L27.09 26.2 Q26.79 26.94 26.55 26.17 L22.34 12.61 Q22.1 11.85 21.83 12.6 L18.21 22.74 Q17.94 23.5 17.14 23.5 L16.1 23.5 Q14.6 23.5 14.6 25 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M14.6 25 L19 25 L22 16.6 L26.6 31.4 L29.2 25 L33.4 25"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "pop", scale: 1.2, beats: 2, gap: 180, sfx: "heartbeat", delay: 150 },
  ],
};
