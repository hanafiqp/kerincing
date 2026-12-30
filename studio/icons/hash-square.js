// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hash-square", label: "Hash square", group: "Basic squares", story: "Button presses, hash wiggles", color: "#FF8F4A",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c16f43" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FF8F4A"/>
    <g data-part="mark">
    <path d="M21.8 16 Q20.52 15.84 20.35 17.12 L18.68 30.55 Q18.52 31.84 19.8 32 L19.8 32 Q21.08 32.16 21.25 30.88 L22.92 17.45 Q23.08 16.16 21.8 16 Z" fill="#ffe6d7"/>
    <path d="M28.2 16 Q26.92 15.84 26.75 17.12 L25.08 30.55 Q24.92 31.84 26.2 32 L26.2 32 Q27.48 32.16 27.65 30.88 L29.32 17.45 Q29.48 16.16 28.2 16 Z" fill="#ffe6d7"/>
    <path d="M16 20.8 Q16 22.09 17.29 22.09 L30.71 22.09 Q32 22.09 32 20.8 L32 20.8 Q32 19.51 30.71 19.51 L17.29 19.51 Q16 19.51 16 20.8 Z" fill="#ffe6d7"/>
    <path d="M15.6 27.2 Q15.6 28.49 16.89 28.49 L30.31 28.49 Q31.6 28.49 31.6 27.2 L31.6 27.2 Q31.6 25.91 30.31 25.91 L16.89 25.91 Q15.6 25.91 15.6 27.2 Z" fill="#ffe6d7"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M21.8 16 Q20.52 15.84 20.35 17.12 L18.68 30.55 Q18.52 31.84 19.8 32 L19.8 32 Q21.08 32.16 21.25 30.88 L22.92 17.45 Q23.08 16.16 21.8 16 Z"/>
    <path class="ko" d="M28.2 16 Q26.92 15.84 26.75 17.12 L25.08 30.55 Q24.92 31.84 26.2 32 L26.2 32 Q27.48 32.16 27.65 30.88 L29.32 17.45 Q29.48 16.16 28.2 16 Z"/>
    <path class="ko" d="M16 20.8 Q16 22.09 17.29 22.09 L30.71 22.09 Q32 22.09 32 20.8 L32 20.8 Q32 19.51 30.71 19.51 L17.29 19.51 Q16 19.51 16 20.8 Z"/>
    <path class="ko" d="M15.6 27.2 Q15.6 28.49 16.89 28.49 L30.31 28.49 Q31.6 28.49 31.6 27.2 L31.6 27.2 Q31.6 25.91 30.31 25.91 L16.89 25.91 Q15.6 25.91 15.6 27.2 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M21.8 16 L19.8 32 M28.2 16 L26.2 32 M16 20.8 L32 20.8 M15.6 27.2 L31.6 27.2"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 9, cycles: 3, tone: "none", style: "rattle", sfx: "hash", delay: 150 },
  ],
};
