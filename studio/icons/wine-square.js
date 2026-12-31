// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "wine-square", label: "Wine square", group: "Things on a square", story: "Button presses, glass clinks", color: "#FF5263",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c14256" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FF5263"/>
    <g data-part="mark">
    <path d="M24 24.74 Q23.02 24.74 23.02 25.72 L23.02 30.46 Q23.02 31.44 24 31.44 L24 31.44 Q24.98 31.44 24.98 30.46 L24.98 25.72 Q24.98 24.74 24 24.74 Z" fill="#ffd9dd"/>
    <path d="M20.28 31.81 Q20.28 32.79 21.26 32.79 L26.74 32.79 Q27.72 32.79 27.72 31.81 L27.72 31.81 Q27.72 30.83 26.74 30.83 L21.26 30.83 Q20.28 30.83 20.28 31.81 Z" fill="#ffd9dd"/>
    <path d="M18.61 15.44 H29.39 C30.32 22.14 27.91 25.3 24 25.3 C20.09 25.3 17.68 22.14 18.61 15.44 Z" fill="#ffd9dd"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M24 24.74 Q23.02 24.74 23.02 25.72 L23.02 30.46 Q23.02 31.44 24 31.44 L24 31.44 Q24.98 31.44 24.98 30.46 L24.98 25.72 Q24.98 24.74 24 24.74 Z"/>
    <path class="ko" d="M20.28 31.81 Q20.28 32.79 21.26 32.79 L26.74 32.79 Q27.72 32.79 27.72 31.81 L27.72 31.81 Q27.72 30.83 26.74 30.83 L21.26 30.83 Q20.28 30.83 20.28 31.81 Z"/>
    <path class="ko" d="M18.61 15.44 H29.39 C30.32 22.14 27.91 25.3 24 25.3 C20.09 25.3 17.68 22.14 18.61 15.44 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M18.61 15.44 H29.39 C30.32 22.14 27.91 25.3 24 25.3 C20.09 25.3 17.68 22.14 18.61 15.44 Z"/>
    <path d="M24 24.74 L24 31.44 M20.28 31.81 L27.72 31.81"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 2, tone: "none", sfx: "clink", delay: 150 },
  ],
};
