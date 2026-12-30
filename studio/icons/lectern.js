// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "lectern", label: "Lectern", group: "School & office", story: "Clears its throat", color: "#C98A3A", accent: "#7C8DB5",
  body: "wood", size: 2,
  glass: { front: ["desk"], back: ["mic"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="mic">
    <path class="sh" d="M24.2 12 Q26 12 26 10.2 L26 10.12 Q26 8.24 27.68 7.39 L29.28 6.59 Q30.89 5.79 30.09 4.18 L29.91 3.82 Q29.11 2.21 27.5 3.02 L23.79 4.87 Q22 5.76 22 7.76 L22 10.2 Q22 12 23.8 12 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M24.2 12 Q26 12 26 10.2 L26 10.12 Q26 8.24 27.68 7.39 L29.28 6.59 Q30.89 5.79 30.09 4.18 L29.91 3.82 Q29.11 2.21 27.5 3.02 L23.79 4.87 Q22 5.76 22 7.76 L22 10.2 Q22 12 23.8 12 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="desk">
    <path class="sh" d="M5 12 H43 L38 24 H10 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M5 12 H43 L38 24 H10 Z" fill="#C98A3A"/>
    <path class="sh" d="M17 24 H31 V38 H17 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M17 24 H31 V38 H17 Z" fill="#C98A3A"/>
    <path class="sh" d="M11.4 37 H36.6 A2.4 2.4 0 0 1 39 39.4 V42 A2.4 2.4 0 0 1 36.6 44.4 H11.4 A2.4 2.4 0 0 1 9 42 V39.4 A2.4 2.4 0 0 1 11.4 37 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M11.4 37 H36.6 A2.4 2.4 0 0 1 39 39.4 V42 A2.4 2.4 0 0 1 36.6 44.4 H11.4 A2.4 2.4 0 0 1 9 42 V39.4 A2.4 2.4 0 0 1 11.4 37 Z" fill="#C98A3A"/>
    <path d="M15 18 L33 18" fill="none" stroke="#996b37" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="mic">
    <path class="gap" d="M24.2 12 Q26 12 26 10.2 L26 10.12 Q26 8.24 27.68 7.39 L29.28 6.59 Q30.89 5.79 30.09 4.18 L29.91 3.82 Q29.11 2.21 27.5 3.02 L23.79 4.87 Q22 5.76 22 7.76 L22 10.2 Q22 12 23.8 12 Z"/>
    <path d="M24.2 12 Q26 12 26 10.2 L26 10.12 Q26 8.24 27.68 7.39 L29.28 6.59 Q30.89 5.79 30.09 4.18 L29.91 3.82 Q29.11 2.21 27.5 3.02 L23.79 4.87 Q22 5.76 22 7.76 L22 10.2 Q22 12 23.8 12 Z"/>
    </g>
    <g data-part="desk">
    <path class="gap" d="M5 12 H43 L38 24 H10 Z"/>
    <path d="M5 12 H43 L38 24 H10 Z"/>
    <path class="gap" d="M17 24 H31 V38 H17 Z"/>
    <path d="M17 24 H31 V38 H17 Z"/>
    <path class="gap" d="M11.4 37 H36.6 A2.4 2.4 0 0 1 39 39.4 V42 A2.4 2.4 0 0 1 36.6 44.4 H11.4 A2.4 2.4 0 0 1 9 42 V39.4 A2.4 2.4 0 0 1 11.4 37 Z"/>
    <path d="M11.4 37 H36.6 A2.4 2.4 0 0 1 39 39.4 V42 A2.4 2.4 0 0 1 36.6 44.4 H11.4 A2.4 2.4 0 0 1 9 42 V39.4 A2.4 2.4 0 0 1 11.4 37 Z"/>
    <path class="ko" d="M15 18.1 Q15 19.4 16.3 19.4 L31.7 19.4 Q33 19.4 33 18.1 L33 17.9 Q33 16.6 31.7 16.6 L16.3 16.6 Q15 16.6 15 17.9 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="mic">
    <path class="s ac" d="M24.2 12 Q26 12 26 10.2 L26 10.12 Q26 8.24 27.68 7.39 L29.28 6.59 Q30.89 5.79 30.09 4.18 L29.91 3.82 Q29.11 2.21 27.5 3.02 L23.79 4.87 Q22 5.76 22 7.76 L22 10.2 Q22 12 23.8 12 Z"/>
    </g>
    <g data-part="desk">
    <path class="s" d="M5 12 H43 L38 24 H10 Z"/>
    <path class="s" d="M17 24 H31 V38 H17 Z"/>
    <path class="s" d="M11.4 37 H36.6 A2.4 2.4 0 0 1 39 39.4 V42 A2.4 2.4 0 0 1 36.6 44.4 H11.4 A2.4 2.4 0 0 1 9 42 V39.4 A2.4 2.4 0 0 1 11.4 37 Z"/>
    <path d="M15 18 L33 18"/>
    </g>
    </g>`,
  pen: { 0: "M24 12 L24 9.5 Q24 7 26.24 5.88 L30 4", 1: [29.6, 6.6], 2: [19.4, 5.6], 3: "M10.3 40.7 L37.7 40.7" },
  parts: { all: null, mic: "all", desk: "all" },
  motion: [
    { verb: "press", part: "all", depth: 1.6, sfx: "reed" },
  ],
};
