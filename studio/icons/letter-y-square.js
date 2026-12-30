// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "letter-y-square", label: "Letter y square", group: "Letters", story: "Button presses, letter chimes", color: "#5B7CFF",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#4861c9" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#5B7CFF"/>
    <g data-part="mark">
    <path d="M18.2 16.4 Q16.84 17.39 17.83 18.75 L23.53 26.61 Q24 27.26 24.47 26.61 L30.17 18.75 Q31.16 17.39 29.8 16.4 L29.8 16.4 Q28.44 15.41 27.45 16.77 L24.47 20.89 Q24 21.54 23.53 20.89 L20.55 16.77 Q19.56 15.41 18.2 16.4 Z" fill="#dbe2ff"/>
    <path d="M24 24 Q22.32 24 22.32 25.68 L22.32 29.92 Q22.32 31.6 24 31.6 L24 31.6 Q25.68 31.6 25.68 29.92 L25.68 25.68 Q25.68 24 24 24 Z" fill="#dbe2ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18.2 16.4 Q16.84 17.39 17.83 18.75 L23.53 26.61 Q24 27.26 24.47 26.61 L30.17 18.75 Q31.16 17.39 29.8 16.4 L29.8 16.4 Q28.44 15.41 27.45 16.77 L24.47 20.89 Q24 21.54 23.53 20.89 L20.55 16.77 Q19.56 15.41 18.2 16.4 Z"/>
    <path class="ko" d="M24 24 Q22.32 24 22.32 25.68 L22.32 29.92 Q22.32 31.6 24 31.6 L24 31.6 Q25.68 31.6 25.68 29.92 L25.68 25.68 Q25.68 24 24 24 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M18.2 16.4 L24 24.4 L29.8 16.4 M24 24 L24 31.6"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2 },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 1, tone: "bell", pitch: 2033, delay: 150 },
  ],
};
