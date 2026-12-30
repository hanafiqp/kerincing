// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "flag-square", label: "Flag square", group: "Basic squares", story: "Button presses, flag waves", color: "#FF5263",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c14256" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FF5263"/>
    <g data-part="mark">
    <path d="M17.8 15.6 Q16.57 15.6 16.57 16.82 L16.57 31.57 Q16.57 32.8 17.8 32.8 L17.8 32.8 Q19.03 32.8 19.03 31.57 L19.03 16.82 Q19.03 15.6 17.8 15.6 Z" fill="#ffd9dd"/>
    <path d="M17.4 15.4 C20.8 13.6 23.6 14.8 26 16 C28.4 17.2 30.4 17.2 32.2 16.4 V26.4 C30 27.6 27.6 27.2 25.2 26 C22.8 24.8 20 24.4 17.4 26 Z" fill="#ffd9dd"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M17.8 15.6 Q16.57 15.6 16.57 16.82 L16.57 31.57 Q16.57 32.8 17.8 32.8 L17.8 32.8 Q19.03 32.8 19.03 31.57 L19.03 16.82 Q19.03 15.6 17.8 15.6 Z"/>
    <path class="ko" d="M17.4 15.4 C20.8 13.6 23.6 14.8 26 16 C28.4 17.2 30.4 17.2 32.2 16.4 V26.4 C30 27.6 27.6 27.2 25.2 26 C22.8 24.8 20 24.4 17.4 26 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M17.4 15.4 C20.8 13.6 23.6 14.8 26 16 C28.4 17.2 30.4 17.2 32.2 16.4 V26.4 C30 27.6 27.6 27.2 25.2 26 C22.8 24.8 20 24.4 17.4 26 Z"/>
    <path d="M17.8 15.6 L17.8 32.8"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 9, cycles: 3, tone: "none", sfx: "flap", delay: 150 },
  ],
};
