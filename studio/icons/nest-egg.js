// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "nest-egg", label: "Nest egg", group: "Money matters", story: "For when you are old", color: "#FFBE2E", accent: "#A9683A",
  body: "stone", size: 0.6,
  glass: { front: ["nest"], back: ["egg"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="egg">
    <path class="sh" d="M24 5 C31 5 36 15 36 23 C36 31 31 35 24 35 C17 35 12 31 12 23 C12 15 17 5 24 5 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M24 5 C31 5 36 15 36 23 C36 31 31 35 24 35 C17 35 12 31 12 23 C12 15 17 5 24 5 Z" fill="#FFBE2E"/>
    <path d="M27.26 16.54 L22.08 15.78 L21.12 19.04 L26.88 20.96 L25.92 24.42 L20.74 23.46 M24 13.66 L24 26.34" fill="none" stroke="#fff" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="nest">
    <path class="sh" d="M3 27 C10 31 16 32.6 24 32.6 C32 32.6 38 31 45 27 C45 37.6 37 44.6 24 44.6 C11 44.6 3 37.6 3 27 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M3 27 C10 31 16 32.6 24 32.6 C32 32.6 38 31 45 27 C45 37.6 37 44.6 24 44.6 C11 44.6 3 37.6 3 27 Z" fill="#A9683A"/>
    <path d="M11 35 L18 38 M22 40 L30 38 M33 36.4 L39 33.4" fill="none" stroke="#FFE3B0" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="egg">
    <path class="gap" d="M24 5 C31 5 36 15 36 23 C36 31 31 35 24 35 C17 35 12 31 12 23 C12 15 17 5 24 5 Z"/>
    <path d="M24 5 C31 5 36 15 36 23 C36 31 31 35 24 35 C17 35 12 31 12 23 C12 15 17 5 24 5 Z"/>
    <path class="ko" d="M27.28 16.43 Q27.49 14.99 26.06 14.78 L21.75 14.14 Q20.96 14.03 20.74 14.79 L19.42 19.28 Q19.19 20.05 19.95 20.3 L24.66 21.87 Q24.97 21.97 24.88 22.3 L24.88 22.3 Q24.79 22.62 24.47 22.55 L22.45 22.18 Q21.02 21.92 20.76 23.34 L20.71 23.57 Q20.45 25 21.88 25.26 L26.26 26.07 Q27.05 26.22 27.26 25.45 L28.57 20.72 Q28.79 19.95 28.03 19.69 L23.3 18.12 Q23.05 18.03 23.12 17.78 L23.12 17.78 Q23.2 17.52 23.46 17.56 L25.6 17.88 Q27.03 18.09 27.25 16.66 Z"/>
    <path class="ko" d="M23.88 13.66 Q22.43 13.66 22.43 15.11 L22.43 24.89 Q22.43 26.34 23.88 26.34 L24.12 26.34 Q25.57 26.34 25.57 24.89 L25.57 15.11 Q25.57 13.66 24.12 13.66 Z"/>
    </g>
    <g data-part="nest">
    <path class="gap" d="M3 27 C10 31 16 32.6 24 32.6 C32 32.6 38 31 45 27 C45 37.6 37 44.6 24 44.6 C11 44.6 3 37.6 3 27 Z"/>
    <path d="M3 27 C10 31 16 32.6 24 32.6 C32 32.6 38 31 45 27 C45 37.6 37 44.6 24 44.6 C11 44.6 3 37.6 3 27 Z"/>
    <path class="ko" d="M10.96 35.1 Q10.45 36.29 11.64 36.8 L16.25 38.78 Q17.45 39.29 17.96 38.1 L18.04 37.9 Q18.55 36.71 17.36 36.2 L12.75 34.22 Q11.55 33.71 11.04 34.9 Z"/>
    <path class="ko" d="M22.03 40.1 Q22.34 41.36 23.6 41.05 L29.08 39.68 Q30.34 39.36 30.03 38.1 L29.97 37.9 Q29.66 36.64 28.4 36.95 L22.92 38.32 Q21.66 38.64 21.97 39.9 Z"/>
    <path class="ko" d="M33.05 36.49 Q33.63 37.66 34.79 37.07 L38.47 35.24 Q39.63 34.66 39.05 33.49 L38.95 33.31 Q38.37 32.14 37.21 32.73 L33.53 34.56 Q32.37 35.14 32.95 36.31 Z"/>
    </g>`,
  line: `
    <g data-part="egg">
    <path class="s" d="M24 5 C31 5 36 15 36 23 C36 31 31 35 24 35 C17 35 12 31 12 23 C12 15 17 5 24 5 Z"/>
    <path d="M27.26 16.54 L22.08 15.78 L21.12 19.04 L26.88 20.96 L25.92 24.42 L20.74 23.46 M24 13.66 L24 26.34"/>
    </g>
    <g data-part="nest">
    <path class="s ac" d="M3 27 C10 31 16 32.6 24 32.6 C32 32.6 38 31 45 27 C45 37.6 37 44.6 24 44.6 C11 44.6 3 37.6 3 27 Z"/>
    <path d="M11 35 L18 38 M22 40 L30 38 M33 36.4 L39 33.4"/>
    </g>`,
  pen: { 0: [9.2, 6.3], 2: [45.8, 7.3] },
  parts: { egg: null, nest: null },
  motion: [
    { verb: "ring", part: "egg", pivot: [24, 36], amp: 6, cycles: 2, tone: "none", sfx: "coin" },
  ],
};
