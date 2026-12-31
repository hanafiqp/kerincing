// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "user-home", label: "User home", group: "User roles", story: "Head turns, house hops", color: "#12B5CB", accent: "#FF8F4A",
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
    <path d="M35.71 30.48 Q36.4 29.9 37.09 30.48 L40.72 33.58 Q41.1 33.9 40.63 34.06 L40.09 34.24 Q39.9 34.3 39.9 34.5 L39.9 37.6 Q39.9 38.6 38.9 38.6 L33.9 38.6 Q32.9 38.6 32.9 37.6 L32.9 34.5 Q32.9 34.3 32.71 34.24 L32.17 34.06 Q31.7 33.9 32.08 33.58 Z M35.35 38.6 Q35.35 38.6 35.35 38.6 L37.45 38.6 Q37.45 38.6 37.45 38.6 L37.45 36.3 Q37.45 35.5 36.65 35.5 L36.15 35.5 Q35.35 35.5 35.35 36.3 Z" fill="#fff"/>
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
    <path class="ko" d="M35.71 30.48 Q36.4 29.9 37.09 30.48 L40.72 33.58 Q41.1 33.9 40.63 34.06 L40.09 34.24 Q39.9 34.3 39.9 34.5 L39.9 37.6 Q39.9 38.6 38.9 38.6 L33.9 38.6 Q32.9 38.6 32.9 37.6 L32.9 34.5 Q32.9 34.3 32.71 34.24 L32.17 34.06 Q31.7 33.9 32.08 33.58 Z M35.35 38.6 Q35.35 38.6 35.35 38.6 L37.45 38.6 Q37.45 38.6 37.45 38.6 L37.45 36.3 Q37.45 35.5 36.65 35.5 L36.15 35.5 Q35.35 35.5 35.35 36.3 Z"/>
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
    <path class="s lt" d="M35.71 30.48 Q36.4 29.9 37.09 30.48 L40.72 33.58 Q41.1 33.9 40.63 34.06 L40.09 34.24 Q39.9 34.3 39.9 34.5 L39.9 37.6 Q39.9 38.6 38.9 38.6 L33.9 38.6 Q32.9 38.6 32.9 37.6 L32.9 34.5 Q32.9 34.3 32.71 34.24 L32.17 34.06 Q31.7 33.9 32.08 33.58 Z"/>
    <path class="s" d="M35.35 38.6 Q35.35 38.6 35.35 38.6 L37.45 38.6 Q37.45 38.6 37.45 38.6 L37.45 36.3 Q37.45 35.5 36.65 35.5 L36.15 35.5 Q35.35 35.5 35.35 36.3 Z"/>
    </g>`,
  pen: { 0: [26.6, 6.3], 2: [46.4, 6.2] },
  parts: { body: null, head: null, mark: null },
  motion: [
    { verb: "ring", part: "head", pivot: [21, 24], amp: 9, cycles: 1, tone: "none", sfx: "rustle" },
    { part: "mark", verb: "pop", scale: 1.3, sfx: "knock", origin: "50% 100%", delay: 150 },
  ],
};
