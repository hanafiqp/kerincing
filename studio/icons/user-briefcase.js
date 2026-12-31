// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "user-briefcase", label: "User briefcase", group: "User roles", story: "Head turns, clasp snaps", color: "#12B5CB", accent: "#FF8F4A",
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
    <path class="sh" d="M27.7 34.6 A8.7 8.7 0 1 0 45.1 34.6 A8.7 8.7 0 1 0 27.7 34.6 Z" fill="#c16f43" transform="translate(0 1.1)"/>
    <path d="M27.7 34.6 A8.7 8.7 0 1 0 45.1 34.6 A8.7 8.7 0 1 0 27.7 34.6 Z" fill="#FF8F4A"/>
    <path d="M35.17 32 Q35.48 32 35.48 31.69 L35.48 31.69 Q35.48 31.38 35.79 31.38 L37.01 31.38 Q37.32 31.38 37.32 31.69 L37.32 31.69 Q37.32 32 37.63 32 L38.1 32 Q38.88 32 38.88 31.22 L38.88 30.62 Q38.88 29.82 38.08 29.82 L34.72 29.82 Q33.92 29.82 33.92 30.62 L33.92 31.22 Q33.92 32 34.7 32 Z" fill="#fff"/>
    <path d="M33.1 32.2 H39.7 A1.3 1.3 0 0 1 41 33.5 V37.5 A1.3 1.3 0 0 1 39.7 38.8 H33.1 A1.3 1.3 0 0 1 31.8 37.5 V33.5 A1.3 1.3 0 0 1 33.1 32.2 Z M39 35.4 Q39 34.62 38.22 34.62 L34.58 34.62 Q33.8 34.62 33.8 35.4 L33.8 35.4 Q33.8 36.18 34.58 36.18 L38.22 36.18 Q39 36.18 39 35.4 Z" fill="#fff"/>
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
    <path class="ko" d="M35.17 32 Q35.48 32 35.48 31.69 L35.48 31.69 Q35.48 31.38 35.79 31.38 L37.01 31.38 Q37.32 31.38 37.32 31.69 L37.32 31.69 Q37.32 32 37.63 32 L38.1 32 Q38.88 32 38.88 31.22 L38.88 30.62 Q38.88 29.82 38.08 29.82 L34.72 29.82 Q33.92 29.82 33.92 30.62 L33.92 31.22 Q33.92 32 34.7 32 Z"/>
    <path class="ko" d="M33.1 32.2 H39.7 A1.3 1.3 0 0 1 41 33.5 V37.5 A1.3 1.3 0 0 1 39.7 38.8 H33.1 A1.3 1.3 0 0 1 31.8 37.5 V33.5 A1.3 1.3 0 0 1 33.1 32.2 Z M39 35.4 Q39 34.62 38.22 34.62 L34.58 34.62 Q33.8 34.62 33.8 35.4 L33.8 35.4 Q33.8 36.18 34.58 36.18 L38.22 36.18 Q39 36.18 39 35.4 Z"/>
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
    <path class="s lt" d="M33.1 32.2 H39.7 A1.3 1.3 0 0 1 41 33.5 V37.5 A1.3 1.3 0 0 1 39.7 38.8 H33.1 A1.3 1.3 0 0 1 31.8 37.5 V33.5 A1.3 1.3 0 0 1 33.1 32.2 Z"/>
    <path d="M34.7 32 L34.7 30.6 L38.1 30.6 L38.1 32 M33.8 35.4 L39 35.4"/>
    </g>`,
  pen: { 0: [26.6, 6.3], 2: [46.4, 6.2] },
  parts: { body: null, head: null, mark: null },
  motion: [
    { verb: "ring", part: "head", pivot: [21, 24], amp: 9, cycles: 1, tone: "none", sfx: "rustle" },
    { part: "mark", verb: "press", depth: 1.8, sfx: "clasp", delay: 150 },
  ],
};
