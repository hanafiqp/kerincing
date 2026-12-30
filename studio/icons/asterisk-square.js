// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "asterisk-square", label: "Asterisk square", group: "Basic squares", story: "Button presses, star twirls", color: "#FF6FA5",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c15787" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FF6FA5"/>
    <g data-part="mark">
    <path d="M24 16 Q22.25 16 22.25 17.75 L22.25 30.25 Q22.25 32 24 32 L24 32 Q25.75 32 25.75 30.25 L25.75 17.75 Q25.75 16 24 16 Z" fill="#ffdfeb"/>
    <path d="M30.93 20 Q30.05 18.48 28.54 19.36 L17.71 25.61 Q16.2 26.48 17.07 28 L17.07 28 Q17.95 29.52 19.46 28.64 L30.29 22.39 Q31.8 21.52 30.93 20 Z" fill="#ffdfeb"/>
    <path d="M30.93 28 Q31.8 26.48 30.29 25.61 L19.46 19.36 Q17.95 18.48 17.07 20 L17.07 20 Q16.2 21.52 17.71 22.39 L28.54 28.64 Q30.05 29.52 30.93 28 Z" fill="#ffdfeb"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M24 16 Q22.25 16 22.25 17.75 L22.25 30.25 Q22.25 32 24 32 L24 32 Q25.75 32 25.75 30.25 L25.75 17.75 Q25.75 16 24 16 Z"/>
    <path class="ko" d="M30.93 20 Q30.05 18.48 28.54 19.36 L17.71 25.61 Q16.2 26.48 17.07 28 L17.07 28 Q17.95 29.52 19.46 28.64 L30.29 22.39 Q31.8 21.52 30.93 20 Z"/>
    <path class="ko" d="M30.93 28 Q31.8 26.48 30.29 25.61 L19.46 19.36 Q17.95 18.48 17.07 20 L17.07 20 Q16.2 21.52 17.71 22.39 L28.54 28.64 Q30.05 29.52 30.93 28 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M24 16 L24 32 M30.93 20 L17.07 28 M30.93 28 L17.07 20"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "spin", pivot: [24, 24], turns: 1, duration: 620, sfx: "twirl", delay: 150 },
  ],
};
