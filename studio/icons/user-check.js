// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "user-check", label: "User check", group: "Users", story: "Head turns, check lands", color: "#12B5CB", accent: "#2FC274",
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
    <path class="sh" d="M27.7 34.6 A8.7 8.7 0 1 0 45.1 34.6 A8.7 8.7 0 1 0 27.7 34.6 Z" fill="#279562" transform="translate(0 1.1)"/>
    <path d="M27.7 34.6 A8.7 8.7 0 1 0 45.1 34.6 A8.7 8.7 0 1 0 27.7 34.6 Z" fill="#2FC274"/>
    <path d="M31.47 35.93 A1.45 1.45 0 0 1 33.53 33.87 L36.13 36.47 A1.45 1.45 0 0 1 34.07 38.53 Z" fill="#fff"/>
    <path d="M36.17 38.48 A1.45 1.45 0 0 1 34.03 36.52 L39.23 30.82 A1.45 1.45 0 0 1 41.37 32.78 Z" fill="#fff"/>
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
    <path class="ko" d="M31.47 35.93 A1.45 1.45 0 0 1 33.53 33.87 L36.13 36.47 A1.45 1.45 0 0 1 34.07 38.53 Z"/>
    <path class="ko" d="M36.17 38.48 A1.45 1.45 0 0 1 34.03 36.52 L39.23 30.82 A1.45 1.45 0 0 1 41.37 32.78 Z"/>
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
    <path d="M32.5 34.9 L35.1 37.5 L40.3 31.8"/>
    </g>`,
  pen: { 0: [26.6, 6.3], 2: [46.4, 5.6] },
  parts: { body: null, head: null, mark: null },
  motion: [
    { verb: "ring", part: "head", pivot: [21, 24], amp: 9, cycles: 1, tone: "none", sfx: "rustle" },
    { verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150 },
  ],
};
