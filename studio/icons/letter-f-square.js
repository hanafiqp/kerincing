// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "letter-f-square", label: "Letter f square", group: "Letters", story: "Button presses, letter chimes", color: "#FFAE1F",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c18623" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FFAE1F"/>
    <g data-part="mark">
    <path d="M28.8 16.4 Q28.8 14.72 27.12 14.72 L18.72 14.72 Q17.92 14.72 17.92 15.52 L17.92 29.92 Q17.92 31.6 19.6 31.6 L19.6 31.6 Q21.28 31.6 21.28 29.92 L21.28 18.88 Q21.28 18.08 22.08 18.08 L27.12 18.08 Q28.8 18.08 28.8 16.4 Z" fill="#ffedce"/>
    <path d="M19.6 23.8 Q19.6 25.48 21.28 25.48 L25.52 25.48 Q27.2 25.48 27.2 23.8 L27.2 23.8 Q27.2 22.12 25.52 22.12 L21.28 22.12 Q19.6 22.12 19.6 23.8 Z" fill="#ffedce"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M28.8 16.4 Q28.8 14.72 27.12 14.72 L18.72 14.72 Q17.92 14.72 17.92 15.52 L17.92 29.92 Q17.92 31.6 19.6 31.6 L19.6 31.6 Q21.28 31.6 21.28 29.92 L21.28 18.88 Q21.28 18.08 22.08 18.08 L27.12 18.08 Q28.8 18.08 28.8 16.4 Z"/>
    <path class="ko" d="M19.6 23.8 Q19.6 25.48 21.28 25.48 L25.52 25.48 Q27.2 25.48 27.2 23.8 L27.2 23.8 Q27.2 22.12 25.52 22.12 L21.28 22.12 Q19.6 22.12 19.6 23.8 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M28.8 16.4 L19.6 16.4 L19.6 31.6 M19.6 23.8 L27.2 23.8"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2 },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 1, tone: "bell", pitch: 554, delay: 150 },
  ],
};
