// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cufflinks", label: "Cufflinks", group: "Jewelry & extras", story: "Click, and dressed", color: "#4A90FF", accent: "#A3B1CC",
  body: "metal", size: 0.1,
  glass: { front: ["heads"], back: ["posts"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="posts">
    <path class="sh" d="M13 20 H15 A2 2 0 0 1 17 22 V38 A2 2 0 0 1 15 40 H13 A2 2 0 0 1 11 38 V22 A2 2 0 0 1 13 20 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M13 20 H15 A2 2 0 0 1 17 22 V38 A2 2 0 0 1 15 40 H13 A2 2 0 0 1 11 38 V22 A2 2 0 0 1 13 20 Z" fill="#A3B1CC"/>
    <path class="sh" d="M33 20 H35 A2 2 0 0 1 37 22 V38 A2 2 0 0 1 35 40 H33 A2 2 0 0 1 31 38 V22 A2 2 0 0 1 33 20 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M33 20 H35 A2 2 0 0 1 37 22 V38 A2 2 0 0 1 35 40 H33 A2 2 0 0 1 31 38 V22 A2 2 0 0 1 33 20 Z" fill="#A3B1CC"/>
    <path class="sh" d="M8.6 37 H19.4 A2.6 2.6 0 0 1 22 39.6 V40.8 A2.6 2.6 0 0 1 19.4 43.4 H8.6 A2.6 2.6 0 0 1 6 40.8 V39.6 A2.6 2.6 0 0 1 8.6 37 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M8.6 37 H19.4 A2.6 2.6 0 0 1 22 39.6 V40.8 A2.6 2.6 0 0 1 19.4 43.4 H8.6 A2.6 2.6 0 0 1 6 40.8 V39.6 A2.6 2.6 0 0 1 8.6 37 Z" fill="#A3B1CC"/>
    <path class="sh" d="M28.6 37 H39.4 A2.6 2.6 0 0 1 42 39.6 V40.8 A2.6 2.6 0 0 1 39.4 43.4 H28.6 A2.6 2.6 0 0 1 26 40.8 V39.6 A2.6 2.6 0 0 1 28.6 37 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M28.6 37 H39.4 A2.6 2.6 0 0 1 42 39.6 V40.8 A2.6 2.6 0 0 1 39.4 43.4 H28.6 A2.6 2.6 0 0 1 26 40.8 V39.6 A2.6 2.6 0 0 1 28.6 37 Z" fill="#A3B1CC"/>
    </g>
    <g data-part="heads">
    <path class="sh" d="M9 5 H18 A5 5 0 0 1 23 10 V19 A5 5 0 0 1 18 24 H9 A5 5 0 0 1 4 19 V10 A5 5 0 0 1 9 5 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M9 5 H18 A5 5 0 0 1 23 10 V19 A5 5 0 0 1 18 24 H9 A5 5 0 0 1 4 19 V10 A5 5 0 0 1 9 5 Z" fill="#4A90FF"/>
    <path class="sh" d="M30 5 H39 A5 5 0 0 1 44 10 V19 A5 5 0 0 1 39 24 H30 A5 5 0 0 1 25 19 V10 A5 5 0 0 1 30 5 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M30 5 H39 A5 5 0 0 1 44 10 V19 A5 5 0 0 1 39 24 H30 A5 5 0 0 1 25 19 V10 A5 5 0 0 1 30 5 Z" fill="#4A90FF"/>
    <path d="M9 19 L18 10 M30 19 L39 10" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="posts">
    <path class="gap" d="M13 20 H15 A2 2 0 0 1 17 22 V38 A2 2 0 0 1 15 40 H13 A2 2 0 0 1 11 38 V22 A2 2 0 0 1 13 20 Z"/>
    <path d="M13 20 H15 A2 2 0 0 1 17 22 V38 A2 2 0 0 1 15 40 H13 A2 2 0 0 1 11 38 V22 A2 2 0 0 1 13 20 Z"/>
    <path class="gap" d="M33 20 H35 A2 2 0 0 1 37 22 V38 A2 2 0 0 1 35 40 H33 A2 2 0 0 1 31 38 V22 A2 2 0 0 1 33 20 Z"/>
    <path d="M33 20 H35 A2 2 0 0 1 37 22 V38 A2 2 0 0 1 35 40 H33 A2 2 0 0 1 31 38 V22 A2 2 0 0 1 33 20 Z"/>
    <path class="gap" d="M8.6 37 H19.4 A2.6 2.6 0 0 1 22 39.6 V40.8 A2.6 2.6 0 0 1 19.4 43.4 H8.6 A2.6 2.6 0 0 1 6 40.8 V39.6 A2.6 2.6 0 0 1 8.6 37 Z"/>
    <path d="M8.6 37 H19.4 A2.6 2.6 0 0 1 22 39.6 V40.8 A2.6 2.6 0 0 1 19.4 43.4 H8.6 A2.6 2.6 0 0 1 6 40.8 V39.6 A2.6 2.6 0 0 1 8.6 37 Z"/>
    <path class="gap" d="M28.6 37 H39.4 A2.6 2.6 0 0 1 42 39.6 V40.8 A2.6 2.6 0 0 1 39.4 43.4 H28.6 A2.6 2.6 0 0 1 26 40.8 V39.6 A2.6 2.6 0 0 1 28.6 37 Z"/>
    <path d="M28.6 37 H39.4 A2.6 2.6 0 0 1 42 39.6 V40.8 A2.6 2.6 0 0 1 39.4 43.4 H28.6 A2.6 2.6 0 0 1 26 40.8 V39.6 A2.6 2.6 0 0 1 28.6 37 Z"/>
    </g>
    <g data-part="heads">
    <path class="gap" d="M9 5 H18 A5 5 0 0 1 23 10 V19 A5 5 0 0 1 18 24 H9 A5 5 0 0 1 4 19 V10 A5 5 0 0 1 9 5 Z"/>
    <path d="M9 5 H18 A5 5 0 0 1 23 10 V19 A5 5 0 0 1 18 24 H9 A5 5 0 0 1 4 19 V10 A5 5 0 0 1 9 5 Z"/>
    <path class="gap" d="M30 5 H39 A5 5 0 0 1 44 10 V19 A5 5 0 0 1 39 24 H30 A5 5 0 0 1 25 19 V10 A5 5 0 0 1 30 5 Z"/>
    <path d="M30 5 H39 A5 5 0 0 1 44 10 V19 A5 5 0 0 1 39 24 H30 A5 5 0 0 1 25 19 V10 A5 5 0 0 1 30 5 Z"/>
    <path class="ko" d="M9.08 19.08 Q10.15 20.15 11.21 19.08 L18.08 12.21 Q19.15 11.15 18.08 10.08 L17.92 9.92 Q16.85 8.85 15.79 9.92 L8.92 16.79 Q7.85 17.85 8.92 18.92 Z"/>
    <path class="ko" d="M30.08 19.08 Q31.15 20.15 32.21 19.08 L39.08 12.21 Q40.15 11.15 39.08 10.08 L38.92 9.92 Q37.85 8.85 36.79 9.92 L29.92 16.79 Q28.85 17.85 29.92 18.92 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="posts">
    <path class="s ac" d="M13 20 H15 A2 2 0 0 1 17 22 V38 A2 2 0 0 1 15 40 H13 A2 2 0 0 1 11 38 V22 A2 2 0 0 1 13 20 Z"/>
    <path class="s ac" d="M33 20 H35 A2 2 0 0 1 37 22 V38 A2 2 0 0 1 35 40 H33 A2 2 0 0 1 31 38 V22 A2 2 0 0 1 33 20 Z"/>
    <path class="s ac" d="M8.6 37 H19.4 A2.6 2.6 0 0 1 22 39.6 V40.8 A2.6 2.6 0 0 1 19.4 43.4 H8.6 A2.6 2.6 0 0 1 6 40.8 V39.6 A2.6 2.6 0 0 1 8.6 37 Z"/>
    <path class="s ac" d="M28.6 37 H39.4 A2.6 2.6 0 0 1 42 39.6 V40.8 A2.6 2.6 0 0 1 39.4 43.4 H28.6 A2.6 2.6 0 0 1 26 40.8 V39.6 A2.6 2.6 0 0 1 28.6 37 Z"/>
    </g>
    <g data-part="heads">
    <path class="s" d="M9 5 H18 A5 5 0 0 1 23 10 V19 A5 5 0 0 1 18 24 H9 A5 5 0 0 1 4 19 V10 A5 5 0 0 1 9 5 Z"/>
    <path class="s" d="M30 5 H39 A5 5 0 0 1 44 10 V19 A5 5 0 0 1 39 24 H30 A5 5 0 0 1 25 19 V10 A5 5 0 0 1 30 5 Z"/>
    <path d="M9 19 L18 10 M30 19 L39 10"/>
    </g>
    </g>`,
  pen: { 0: "M14 21.3 L14 38.7", 1: "M34 21.3 L34 38.7", 4: [3.8, 6.2], 5: [14.6, 6.2] },
  parts: { all: null, posts: "all", heads: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2.4, sfx: "clasp" },
  ],
};
