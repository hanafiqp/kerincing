// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "user-phone", label: "User phone", group: "User roles", story: "Head turns, phone rings", color: "#12B5CB", accent: "#2FC274",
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
    <path d="M33.65 30.43 H34.55 A.86 .86 0 0 1 35.37 31.05 L35.75 32.45 A.86 .86 0 0 1 35.5 33.31 L34.81 33.91 A5.59 5.59 0 0 0 37.09 36.19 L37.69 35.5 A.86 .86 0 0 1 38.55 35.25 L39.95 35.63 A.86 .86 0 0 1 40.57 36.45 V37.35 A1.42 1.42 0 0 1 39.07 38.77 C35.33 38.51 32.49 35.67 32.23 31.93 A1.42 1.42 0 0 1 33.65 30.43 Z" fill="#fff"/>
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
    <path class="ko" d="M33.65 30.43 H34.55 A.86 .86 0 0 1 35.37 31.05 L35.75 32.45 A.86 .86 0 0 1 35.5 33.31 L34.81 33.91 A5.59 5.59 0 0 0 37.09 36.19 L37.69 35.5 A.86 .86 0 0 1 38.55 35.25 L39.95 35.63 A.86 .86 0 0 1 40.57 36.45 V37.35 A1.42 1.42 0 0 1 39.07 38.77 C35.33 38.51 32.49 35.67 32.23 31.93 A1.42 1.42 0 0 1 33.65 30.43 Z"/>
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
    <path class="s lt" d="M33.65 30.43 H34.55 A.86 .86 0 0 1 35.37 31.05 L35.75 32.45 A.86 .86 0 0 1 35.5 33.31 L34.81 33.91 A5.59 5.59 0 0 0 37.09 36.19 L37.69 35.5 A.86 .86 0 0 1 38.55 35.25 L39.95 35.63 A.86 .86 0 0 1 40.57 36.45 V37.35 A1.42 1.42 0 0 1 39.07 38.77 C35.33 38.51 32.49 35.67 32.23 31.93 A1.42 1.42 0 0 1 33.65 30.43 Z"/>
    </g>`,
  pen: { 0: [26.6, 6.3], 2: [45.8, 6.2] },
  parts: { body: null, head: null, mark: null },
  motion: [
    { verb: "ring", part: "head", pivot: [21, 24], amp: 9, cycles: 1, tone: "none", sfx: "rustle" },
    { part: "mark", verb: "ring", pivot: [36.4, 34.6], amp: 14, cycles: 3, tone: "none", style: "rattle", sfx: "phone-ring", delay: 150 },
  ],
};
