// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "file-bell", label: "File bell", group: "File types & states", story: "Page lifts, bell rings", color: "#4D8BF5", accent: "#FFC83D",
  body: "paper", size: 0.9,
  glass: { front: ["mark"], back: ["page"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z" fill="#3d6cc2" transform="translate(0 1.6)"/>
    <path d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z" fill="#4D8BF5"/>
    <path d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z" fill="#d8e5fd"/>
    <g data-part="mark">
    <path class="sh" d="M26.1 34.6 A8.7 8.7 0 1 0 43.5 34.6 A8.7 8.7 0 1 0 26.1 34.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M26.1 34.6 A8.7 8.7 0 1 0 43.5 34.6 A8.7 8.7 0 1 0 26.1 34.6 Z" fill="#FFC83D"/>
    <path d="M31.99 35.93 V33.63 A2.81 2.81 0 0 1 37.61 33.63 V35.93 L38.52 37 A.51 .51 0 0 1 38.14 37.84 H31.46 A.51 .51 0 0 1 31.08 37 Z" fill="#fff"/>
    <path d="M33.63 38.73 H35.97 A1.17 1.17 0 0 1 33.63 38.73 Z" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="page">
    <path d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z"/>
    <path class="ko" d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z"/>
    <g data-part="mark">
    <path class="gap" d="M26.1 34.6 A8.7 8.7 0 1 0 43.5 34.6 A8.7 8.7 0 1 0 26.1 34.6 Z"/>
    <path d="M26.1 34.6 A8.7 8.7 0 1 0 43.5 34.6 A8.7 8.7 0 1 0 26.1 34.6 Z"/>
    <path class="ko" d="M31.99 35.93 V33.63 A2.81 2.81 0 0 1 37.61 33.63 V35.93 L38.52 37 A.51 .51 0 0 1 38.14 37.84 H31.46 A.51 .51 0 0 1 31.08 37 Z"/>
    <path class="ko" d="M33.63 38.73 H35.97 A1.17 1.17 0 0 1 33.63 38.73 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z"/>
    <path class="s lt" d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z"/>
    <g data-part="mark">
    <circle class="s ac" cx="34.8" cy="34.6" r="8.7"/>
    <path class="s lt" d="M31.99 35.93 V33.63 A2.81 2.81 0 0 1 37.61 33.63 V35.93 L38.52 37 A.51 .51 0 0 1 38.14 37.84 H31.46 A.51 .51 0 0 1 31.08 37 Z"/>
    <path class="s lt" d="M33.63 38.73 H35.97 A1.17 1.17 0 0 1 33.63 38.73 Z"/>
    </g>
    </g>`,
  pen: { 0: [0.8, 7.4] },
  parts: { page: null, mark: "page" },
  motion: [
    { verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle" },
    { part: "mark", verb: "ring", pivot: [34.8, 34.6], amp: 18, cycles: 3, tone: "none", sfx: "bike-bell", delay: 150 },
  ],
};
