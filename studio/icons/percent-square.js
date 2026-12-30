// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "percent-square", label: "Percent square", group: "Basic squares", story: "Button presses, percent tilts", color: "#9B6BFF",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#7754c9" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#9B6BFF"/>
    <g data-part="mark">
    <path d="M18 31.2 Q19.34 32.32 20.46 30.98 L30.22 19.26 Q31.34 17.92 30 16.8 L30 16.8 Q28.66 15.68 27.54 17.02 L17.78 28.74 Q16.66 30.08 18 31.2 Z" fill="#e9deff"/>
    <path d="M15.6 19.2 A3 3 0 1 0 21.6 19.2 A3 3 0 1 0 15.6 19.2 Z" fill="#e9deff"/>
    <path d="M26.4 28.8 A3 3 0 1 0 32.4 28.8 A3 3 0 1 0 26.4 28.8 Z" fill="#e9deff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18 31.2 Q19.34 32.32 20.46 30.98 L30.22 19.26 Q31.34 17.92 30 16.8 L30 16.8 Q28.66 15.68 27.54 17.02 L17.78 28.74 Q16.66 30.08 18 31.2 Z"/>
    <path class="ko" d="M15.6 19.2 A3 3 0 1 0 21.6 19.2 A3 3 0 1 0 15.6 19.2 Z"/>
    <path class="ko" d="M26.4 28.8 A3 3 0 1 0 32.4 28.8 A3 3 0 1 0 26.4 28.8 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M18 31.2 L30 16.8"/>
    <circle class="s lt" cx="18.6" cy="19.2" r="2.7"/>
    <circle class="s lt" cx="29.4" cy="28.8" r="2.7"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 14, cycles: 2, tone: "none", sfx: "percent", delay: 150 },
  ],
};
