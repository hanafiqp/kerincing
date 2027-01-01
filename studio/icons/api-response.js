// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "api-response", label: "API response", group: "Developer", story: "Asks, gets an answer", color: "#4A90FF", accent: "#2FC274",
  body: "ui", size: 0.3,
  glass: { front: ["ask"], back: ["answer"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="ask">
    <path class="sh" d="M6 18 A3 3 0 0 1 6 12 L34 12 A3 3 0 0 1 34 18 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M6 18 A3 3 0 0 1 6 12 L34 12 A3 3 0 0 1 34 18 Z" fill="#4A90FF"/>
    <path class="sh" d="M43.94 14.44 Q45 15 43.94 15.56 L32.46 21.64 Q31.4 22.2 31.4 21 L31.4 9 Q31.4 7.8 32.46 8.36 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M43.94 14.44 Q45 15 43.94 15.56 L32.46 21.64 Q31.4 22.2 31.4 21 L31.4 9 Q31.4 7.8 32.46 8.36 Z" fill="#4A90FF"/>
    </g>
    <g data-part="answer">
    <path class="sh" d="M14 36 A3 3 0 0 1 14 30 L42 30 A3 3 0 0 1 42 36 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M14 36 A3 3 0 0 1 14 30 L42 30 A3 3 0 0 1 42 36 Z" fill="#2FC274"/>
    <path class="sh" d="M4.06 33.56 Q3 33 4.06 32.44 L15.54 26.36 Q16.6 25.8 16.6 27 L16.6 39 Q16.6 40.2 15.54 39.64 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M4.06 33.56 Q3 33 4.06 32.44 L15.54 26.36 Q16.6 25.8 16.6 27 L16.6 39 Q16.6 40.2 15.54 39.64 Z" fill="#2FC274"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="ask">
    <path class="gap" d="M6 18 A3 3 0 0 1 6 12 L34 12 A3 3 0 0 1 34 18 Z"/>
    <path d="M6 18 A3 3 0 0 1 6 12 L34 12 A3 3 0 0 1 34 18 Z"/>
    <path class="gap" d="M43.94 14.44 Q45 15 43.94 15.56 L32.46 21.64 Q31.4 22.2 31.4 21 L31.4 9 Q31.4 7.8 32.46 8.36 Z"/>
    <path d="M43.94 14.44 Q45 15 43.94 15.56 L32.46 21.64 Q31.4 22.2 31.4 21 L31.4 9 Q31.4 7.8 32.46 8.36 Z"/>
    </g>
    <g data-part="answer">
    <path class="gap" d="M14 36 A3 3 0 0 1 14 30 L42 30 A3 3 0 0 1 42 36 Z"/>
    <path d="M14 36 A3 3 0 0 1 14 30 L42 30 A3 3 0 0 1 42 36 Z"/>
    <path class="gap" d="M4.06 33.56 Q3 33 4.06 32.44 L15.54 26.36 Q16.6 25.8 16.6 27 L16.6 39 Q16.6 40.2 15.54 39.64 Z"/>
    <path d="M4.06 33.56 Q3 33 4.06 32.44 L15.54 26.36 Q16.6 25.8 16.6 27 L16.6 39 Q16.6 40.2 15.54 39.64 Z"/>
    </g>`,
  line: `
    <g data-part="ask">
    <path class="s" d="M6 18 A3 3 0 0 1 6 12 L34 12 A3 3 0 0 1 34 18 Z"/>
    <path class="s" d="M43.94 14.44 Q45 15 43.94 15.56 L32.46 21.64 Q31.4 22.2 31.4 21 L31.4 9 Q31.4 7.8 32.46 8.36 Z"/>
    </g>
    <g data-part="answer">
    <path class="s ac" d="M14 36 A3 3 0 0 1 14 30 L42 30 A3 3 0 0 1 42 36 Z"/>
    <path class="s ac" d="M4.06 33.56 Q3 33 4.06 32.44 L15.54 26.36 Q16.6 25.8 16.6 27 L16.6 39 Q16.6 40.2 15.54 39.64 Z"/>
    </g>`,
  pen: { 0: "M4.5 15 L35.5 15", 1: "M35.5 15 L42.84 14.87 M32.41 21.14 L42.84 14.87 L32.52 8.75", 2: "M12.5 33 L43.5 33", 3: "M12.5 33 L5.16 32.87 M15.59 39.14 L5.16 32.87 L15.48 26.75" },
  parts: { ask: null, answer: null },
  motion: [
    { verb: "slide", part: "ask", by: [4, 0], hold: 50, sfx: "sent" },
    { verb: "slide", part: "answer", by: [-4, 0], hold: 50, sfx: "none", delay: 180 },
  ],
};
