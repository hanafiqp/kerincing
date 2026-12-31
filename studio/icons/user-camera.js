// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "user-camera", label: "User camera", group: "User roles", story: "Head turns, shutter snaps", color: "#12B5CB", accent: "#9B6BFF",
  body: "creature", size: 0.8,
  glass: { front: ["mark"], back: ["body", "head"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="body">
    <path class="sh" d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z" fill="#118ba3" transform="translate(0 1.6)"/>
    <path d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z" fill="#12B5CB"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z" fill="#118ba3" transform="translate(0 1.6)"/>
    <path d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z" fill="#12B5CB"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M27.7 34.6 A8.7 8.7 0 1 0 45.1 34.6 A8.7 8.7 0 1 0 27.7 34.6 Z" fill="#7754c9" transform="translate(0 1.1)"/>
    <path d="M27.7 34.6 A8.7 8.7 0 1 0 45.1 34.6 A8.7 8.7 0 1 0 27.7 34.6 Z" fill="#9B6BFF"/>
    <path d="M31.8 33.05 Q31.8 32 32.85 32 L33.5 32 Q33.9 32 34.12 31.66 L34.48 31.1 Q34.8 30.6 35.4 30.6 L37.4 30.6 Q38 30.6 38.32 31.1 L38.68 31.66 Q38.9 32 39.3 32 L39.95 32 Q41 32 41 33.05 L41 37.1 Q41 38.3 39.8 38.3 L33 38.3 Q31.8 38.3 31.8 37.1 Z M34.65 35.1 A1.75 1.75 0 1 0 38.15 35.1 A1.75 1.75 0 1 0 34.65 35.1 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="body">
    <path class="gap" d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z"/>
    <path d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z"/>
    <path d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M27.7 34.6 A8.7 8.7 0 1 0 45.1 34.6 A8.7 8.7 0 1 0 27.7 34.6 Z"/>
    <path d="M27.7 34.6 A8.7 8.7 0 1 0 45.1 34.6 A8.7 8.7 0 1 0 27.7 34.6 Z"/>
    <path class="ko" d="M31.8 33.05 Q31.8 32 32.85 32 L33.5 32 Q33.9 32 34.12 31.66 L34.48 31.1 Q34.8 30.6 35.4 30.6 L37.4 30.6 Q38 30.6 38.32 31.1 L38.68 31.66 Q38.9 32 39.3 32 L39.95 32 Q41 32 41 33.05 L41 37.1 Q41 38.3 39.8 38.3 L33 38.3 Q31.8 38.3 31.8 37.1 Z M34.65 35.1 A1.75 1.75 0 1 0 38.15 35.1 A1.75 1.75 0 1 0 34.65 35.1 Z"/>
    </g>`,
  line: `
    <g data-part="body">
    <path class="s" d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="36.4" cy="34.6" r="8.7"/>
    <path class="s lt" d="M31.8 33.05 Q31.8 32 32.85 32 L33.5 32 Q33.9 32 34.12 31.66 L34.48 31.1 Q34.8 30.6 35.4 30.6 L37.4 30.6 Q38 30.6 38.32 31.1 L38.68 31.66 Q38.9 32 39.3 32 L39.95 32 Q41 32 41 33.05 L41 37.1 Q41 38.3 39.8 38.3 L33 38.3 Q31.8 38.3 31.8 37.1 Z"/>
    <path class="s" d="M34.65 35.1 A1.75 1.75 0 1 0 38.15 35.1 A1.75 1.75 0 1 0 34.65 35.1 Z"/>
    </g>`,
  pen: { 0: [26.6, 6.3], 2: [46.4, 6.2] },
  parts: { body: null, head: null, mark: null },
  motion: [
    { verb: "ring", part: "head", pivot: [21, 24], amp: 9, cycles: 1, tone: "none", sfx: "rustle" },
    { part: "mark", verb: "pop", scale: 1.3, sfx: "shutter", delay: 150 },
  ],
};
