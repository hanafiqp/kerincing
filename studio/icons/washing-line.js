// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "washing-line", label: "Washing line", group: "Home & furniture", story: "Clothes flap", color: "#4A90FF", accent: "#FF8A3D",
  body: "cloth", size: 1,
  glass: { front: ["shirt"], back: ["line", "sock"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="line">
    <path class="sh" d="M3.35 8.19 Q2.86 9.92 4.59 10.41 L8.29 11.46 Q13.72 13 19.37 13 L28.63 13 Q34.28 13 39.71 11.46 L43.41 10.41 Q45.14 9.92 44.65 8.19 L44.55 7.81 Q44.06 6.08 42.32 6.57 L38.89 7.54 Q33.72 9 28.35 9 L19.65 9 Q14.28 9 9.11 7.54 L5.68 6.57 Q3.94 6.08 3.45 7.81 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M3.35 8.19 Q2.86 9.92 4.59 10.41 L8.29 11.46 Q13.72 13 19.37 13 L28.63 13 Q34.28 13 39.71 11.46 L43.41 10.41 Q45.14 9.92 44.65 8.19 L44.55 7.81 Q44.06 6.08 42.32 6.57 L38.89 7.54 Q33.72 9 28.35 9 L19.65 9 Q14.28 9 9.11 7.54 L5.68 6.57 Q3.94 6.08 3.45 7.81 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="shirt">
    <path class="sh" d="M8 13 L15 11 C16 14 20 14 21 11 L28 13 L31 21 L26 23 V41 H10 V23 L5 21 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M8 13 L15 11 C16 14 20 14 21 11 L28 13 L31 21 L26 23 V41 H10 V23 L5 21 Z" fill="#4A90FF"/>
    </g>
    <g data-part="sock">
    <path class="sh" d="M34 13 H42 V31 C42 38 33 42 28.6 38 C27 35 32 33 34 29 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M34 13 H42 V31 C42 38 33 42 28.6 38 C27 35 32 33 34 29 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="line">
    <path class="gap" d="M3.35 8.19 Q2.86 9.92 4.59 10.41 L8.29 11.46 Q13.72 13 19.37 13 L28.63 13 Q34.28 13 39.71 11.46 L43.41 10.41 Q45.14 9.92 44.65 8.19 L44.55 7.81 Q44.06 6.08 42.32 6.57 L38.89 7.54 Q33.72 9 28.35 9 L19.65 9 Q14.28 9 9.11 7.54 L5.68 6.57 Q3.94 6.08 3.45 7.81 Z"/>
    <path d="M3.35 8.19 Q2.86 9.92 4.59 10.41 L8.29 11.46 Q13.72 13 19.37 13 L28.63 13 Q34.28 13 39.71 11.46 L43.41 10.41 Q45.14 9.92 44.65 8.19 L44.55 7.81 Q44.06 6.08 42.32 6.57 L38.89 7.54 Q33.72 9 28.35 9 L19.65 9 Q14.28 9 9.11 7.54 L5.68 6.57 Q3.94 6.08 3.45 7.81 Z"/>
    </g>
    <g data-part="shirt">
    <path class="gap" d="M8 13 L15 11 C16 14 20 14 21 11 L28 13 L31 21 L26 23 V41 H10 V23 L5 21 Z"/>
    <path d="M8 13 L15 11 C16 14 20 14 21 11 L28 13 L31 21 L26 23 V41 H10 V23 L5 21 Z"/>
    </g>
    <g data-part="sock">
    <path class="gap" d="M34 13 H42 V31 C42 38 33 42 28.6 38 C27 35 32 33 34 29 Z"/>
    <path d="M34 13 H42 V31 C42 38 33 42 28.6 38 C27 35 32 33 34 29 Z"/>
    </g>`,
  line: `
    <g data-part="line">
    <path class="s ac" d="M3.35 8.19 Q2.86 9.92 4.59 10.41 L8.29 11.46 Q13.72 13 19.37 13 L28.63 13 Q34.28 13 39.71 11.46 L43.41 10.41 Q45.14 9.92 44.65 8.19 L44.55 7.81 Q44.06 6.08 42.32 6.57 L38.89 7.54 Q33.72 9 28.35 9 L19.65 9 Q14.28 9 9.11 7.54 L5.68 6.57 Q3.94 6.08 3.45 7.81 Z"/>
    </g>
    <g data-part="shirt">
    <path class="s" d="M8 13 L15 11 C16 14 20 14 21 11 L28 13 L31 21 L26 23 V41 H10 V23 L5 21 Z"/>
    </g>
    <g data-part="sock">
    <path class="s ac" d="M34 13 H42 V31 C42 38 33 42 28.6 38 C27 35 32 33 34 29 Z"/>
    </g>`,
  pen: { 0: "M3.4 8 L8.7 9.5 Q14 11 19.51 11 L28.49 11 Q34 11 39.3 9.5 L44.6 8", 1: [38.6, 7.1], 2: "M38 14.3 L38 27.34 Q38 29.18 37.51 30.95 L37.21 32.01 Q37.01 32.71 36.54 33.28 Q36.07 33.84 35.46 34.24 L35.34 34.31 Q34.62 34.78 33.77 34.99 L29.38 36.09" },
  parts: { line: null, shirt: null, sock: null },
  motion: [
    { verb: "ring", part: "shirt", pivot: [18, 11], amp: 7, cycles: 2, tone: "none", sfx: "wind" },
    { verb: "ring", part: "sock", pivot: [38, 12], amp: 10, cycles: 2, tone: "none", sfx: "none", delay: 90 },
  ],
};
