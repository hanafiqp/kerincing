// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mummy", label: "Mummy", group: "Tales & fantasy", story: "Two thousand years of sleep", color: "#FFE3B0", accent: "#A9683A",
  body: "creature", size: 2,
  glass: { front: ["gap"], back: ["head", "tail"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="head">
    <path class="sh" d="M24 3 C34 3 39 11 39 21 C39 34 33 45 24 45 C15 45 9 34 9 21 C9 11 14 3 24 3 Z" fill="#c1ad8f" transform="translate(0 1.6)"/>
    <path d="M24 3 C34 3 39 11 39 21 C39 34 33 45 24 45 C15 45 9 34 9 21 C9 11 14 3 24 3 Z" fill="#FFE3B0"/>
    <path d="M12 13 L34 9 M10.6 29 L37 27 M13 36.6 L34 34" fill="none" stroke="#A9683A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="gap">
    <path class="sh" d="M15 16 H33 A4 4 0 0 1 37 20 V21 A4 4 0 0 1 33 25 H15 A4 4 0 0 1 11 21 V20 A4 4 0 0 1 15 16 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M15 16 H33 A4 4 0 0 1 37 20 V21 A4 4 0 0 1 33 25 H15 A4 4 0 0 1 11 21 V20 A4 4 0 0 1 15 16 Z" fill="#A9683A"/>
    <circle cx="19" cy="20.5" r="2" fill="#FFBE2E"/>
    <circle cx="29" cy="20.5" r="2" fill="#FFBE2E"/>
    </g>
    <g data-part="tail">
    <path class="sh" d="M31.93 39.29 Q31.59 40.85 33.15 41.2 L39 42.5 Q41.92 43.15 43.47 40.58 L44.81 38.35 Q45.63 36.98 44.26 36.15 L43.74 35.85 Q42.37 35.02 41.55 36.39 L41.22 36.94 Q40.08 38.85 37.9 38.36 L33.97 37.49 Q32.41 37.15 32.07 38.71 Z" fill="#c1ad8f" transform="translate(0 1.6)"/>
    <path d="M31.93 39.29 Q31.59 40.85 33.15 41.2 L39 42.5 Q41.92 43.15 43.47 40.58 L44.81 38.35 Q45.63 36.98 44.26 36.15 L43.74 35.85 Q42.37 35.02 41.55 36.39 L41.22 36.94 Q40.08 38.85 37.9 38.36 L33.97 37.49 Q32.41 37.15 32.07 38.71 Z" fill="#FFE3B0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="head">
    <path class="gap" d="M24 3 C34 3 39 11 39 21 C39 34 33 45 24 45 C15 45 9 34 9 21 C9 11 14 3 24 3 Z"/>
    <path d="M24 3 C34 3 39 11 39 21 C39 34 33 45 24 45 C15 45 9 34 9 21 C9 11 14 3 24 3 Z"/>
    <path class="ko" d="M12.02 13.1 Q12.25 14.38 13.53 14.15 L32.97 10.61 Q34.25 10.38 34.02 9.1 L33.98 8.9 Q33.75 7.62 32.47 7.85 L13.03 11.39 Q11.75 11.62 11.98 12.9 Z"/>
    <path class="ko" d="M10.61 29.1 Q10.71 30.4 12 30.3 L35.81 28.5 Q37.11 28.4 37.01 27.1 L36.99 26.9 Q36.89 25.6 35.6 25.7 L11.79 27.5 Q10.49 27.6 10.59 28.9 Z"/>
    <path class="ko" d="M13.01 36.7 Q13.17 37.99 14.46 37.83 L32.88 35.55 Q34.17 35.39 34.01 34.1 L33.99 33.9 Q33.83 32.61 32.54 32.77 L14.12 35.05 Q12.83 35.21 12.99 36.5 Z"/>
    </g>
    <g data-part="gap">
    <path class="gap" d="M15 16 H33 A4 4 0 0 1 37 20 V21 A4 4 0 0 1 33 25 H15 A4 4 0 0 1 11 21 V20 A4 4 0 0 1 15 16 Z"/>
    <path d="M15 16 H33 A4 4 0 0 1 37 20 V21 A4 4 0 0 1 33 25 H15 A4 4 0 0 1 11 21 V20 A4 4 0 0 1 15 16 Z"/>
    <circle class="ko" cx="19" cy="20.5" r="2"/>
    <circle class="ko" cx="29" cy="20.5" r="2"/>
    </g>
    <g data-part="tail">
    <path class="gap" d="M31.93 39.29 Q31.59 40.85 33.15 41.2 L39 42.5 Q41.92 43.15 43.47 40.58 L44.81 38.35 Q45.63 36.98 44.26 36.15 L43.74 35.85 Q42.37 35.02 41.55 36.39 L41.22 36.94 Q40.08 38.85 37.9 38.36 L33.97 37.49 Q32.41 37.15 32.07 38.71 Z"/>
    <path d="M31.93 39.29 Q31.59 40.85 33.15 41.2 L39 42.5 Q41.92 43.15 43.47 40.58 L44.81 38.35 Q45.63 36.98 44.26 36.15 L43.74 35.85 Q42.37 35.02 41.55 36.39 L41.22 36.94 Q40.08 38.85 37.9 38.36 L33.97 37.49 Q32.41 37.15 32.07 38.71 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="head">
    <path class="s" d="M24 3 C34 3 39 11 39 21 C39 34 33 45 24 45 C15 45 9 34 9 21 C9 11 14 3 24 3 Z"/>
    <path d="M12 13 L34 9 M10.6 29 L37 27 M13 36.6 L34 34"/>
    </g>
    <g data-part="gap">
    <path class="s ac" d="M15 16 H33 A4 4 0 0 1 37 20 V21 A4 4 0 0 1 33 25 H15 A4 4 0 0 1 11 21 V20 A4 4 0 0 1 15 16 Z"/>
    <circle class="dot" cx="19" cy="20.5" r="1.7"/>
    <circle class="dot" cx="29" cy="20.5" r="1.7"/>
    </g>
    <g data-part="tail">
    <path class="s" d="M31.93 39.29 Q31.59 40.85 33.15 41.2 L39 42.5 Q41.92 43.15 43.47 40.58 L44.81 38.35 Q45.63 36.98 44.26 36.15 L43.74 35.85 Q42.37 35.02 41.55 36.39 L41.22 36.94 Q40.08 38.85 37.9 38.36 L33.97 37.49 Q32.41 37.15 32.07 38.71 Z"/>
    </g>
    </g>`,
  pen: { 0: [0.2, 7.4], 5: "M32 39 L38.15 40.37 Q41 41 42.5 38.5 L44 36" },
  parts: { all: null, head: "all", gap: "all", tail: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 45], amp: 8, cycles: 2, tone: "none", sfx: "rustle" },
  ],
};
