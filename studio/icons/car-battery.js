// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "car-battery", label: "Car battery", group: "Car parts", story: "Gives a jump start", color: "#FF5263", accent: "#7C8DB5",
  body: "plastic", size: 3,
  glass: { front: ["box"], back: ["posts"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="posts">
    <path class="sh" d="M11 5 H16 A2 2 0 0 1 18 7 V11 A2 2 0 0 1 16 13 H11 A2 2 0 0 1 9 11 V7 A2 2 0 0 1 11 5 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M11 5 H16 A2 2 0 0 1 18 7 V11 A2 2 0 0 1 16 13 H11 A2 2 0 0 1 9 11 V7 A2 2 0 0 1 11 5 Z" fill="#7C8DB5"/>
    <path class="sh" d="M32 5 H37 A2 2 0 0 1 39 7 V11 A2 2 0 0 1 37 13 H32 A2 2 0 0 1 30 11 V7 A2 2 0 0 1 32 5 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M32 5 H37 A2 2 0 0 1 39 7 V11 A2 2 0 0 1 37 13 H32 A2 2 0 0 1 30 11 V7 A2 2 0 0 1 32 5 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="box">
    <path class="sh" d="M8 12 H40 A4 4 0 0 1 44 16 V38 A4 4 0 0 1 40 42 H8 A4 4 0 0 1 4 38 V16 A4 4 0 0 1 8 12 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M8 12 H40 A4 4 0 0 1 44 16 V38 A4 4 0 0 1 40 42 H8 A4 4 0 0 1 4 38 V16 A4 4 0 0 1 8 12 Z" fill="#FF5263"/>
    <path d="M10 27 L18 27 M30 27 L38 27 M34 23 L34 31" fill="none" stroke="#fff" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="posts">
    <path class="gap" d="M11 5 H16 A2 2 0 0 1 18 7 V11 A2 2 0 0 1 16 13 H11 A2 2 0 0 1 9 11 V7 A2 2 0 0 1 11 5 Z"/>
    <path d="M11 5 H16 A2 2 0 0 1 18 7 V11 A2 2 0 0 1 16 13 H11 A2 2 0 0 1 9 11 V7 A2 2 0 0 1 11 5 Z"/>
    <path class="gap" d="M32 5 H37 A2 2 0 0 1 39 7 V11 A2 2 0 0 1 37 13 H32 A2 2 0 0 1 30 11 V7 A2 2 0 0 1 32 5 Z"/>
    <path d="M32 5 H37 A2 2 0 0 1 39 7 V11 A2 2 0 0 1 37 13 H32 A2 2 0 0 1 30 11 V7 A2 2 0 0 1 32 5 Z"/>
    </g>
    <g data-part="box">
    <path class="gap" d="M8 12 H40 A4 4 0 0 1 44 16 V38 A4 4 0 0 1 40 42 H8 A4 4 0 0 1 4 38 V16 A4 4 0 0 1 8 12 Z"/>
    <path d="M8 12 H40 A4 4 0 0 1 44 16 V38 A4 4 0 0 1 40 42 H8 A4 4 0 0 1 4 38 V16 A4 4 0 0 1 8 12 Z"/>
    <path class="ko" d="M10 27.15 Q10 29.05 11.9 29.05 L16.1 29.05 Q18 29.05 18 27.15 L18 26.85 Q18 24.95 16.1 24.95 L11.9 24.95 Q10 24.95 10 26.85 Z"/>
    <path class="ko" d="M30 27.15 Q30 29.05 31.9 29.05 L36.1 29.05 Q38 29.05 38 27.15 L38 26.85 Q38 24.95 36.1 24.95 L31.9 24.95 Q30 24.95 30 26.85 Z"/>
    <path class="ko" d="M33.85 23 Q31.95 23 31.95 24.9 L31.95 29.1 Q31.95 31 33.85 31 L34.15 31 Q36.05 31 36.05 29.1 L36.05 24.9 Q36.05 23 34.15 23 Z"/>
    </g>`,
  line: `
    <g data-part="posts">
    <path class="s ac" d="M11 5 H16 A2 2 0 0 1 18 7 V11 A2 2 0 0 1 16 13 H11 A2 2 0 0 1 9 11 V7 A2 2 0 0 1 11 5 Z"/>
    <path class="s ac" d="M32 5 H37 A2 2 0 0 1 39 7 V11 A2 2 0 0 1 37 13 H32 A2 2 0 0 1 30 11 V7 A2 2 0 0 1 32 5 Z"/>
    </g>
    <g data-part="box">
    <path class="s" d="M8 12 H40 A4 4 0 0 1 44 16 V38 A4 4 0 0 1 40 42 H8 A4 4 0 0 1 4 38 V16 A4 4 0 0 1 8 12 Z"/>
    <path d="M10 27 L18 27 M30 27 L38 27 M34 23 L34 31"/>
    </g>`,
  pen: { 2: [39.8, 7.4] },
  parts: { posts: null, box: null },
  motion: [
    { verb: "pop", part: "posts", scale: 1.14, sfx: "zap" },
    { verb: "press", part: "box", depth: 1.4, sfx: "none" },
  ],
};
