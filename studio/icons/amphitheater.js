// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "amphitheater", label: "Amphitheater", group: "Sights", story: "Clap once in the middle", color: "#D9A566", accent: "#FF5263",
  body: "stone", size: 7,
  glass: { front: ["rows"], back: ["stage"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="rows">
    <path class="sh" d="M3 24 A21 19 0 0 0 45 24 H38 A14 12 0 0 1 10 24 Z" fill="#a57f58" transform="translate(0 1.6)"/>
    <path d="M3 24 A21 19 0 0 0 45 24 H38 A14 12 0 0 1 10 24 Z" fill="#D9A566"/>
    <path class="sh" d="M13 24 A11 9.4 0 0 0 35 24 H29 A5 4 0 0 1 19 24 Z" fill="#a57f58" transform="translate(0 1.6)"/>
    <path d="M13 24 A11 9.4 0 0 0 35 24 H29 A5 4 0 0 1 19 24 Z" fill="#D9A566"/>
    </g>
    <g data-part="stage">
    <path class="sh" d="M14.4 10 H33.6 A2.4 2.4 0 0 1 36 12.4 V17.6 A2.4 2.4 0 0 1 33.6 20 H14.4 A2.4 2.4 0 0 1 12 17.6 V12.4 A2.4 2.4 0 0 1 14.4 10 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M14.4 10 H33.6 A2.4 2.4 0 0 1 36 12.4 V17.6 A2.4 2.4 0 0 1 33.6 20 H14.4 A2.4 2.4 0 0 1 12 17.6 V12.4 A2.4 2.4 0 0 1 14.4 10 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="rows">
    <path class="gap" d="M3 24 A21 19 0 0 0 45 24 H38 A14 12 0 0 1 10 24 Z"/>
    <path d="M3 24 A21 19 0 0 0 45 24 H38 A14 12 0 0 1 10 24 Z"/>
    <path class="gap" d="M13 24 A11 9.4 0 0 0 35 24 H29 A5 4 0 0 1 19 24 Z"/>
    <path d="M13 24 A11 9.4 0 0 0 35 24 H29 A5 4 0 0 1 19 24 Z"/>
    </g>
    <g data-part="stage">
    <path class="gap" d="M14.4 10 H33.6 A2.4 2.4 0 0 1 36 12.4 V17.6 A2.4 2.4 0 0 1 33.6 20 H14.4 A2.4 2.4 0 0 1 12 17.6 V12.4 A2.4 2.4 0 0 1 14.4 10 Z"/>
    <path d="M14.4 10 H33.6 A2.4 2.4 0 0 1 36 12.4 V17.6 A2.4 2.4 0 0 1 33.6 20 H14.4 A2.4 2.4 0 0 1 12 17.6 V12.4 A2.4 2.4 0 0 1 14.4 10 Z"/>
    </g>`,
  line: `
    <g data-part="rows">
    <path class="s" d="M3 24 A21 19 0 0 0 45 24 H38 A14 12 0 0 1 10 24 Z"/>
    <path class="s" d="M13 24 A11 9.4 0 0 0 35 24 H29 A5 4 0 0 1 19 24 Z"/>
    </g>
    <g data-part="stage">
    <path class="s ac" d="M14.4 10 H33.6 A2.4 2.4 0 0 1 36 12.4 V17.6 A2.4 2.4 0 0 1 33.6 20 H14.4 A2.4 2.4 0 0 1 12 17.6 V12.4 A2.4 2.4 0 0 1 14.4 10 Z"/>
    </g>`,
  pen: { 0: "M6.43 24.64 L6.81 26.54 Q7.11 28.06 7.72 29.49 L7.75 29.55 Q8.33 30.91 9.18 32.12 Q10.03 33.34 11.09 34.37 L11.12 34.4 Q12.22 35.46 13.49 36.31 L13.52 36.33 Q14.83 37.2 16.27 37.83 L16.3 37.85 Q17.78 38.49 19.34 38.87 L19.48 38.9 Q20.96 39.26 22.48 39.38 Q24 39.5 25.52 39.38 Q27.04 39.26 28.52 38.9 L28.66 38.87 Q30.22 38.49 31.7 37.85 L31.73 37.83 Q33.17 37.2 34.48 36.33 L34.51 36.31 Q35.78 35.46 36.88 34.4 L36.91 34.37 Q37.97 33.34 38.82 32.12 Q39.67 30.91 40.25 29.55 L40.28 29.49 Q40.89 28.06 41.19 26.54 L41.57 24.64", 1: [23.6, 6.2], 2: [11.6, 6.2] },
  parts: { rows: null, stage: null },
  motion: [
    { verb: "press", part: "rows", depth: 2, sfx: "cheer" },
    { verb: "pop", part: "stage", scale: 1.08, sfx: "none" },
  ],
};
