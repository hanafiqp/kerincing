// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "gramophone", label: "Gramophone", group: "Play & wonders", story: "Crackles, then sings", color: "#FFBE2E", accent: "#A9683A",
  body: "metal", size: 0.9,
  glass: { front: ["horn"], back: ["box"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="horn">
    <path class="sh" d="M20 20 C24 14 31 9 41 4 C46 11 46 20 42 26 C34 24 28 24 24 26 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M20 20 C24 14 31 9 41 4 C46 11 46 20 42 26 C34 24 28 24 24 26 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="box">
    <path class="sh" d="M8 31 H32 A3 3 0 0 1 35 34 V41 A3 3 0 0 1 32 44 H8 A3 3 0 0 1 5 41 V34 A3 3 0 0 1 8 31 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M8 31 H32 A3 3 0 0 1 35 34 V41 A3 3 0 0 1 32 44 H8 A3 3 0 0 1 5 41 V34 A3 3 0 0 1 8 31 Z" fill="#A9683A"/>
    <path class="sh" d="M20.91 22.82 Q20.11 21.21 18.5 22.02 L15.3 23.61 Q12.62 24.95 13.45 27.84 L14.58 31.82 Q15.08 33.55 16.81 33.05 L17.19 32.95 Q18.92 32.45 18.43 30.72 L18.07 29.47 Q17.38 27.05 19.64 25.92 L20.28 25.59 Q21.89 24.79 21.09 23.18 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M20.91 22.82 Q20.11 21.21 18.5 22.02 L15.3 23.61 Q12.62 24.95 13.45 27.84 L14.58 31.82 Q15.08 33.55 16.81 33.05 L17.19 32.95 Q18.92 32.45 18.43 30.72 L18.07 29.47 Q17.38 27.05 19.64 25.92 L20.28 25.59 Q21.89 24.79 21.09 23.18 Z" fill="#A9683A"/>
    <path d="M12 38 L28 38" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="horn">
    <path class="gap" d="M20 20 C24 14 31 9 41 4 C46 11 46 20 42 26 C34 24 28 24 24 26 Z"/>
    <path d="M20 20 C24 14 31 9 41 4 C46 11 46 20 42 26 C34 24 28 24 24 26 Z"/>
    </g>
    <g data-part="box">
    <path class="gap" d="M8 31 H32 A3 3 0 0 1 35 34 V41 A3 3 0 0 1 32 44 H8 A3 3 0 0 1 5 41 V34 A3 3 0 0 1 8 31 Z"/>
    <path d="M8 31 H32 A3 3 0 0 1 35 34 V41 A3 3 0 0 1 32 44 H8 A3 3 0 0 1 5 41 V34 A3 3 0 0 1 8 31 Z"/>
    <path class="gap" d="M20.91 22.82 Q20.11 21.21 18.5 22.02 L15.3 23.61 Q12.62 24.95 13.45 27.84 L14.58 31.82 Q15.08 33.55 16.81 33.05 L17.19 32.95 Q18.92 32.45 18.43 30.72 L18.07 29.47 Q17.38 27.05 19.64 25.92 L20.28 25.59 Q21.89 24.79 21.09 23.18 Z"/>
    <path d="M20.91 22.82 Q20.11 21.21 18.5 22.02 L15.3 23.61 Q12.62 24.95 13.45 27.84 L14.58 31.82 Q15.08 33.55 16.81 33.05 L17.19 32.95 Q18.92 32.45 18.43 30.72 L18.07 29.47 Q17.38 27.05 19.64 25.92 L20.28 25.59 Q21.89 24.79 21.09 23.18 Z"/>
    <path class="ko" d="M12 38.12 Q12 39.62 13.5 39.62 L26.5 39.62 Q28 39.62 28 38.12 L28 37.88 Q28 36.38 26.5 36.38 L13.5 36.38 Q12 36.38 12 37.88 Z"/>
    </g>`,
  line: `
    <g data-part="horn">
    <path class="s" d="M20 20 C24 14 31 9 41 4 C46 11 46 20 42 26 C34 24 28 24 24 26 Z"/>
    </g>
    <g data-part="box">
    <path class="s ac" d="M8 31 H32 A3 3 0 0 1 35 34 V41 A3 3 0 0 1 32 44 H8 A3 3 0 0 1 5 41 V34 A3 3 0 0 1 8 31 Z"/>
    <path class="s ac" d="M20.91 22.82 Q20.11 21.21 18.5 22.02 L15.3 23.61 Q12.62 24.95 13.45 27.84 L14.58 31.82 Q15.08 33.55 16.81 33.05 L17.19 32.95 Q18.92 32.45 18.43 30.72 L18.07 29.47 Q17.38 27.05 19.64 25.92 L20.28 25.59 Q21.89 24.79 21.09 23.18 Z"/>
    <path d="M12 38 L28 38"/>
    </g>`,
  pen: { 0: [28.4, 6.2], 1: [15.8, 6.2], 2: "M21 23 L18 24.5 Q15 26 15.92 29.23 L17 33" },
  parts: { horn: null, box: null },
  motion: [
    { verb: "ring", part: "horn", pivot: [20, 24], amp: 6, cycles: 2, tone: "none", sfx: "strum" },
  ],
};
