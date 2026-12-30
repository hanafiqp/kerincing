// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "number-4-square", label: "Number 4 square", group: "Basic numbers", story: "Button presses, number chimes", color: "#FFAE1F",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c18623" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FFAE1F"/>
    <g data-part="mark">
    <path d="M26.6 31.8 Q28.18 31.8 28.18 30.23 L28.18 18.38 Q28.18 16.8 26.6 16.8 L26.6 16.8 Q25.03 16.8 25.03 18.38 L25.03 30.23 Q25.03 31.8 26.6 31.8 Z" fill="#ffedce"/>
    <path d="M26.6 16.8 Q25.33 15.87 24.4 17.14 L18.46 25.2 Q17.53 26.47 18.8 27.4 L18.8 27.4 Q20.07 28.33 21 27.06 L26.94 19 Q27.87 17.73 26.6 16.8 Z" fill="#ffedce"/>
    <path d="M18.8 27.4 Q18.8 28.97 20.38 28.97 L28.43 28.97 Q30 28.97 30 27.4 L30 27.4 Q30 25.82 28.43 25.82 L20.38 25.82 Q18.8 25.82 18.8 27.4 Z" fill="#ffedce"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M26.6 31.8 Q28.18 31.8 28.18 30.23 L28.18 18.38 Q28.18 16.8 26.6 16.8 L26.6 16.8 Q25.03 16.8 25.03 18.38 L25.03 30.23 Q25.03 31.8 26.6 31.8 Z"/>
    <path class="ko" d="M26.6 16.8 Q25.33 15.87 24.4 17.14 L18.46 25.2 Q17.53 26.47 18.8 27.4 L18.8 27.4 Q20.07 28.33 21 27.06 L26.94 19 Q27.87 17.73 26.6 16.8 Z"/>
    <path class="ko" d="M18.8 27.4 Q18.8 28.97 20.38 28.97 L28.43 28.97 Q30 28.97 30 27.4 L30 27.4 Q30 25.82 28.43 25.82 L20.38 25.82 Q18.8 25.82 18.8 27.4 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M26.6 31.8 L26.6 16.8 M26.6 16.8 L18.8 27.4 M18.8 27.4 L30 27.4"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 1, tone: "bell", pitch: 784, delay: 150 },
  ],
};
