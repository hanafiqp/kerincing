// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chart-candlestick", label: "Chart candlestick", group: "Charts", story: "Candles jump with the market", color: "#2FC274", accent: "#4B5BD6",
  body: "ui", size: 0.7,
  glass: { front: ["up"], back: ["axis", "down"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="axis">
    <path class="sh" d="M5.2 4 Q3 4 3 6.2 L3 43.4 Q3 45 4.6 45 L41.8 45 Q44 45 44 42.8 L44 42.4 Q44 40.2 41.8 40.2 L9.4 40.2 Q7.8 40.2 7.8 38.6 L7.8 6.2 Q7.8 4 5.6 4 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M5.2 4 Q3 4 3 6.2 L3 43.4 Q3 45 4.6 45 L41.8 45 Q44 45 44 42.8 L44 42.4 Q44 40.2 41.8 40.2 L9.4 40.2 Q7.8 40.2 7.8 38.6 L7.8 6.2 Q7.8 4 5.6 4 Z" fill="#4B5BD6"/>
    </g>
    <g data-part="up">
    <path class="sh" d="M16.3 14 A1.7 1.7 0 0 1 19.7 14 L19.7 37 A1.7 1.7 0 0 1 16.3 37 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M16.3 14 A1.7 1.7 0 0 1 19.7 14 L19.7 37 A1.7 1.7 0 0 1 16.3 37 Z" fill="#2FC274"/>
    <path class="sh" d="M15.8 19 H20.2 A2.4 2.4 0 0 1 22.6 21.4 V29.6 A2.4 2.4 0 0 1 20.2 32 H15.8 A2.4 2.4 0 0 1 13.4 29.6 V21.4 A2.4 2.4 0 0 1 15.8 19 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M15.8 19 H20.2 A2.4 2.4 0 0 1 22.6 21.4 V29.6 A2.4 2.4 0 0 1 20.2 32 H15.8 A2.4 2.4 0 0 1 13.4 29.6 V21.4 A2.4 2.4 0 0 1 15.8 19 Z" fill="#2FC274"/>
    </g>
    <g data-part="down">
    <path class="sh" d="M32.3 5 A1.7 1.7 0 0 1 35.7 5 L35.7 31 A1.7 1.7 0 0 1 32.3 31 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M32.3 5 A1.7 1.7 0 0 1 35.7 5 L35.7 31 A1.7 1.7 0 0 1 32.3 31 Z" fill="#FF5263"/>
    <path class="sh" d="M31.8 10 H36.2 A2.4 2.4 0 0 1 38.6 12.4 V22.6 A2.4 2.4 0 0 1 36.2 25 H31.8 A2.4 2.4 0 0 1 29.4 22.6 V12.4 A2.4 2.4 0 0 1 31.8 10 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M31.8 10 H36.2 A2.4 2.4 0 0 1 38.6 12.4 V22.6 A2.4 2.4 0 0 1 36.2 25 H31.8 A2.4 2.4 0 0 1 29.4 22.6 V12.4 A2.4 2.4 0 0 1 31.8 10 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="axis">
    <path class="gap" d="M5.2 4 Q3 4 3 6.2 L3 43.4 Q3 45 4.6 45 L41.8 45 Q44 45 44 42.8 L44 42.4 Q44 40.2 41.8 40.2 L9.4 40.2 Q7.8 40.2 7.8 38.6 L7.8 6.2 Q7.8 4 5.6 4 Z"/>
    <path d="M5.2 4 Q3 4 3 6.2 L3 43.4 Q3 45 4.6 45 L41.8 45 Q44 45 44 42.8 L44 42.4 Q44 40.2 41.8 40.2 L9.4 40.2 Q7.8 40.2 7.8 38.6 L7.8 6.2 Q7.8 4 5.6 4 Z"/>
    </g>
    <g data-part="up">
    <path class="gap" d="M16.3 14 A1.7 1.7 0 0 1 19.7 14 L19.7 37 A1.7 1.7 0 0 1 16.3 37 Z"/>
    <path d="M16.3 14 A1.7 1.7 0 0 1 19.7 14 L19.7 37 A1.7 1.7 0 0 1 16.3 37 Z"/>
    <path class="gap" d="M15.8 19 H20.2 A2.4 2.4 0 0 1 22.6 21.4 V29.6 A2.4 2.4 0 0 1 20.2 32 H15.8 A2.4 2.4 0 0 1 13.4 29.6 V21.4 A2.4 2.4 0 0 1 15.8 19 Z"/>
    <path d="M15.8 19 H20.2 A2.4 2.4 0 0 1 22.6 21.4 V29.6 A2.4 2.4 0 0 1 20.2 32 H15.8 A2.4 2.4 0 0 1 13.4 29.6 V21.4 A2.4 2.4 0 0 1 15.8 19 Z"/>
    </g>
    <g data-part="down">
    <path class="gap" d="M32.3 5 A1.7 1.7 0 0 1 35.7 5 L35.7 31 A1.7 1.7 0 0 1 32.3 31 Z"/>
    <path d="M32.3 5 A1.7 1.7 0 0 1 35.7 5 L35.7 31 A1.7 1.7 0 0 1 32.3 31 Z"/>
    <path class="gap" d="M31.8 10 H36.2 A2.4 2.4 0 0 1 38.6 12.4 V22.6 A2.4 2.4 0 0 1 36.2 25 H31.8 A2.4 2.4 0 0 1 29.4 22.6 V12.4 A2.4 2.4 0 0 1 31.8 10 Z"/>
    <path d="M31.8 10 H36.2 A2.4 2.4 0 0 1 38.6 12.4 V22.6 A2.4 2.4 0 0 1 36.2 25 H31.8 A2.4 2.4 0 0 1 29.4 22.6 V12.4 A2.4 2.4 0 0 1 31.8 10 Z"/>
    </g>`,
  line: `
    <g data-part="axis">
    <path class="s ac" d="M5.2 4 Q3 4 3 6.2 L3 43.4 Q3 45 4.6 45 L41.8 45 Q44 45 44 42.8 L44 42.4 Q44 40.2 41.8 40.2 L9.4 40.2 Q7.8 40.2 7.8 38.6 L7.8 6.2 Q7.8 4 5.6 4 Z"/>
    </g>
    <g data-part="up">
    <path class="s" d="M16.3 14 A1.7 1.7 0 0 1 19.7 14 L19.7 37 A1.7 1.7 0 0 1 16.3 37 Z"/>
    <path class="s" d="M15.8 19 H20.2 A2.4 2.4 0 0 1 22.6 21.4 V29.6 A2.4 2.4 0 0 1 20.2 32 H15.8 A2.4 2.4 0 0 1 13.4 29.6 V21.4 A2.4 2.4 0 0 1 15.8 19 Z"/>
    </g>
    <g data-part="down">
    <path class="s ac" d="M32.3 5 A1.7 1.7 0 0 1 35.7 5 L35.7 31 A1.7 1.7 0 0 1 32.3 31 Z"/>
    <path class="s ac" d="M31.8 10 H36.2 A2.4 2.4 0 0 1 38.6 12.4 V22.6 A2.4 2.4 0 0 1 36.2 25 H31.8 A2.4 2.4 0 0 1 29.4 22.6 V12.4 A2.4 2.4 0 0 1 31.8 10 Z"/>
    </g>`,
  pen: { 0: "M5.4 4 L5.4 40 Q5.4 42.6 8 42.6 L44 42.6", 1: "M18 13.8 L18 37.2", 2: [8.6, 6.2], 3: "M34 4.8 L34 31.2", 4: [9.8, 6.2] },
  parts: { axis: null, up: null, down: null },
  motion: [
    { verb: "slide", part: "up", by: [0, -3], hold: 50, sfx: "coin" },
    { verb: "slide", part: "down", by: [0, 3], hold: 50, sfx: "none", delay: 80 },
  ],
};
