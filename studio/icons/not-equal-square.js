// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "not-equal-square", label: "Not equal square", group: "Signs on a square", story: "Button presses, bars clash", color: "#FF5263",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c14256" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FF5263"/>
    <g data-part="mark">
    <path d="M17.12 20.84 Q17.12 22.06 18.34 22.06 L29.66 22.06 Q30.88 22.06 30.88 20.84 L30.88 20.84 Q30.88 19.61 29.66 19.61 L18.34 19.61 Q17.12 19.61 17.12 20.84 Z" fill="#ffd9dd"/>
    <path d="M17.12 27.16 Q17.12 28.39 18.34 28.39 L29.66 28.39 Q30.88 28.39 30.88 27.16 L30.88 27.16 Q30.88 25.94 29.66 25.94 L18.34 25.94 Q17.12 25.94 17.12 27.16 Z" fill="#ffd9dd"/>
    <path d="M27.16 16.19 Q26.03 15.73 25.57 16.86 L20.16 30.22 Q19.7 31.35 20.84 31.81 L20.84 31.81 Q21.97 32.27 22.43 31.14 L27.84 17.78 Q28.3 16.65 27.16 16.19 Z" fill="#ffd9dd"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M17.12 20.84 Q17.12 22.06 18.34 22.06 L29.66 22.06 Q30.88 22.06 30.88 20.84 L30.88 20.84 Q30.88 19.61 29.66 19.61 L18.34 19.61 Q17.12 19.61 17.12 20.84 Z"/>
    <path class="ko" d="M17.12 27.16 Q17.12 28.39 18.34 28.39 L29.66 28.39 Q30.88 28.39 30.88 27.16 L30.88 27.16 Q30.88 25.94 29.66 25.94 L18.34 25.94 Q17.12 25.94 17.12 27.16 Z"/>
    <path class="ko" d="M27.16 16.19 Q26.03 15.73 25.57 16.86 L20.16 30.22 Q19.7 31.35 20.84 31.81 L20.84 31.81 Q21.97 32.27 22.43 31.14 L27.84 17.78 Q28.3 16.65 27.16 16.19 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M17.12 20.84 L30.88 20.84 M17.12 27.16 L30.88 27.16 M27.16 16.19 L20.84 31.81"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 14, cycles: 2, tone: "none", sfx: "clash", delay: 150 },
  ],
};
