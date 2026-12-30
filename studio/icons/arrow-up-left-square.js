// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arrow-up-left-square", label: "Arrow up left square", group: "Basic squares", story: "Button presses, arrow darts", color: "#FF5263",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c14256" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FF5263"/>
    <g data-part="mark">
    <path d="M29.45 29.45 Q30.69 28.21 29.45 26.98 L21.56 19.08 Q20.32 17.84 19.08 19.08 L19.08 19.08 Q17.84 20.32 19.08 21.56 L26.98 29.45 Q28.21 30.69 29.45 29.45 Z" fill="#ffd9dd"/>
    <path d="M18.82 28.12 Q20.57 28.12 20.57 26.37 L20.57 21.37 Q20.57 20.57 21.37 20.57 L26.37 20.57 Q28.12 20.57 28.12 18.82 L28.12 18.82 Q28.12 17.07 26.37 17.07 L17.87 17.07 Q17.07 17.07 17.07 17.87 L17.07 26.37 Q17.07 28.12 18.82 28.12 Z" fill="#ffd9dd"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M29.45 29.45 Q30.69 28.21 29.45 26.98 L21.56 19.08 Q20.32 17.84 19.08 19.08 L19.08 19.08 Q17.84 20.32 19.08 21.56 L26.98 29.45 Q28.21 30.69 29.45 29.45 Z"/>
    <path class="ko" d="M18.82 28.12 Q20.57 28.12 20.57 26.37 L20.57 21.37 Q20.57 20.57 21.37 20.57 L26.37 20.57 Q28.12 20.57 28.12 18.82 L28.12 18.82 Q28.12 17.07 26.37 17.07 L17.87 17.07 Q17.07 17.07 17.07 17.87 L17.07 26.37 Q17.07 28.12 18.82 28.12 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M29.45 29.45 L19.08 19.08 M18.82 28.12 L18.82 18.82 L28.12 18.82"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [-3.5, -3.5], hold: 70, sfx: "rise", delay: 150 },
  ],
};
