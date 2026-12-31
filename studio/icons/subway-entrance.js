// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "subway-entrance", label: "Subway entrance", group: "Street", story: "Down to the trains", color: "#4A90FF", accent: "#FF5263",
  body: "metal", size: 5,
  glass: { front: ["stairs"], back: ["sign", "rail"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="sign">
    <path class="sh" d="M15.6 11 A8.4 8.4 0 1 0 32.4 11 A8.4 8.4 0 1 0 15.6 11 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M15.6 11 A8.4 8.4 0 1 0 32.4 11 A8.4 8.4 0 1 0 15.6 11 Z" fill="#FF5263"/>
    <path d="M20.6 14.4 L20.6 8 L24 12 L27.4 8 L27.4 14.4" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="stairs">
    <path class="sh" d="M4 24 H13 V29 H20 V34 H27 V39 H44 V44.4 H4 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M4 24 H13 V29 H20 V34 H27 V39 H44 V44.4 H4 Z" fill="#4A90FF"/>
    </g>
    <g data-part="rail">
    <path class="sh" d="M16.91 23.18 Q16.14 24.8 17.76 25.58 L37.74 35.14 Q39.55 36 41.55 36 L42.2 36 Q44 36 44 34.2 L44 33.77 Q44 32 42.23 32 L42.23 32 Q40.45 32 38.85 31.23 L19.49 21.97 Q17.86 21.2 17.09 22.82 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M16.91 23.18 Q16.14 24.8 17.76 25.58 L37.74 35.14 Q39.55 36 41.55 36 L42.2 36 Q44 36 44 34.2 L44 33.77 Q44 32 42.23 32 L42.23 32 Q40.45 32 38.85 31.23 L19.49 21.97 Q17.86 21.2 17.09 22.82 Z" fill="#7C8DB5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="sign">
    <path class="gap" d="M15.6 11 A8.4 8.4 0 1 0 32.4 11 A8.4 8.4 0 1 0 15.6 11 Z"/>
    <path d="M15.6 11 A8.4 8.4 0 1 0 32.4 11 A8.4 8.4 0 1 0 15.6 11 Z"/>
    <path class="ko" d="M20.71 14.4 Q22 14.4 22 13.11 L22 12.62 Q22 11.82 22.52 12.43 L23.48 13.56 Q24 14.17 24.52 13.56 L25.48 12.43 Q26 11.82 26 12.62 L26 13.11 Q26 14.4 27.29 14.4 L27.5 14.4 Q28.8 14.4 28.8 13.1 L28.8 4.98 Q28.8 4.18 28.29 4.79 L24.52 9.22 Q24 9.83 23.48 9.22 L19.71 4.79 Q19.2 4.18 19.2 4.98 L19.2 13.1 Q19.2 14.4 20.5 14.4 Z"/>
    </g>
    <g data-part="stairs">
    <path class="gap" d="M4 24 H13 V29 H20 V34 H27 V39 H44 V44.4 H4 Z"/>
    <path d="M4 24 H13 V29 H20 V34 H27 V39 H44 V44.4 H4 Z"/>
    </g>
    <g data-part="rail">
    <path class="gap" d="M16.91 23.18 Q16.14 24.8 17.76 25.58 L37.74 35.14 Q39.55 36 41.55 36 L42.2 36 Q44 36 44 34.2 L44 33.77 Q44 32 42.23 32 L42.23 32 Q40.45 32 38.85 31.23 L19.49 21.97 Q17.86 21.2 17.09 22.82 Z"/>
    <path d="M16.91 23.18 Q16.14 24.8 17.76 25.58 L37.74 35.14 Q39.55 36 41.55 36 L42.2 36 Q44 36 44 34.2 L44 33.77 Q44 32 42.23 32 L42.23 32 Q40.45 32 38.85 31.23 L19.49 21.97 Q17.86 21.2 17.09 22.82 Z"/>
    </g>`,
  line: `
    <g data-part="sign">
    <path class="s ac" d="M15.6 11 A8.4 8.4 0 1 0 32.4 11 A8.4 8.4 0 1 0 15.6 11 Z"/>
    <path d="M20.6 14.4 L20.6 8 L24 12 L27.4 8 L27.4 14.4"/>
    </g>
    <g data-part="stairs">
    <path class="s" d="M4 24 H13 V29 H20 V34 H27 V39 H44 V44.4 H4 Z"/>
    </g>
    <g data-part="rail">
    <path class="s ac" d="M16.91 23.18 Q16.14 24.8 17.76 25.58 L37.74 35.14 Q39.55 36 41.55 36 L42.2 36 Q44 36 44 34.2 L44 33.77 Q44 32 42.23 32 L42.23 32 Q40.45 32 38.85 31.23 L19.49 21.97 Q17.86 21.2 17.09 22.82 Z"/>
    </g>`,
  pen: { 2: [45.8, 7.4], 3: "M17 23 L38.2 33.14 Q40 34 42 34 L44 34" },
  parts: { sign: null, stairs: null, rail: null },
  motion: [
    { verb: "pop", part: "sign", scale: 1.12, sfx: "train" },
  ],
};
