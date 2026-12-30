// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "letter-x-square", label: "Letter x square", group: "Letters", story: "Button presses, letter chimes", color: "#FFAE1F",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c18623" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FFAE1F"/>
    <g data-part="mark">
    <path d="M18.6 16.4 Q17.23 17.37 18.2 18.74 L27.06 31.2 Q28.03 32.57 29.4 31.6 L29.4 31.6 Q30.77 30.63 29.8 29.26 L20.94 16.8 Q19.97 15.43 18.6 16.4 Z" fill="#ffedce"/>
    <path d="M29.4 16.4 Q28.03 15.43 27.06 16.8 L18.2 29.26 Q17.23 30.63 18.6 31.6 L18.6 31.6 Q19.97 32.57 20.94 31.2 L29.8 18.74 Q30.77 17.37 29.4 16.4 Z" fill="#ffedce"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18.6 16.4 Q17.23 17.37 18.2 18.74 L27.06 31.2 Q28.03 32.57 29.4 31.6 L29.4 31.6 Q30.77 30.63 29.8 29.26 L20.94 16.8 Q19.97 15.43 18.6 16.4 Z"/>
    <path class="ko" d="M29.4 16.4 Q28.03 15.43 27.06 16.8 L18.2 29.26 Q17.23 30.63 18.6 31.6 L18.6 31.6 Q19.97 32.57 20.94 31.2 L29.8 18.74 Q30.77 17.37 29.4 16.4 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M18.6 16.4 L29.4 31.6 M29.4 16.4 L18.6 31.6"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2 },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 1, tone: "bell", pitch: 1919, delay: 150 },
  ],
};
