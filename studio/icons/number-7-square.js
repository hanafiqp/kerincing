// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "number-7-square", label: "Number 7 square", group: "Basic numbers", story: "Button presses, number chimes", color: "#FF6FA5",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c15787" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FF6FA5"/>
    <g data-part="mark">
    <path d="M19.2 16.6 Q19.2 18.18 20.77 18.18 L25.82 18.18 Q26.62 18.18 26.3 18.91 L21.77 29.53 Q21.15 30.98 22.6 31.6 L22.6 31.6 Q24.05 32.22 24.67 30.77 L31.07 15.76 Q31.38 15.03 30.58 15.03 L20.77 15.03 Q19.2 15.03 19.2 16.6 Z" fill="#ffdfeb"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M19.2 16.6 Q19.2 18.18 20.77 18.18 L25.82 18.18 Q26.62 18.18 26.3 18.91 L21.77 29.53 Q21.15 30.98 22.6 31.6 L22.6 31.6 Q24.05 32.22 24.67 30.77 L31.07 15.76 Q31.38 15.03 30.58 15.03 L20.77 15.03 Q19.2 15.03 19.2 16.6 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M19.2 16.6 L29 16.6 L22.6 31.6"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 1, tone: "bell", pitch: 1047, delay: 150 },
  ],
};
