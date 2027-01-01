// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "rainbow-flag", label: "Rainbow flag", group: "Gender & unity", story: "Love is love", color: "#FF5263", accent: "#FFBE2E",
  body: "cloth", size: 0.6,
  glass: { front: ["red", "sky"], back: ["pole"], top: ["sun"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="pole">
    <path class="sh" d="M4.8 4 A2.2 2.2 0 0 1 9.2 4 L9.2 45 A2.2 2.2 0 0 1 4.8 45 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M4.8 4 A2.2 2.2 0 0 1 9.2 4 L9.2 45 A2.2 2.2 0 0 1 4.8 45 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="red">
    <path class="sh" d="M9 5 C18 1 28 11 44 6 V13 C28 18 18 8 9 12 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M9 5 C18 1 28 11 44 6 V13 C28 18 18 8 9 12 Z" fill="#FF5263"/>
    </g>
    <g data-part="sun">
    <path class="sh" d="M9 13 C18 9 28 19 44 14 V21 C28 26 18 16 9 20 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M9 13 C18 9 28 19 44 14 V21 C28 26 18 16 9 20 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="sky">
    <path class="sh" d="M9 21 C18 17 28 27 44 22 V29 C28 34 18 24 9 28 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M9 21 C18 17 28 27 44 22 V29 C28 34 18 24 9 28 Z" fill="#4A90FF"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="pole">
    <path class="gap" d="M4.8 4 A2.2 2.2 0 0 1 9.2 4 L9.2 45 A2.2 2.2 0 0 1 4.8 45 Z"/>
    <path d="M4.8 4 A2.2 2.2 0 0 1 9.2 4 L9.2 45 A2.2 2.2 0 0 1 4.8 45 Z"/>
    </g>
    <g data-part="red">
    <path class="gap" d="M9 5 C18 1 28 11 44 6 V13 C28 18 18 8 9 12 Z"/>
    <path d="M9 5 C18 1 28 11 44 6 V13 C28 18 18 8 9 12 Z"/>
    </g>
    <g data-part="sun">
    <path class="gap" d="M9 13 C18 9 28 19 44 14 V21 C28 26 18 16 9 20 Z"/>
    <path d="M9 13 C18 9 28 19 44 14 V21 C28 26 18 16 9 20 Z"/>
    </g>
    <g data-part="sky">
    <path class="gap" d="M9 21 C18 17 28 27 44 22 V29 C28 34 18 24 9 28 Z"/>
    <path d="M9 21 C18 17 28 27 44 22 V29 C28 34 18 24 9 28 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="pole">
    <path class="s ac" d="M4.8 4 A2.2 2.2 0 0 1 9.2 4 L9.2 45 A2.2 2.2 0 0 1 4.8 45 Z"/>
    </g>
    <g data-part="red">
    <path class="s" d="M9 5 C18 1 28 11 44 6 V13 C28 18 18 8 9 12 Z"/>
    </g>
    <g data-part="sun">
    <path class="s ac" d="M9 13 C18 9 28 19 44 14 V21 C28 26 18 16 9 20 Z"/>
    </g>
    <g data-part="sky">
    <path class="s ac" d="M9 21 C18 17 28 27 44 22 V29 C28 34 18 24 9 28 Z"/>
    </g>
    </g>`,
  pen: { 0: "M7 3.3 L7 45.7", 1: "M9.8 8.02 L12.07 7.73 Q13.55 7.53 15.05 7.64 Q16.54 7.75 18.01 8.07 L24.99 9.63 Q27.38 10.16 29.8 10.5 L29.9 10.51 Q32.22 10.84 34.57 10.85 Q36.91 10.86 39.22 10.5 L43.28 9.89", 2: "M9.8 16.02 L12.07 15.73 Q13.55 15.53 15.05 15.64 Q16.54 15.75 18.01 16.07 L24.99 17.63 Q27.38 18.16 29.8 18.5 L29.9 18.51 Q32.22 18.84 34.57 18.85 Q36.91 18.86 39.22 18.5 L43.28 17.89", 3: "M9.8 24.02 L12.07 23.73 Q13.55 23.53 15.05 23.64 Q16.54 23.75 18.01 24.07 L24.99 25.63 Q27.38 26.16 29.8 26.5 L29.9 26.51 Q32.22 26.84 34.57 26.85 Q36.91 26.86 39.22 26.5 L43.28 25.89" },
  parts: { all: null, pole: "all", red: "all", sun: "all", sky: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [7, 24], amp: 6, cycles: 2, tone: "none", sfx: "flap" },
  ],
};
