// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chameleon", label: "Chameleon", group: "More animals", story: "Now you see it", color: "#2FC274", accent: "#A9683A",
  body: "creature", size: 0.1,
  glass: { front: ["body"], back: ["branch"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="branch">
    <path class="sh" d="M5.61 37.6 L41.87 34.43 A2.8 2.8 -5 0 1 44.9 36.97 L44.94 37.37 A2.8 2.8 -5 0 1 42.39 40.4 L6.13 43.57 A2.8 2.8 -5 0 1 3.1 41.03 L3.06 40.63 A2.8 2.8 -5 0 1 5.61 37.6 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M5.61 37.6 L41.87 34.43 A2.8 2.8 -5 0 1 44.9 36.97 L44.94 37.37 A2.8 2.8 -5 0 1 42.39 40.4 L6.13 43.57 A2.8 2.8 -5 0 1 3.1 41.03 L3.06 40.63 A2.8 2.8 -5 0 1 5.61 37.6 Z" fill="#A9683A"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M44 17 C44 24 38 27 33 28 C32 35 22 37 15 34 C9 37 3 33 3.6 26 C4 20 12 19 13.6 25 C14 27 11 28 10 26.4 C10 30 14 29 15 26 C18 15 26 12 33 10 C39 8 44 12 44 17 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M44 17 C44 24 38 27 33 28 C32 35 22 37 15 34 C9 37 3 33 3.6 26 C4 20 12 19 13.6 25 C14 27 11 28 10 26.4 C10 30 14 29 15 26 C18 15 26 12 33 10 C39 8 44 12 44 17 Z" fill="#2FC274"/>
    <path d="M30.4 17 A4.6 4.6 0 1 0 39.6 17 A4.6 4.6 0 1 0 30.4 17 Z" fill="#d1f2e0"/>
    <circle cx="35.4" cy="17" r="1.8" fill="#26315C"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="branch">
    <path class="gap" d="M5.61 37.6 L41.87 34.43 A2.8 2.8 -5 0 1 44.9 36.97 L44.94 37.37 A2.8 2.8 -5 0 1 42.39 40.4 L6.13 43.57 A2.8 2.8 -5 0 1 3.1 41.03 L3.06 40.63 A2.8 2.8 -5 0 1 5.61 37.6 Z"/>
    <path d="M5.61 37.6 L41.87 34.43 A2.8 2.8 -5 0 1 44.9 36.97 L44.94 37.37 A2.8 2.8 -5 0 1 42.39 40.4 L6.13 43.57 A2.8 2.8 -5 0 1 3.1 41.03 L3.06 40.63 A2.8 2.8 -5 0 1 5.61 37.6 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M44 17 C44 24 38 27 33 28 C32 35 22 37 15 34 C9 37 3 33 3.6 26 C4 20 12 19 13.6 25 C14 27 11 28 10 26.4 C10 30 14 29 15 26 C18 15 26 12 33 10 C39 8 44 12 44 17 Z"/>
    <path d="M44 17 C44 24 38 27 33 28 C32 35 22 37 15 34 C9 37 3 33 3.6 26 C4 20 12 19 13.6 25 C14 27 11 28 10 26.4 C10 30 14 29 15 26 C18 15 26 12 33 10 C39 8 44 12 44 17 Z"/>
    <path class="ko" d="M30.4 17 A4.6 4.6 0 1 0 39.6 17 A4.6 4.6 0 1 0 30.4 17 Z"/>
    <circle class="ko" cx="35.4" cy="17" r="1.8"/>
    </g>`,
  line: `
    <g data-part="branch">
    <path class="s ac" d="M5.61 37.6 L41.87 34.43 A2.8 2.8 -5 0 1 44.9 36.97 L44.94 37.37 A2.8 2.8 -5 0 1 42.39 40.4 L6.13 43.57 A2.8 2.8 -5 0 1 3.1 41.03 L3.06 40.63 A2.8 2.8 -5 0 1 5.61 37.6 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M44 17 C44 24 38 27 33 28 C32 35 22 37 15 34 C9 37 3 33 3.6 26 C4 20 12 19 13.6 25 C14 27 11 28 10 26.4 C10 30 14 29 15 26 C18 15 26 12 33 10 C39 8 44 12 44 17 Z"/>
    <path class="s lt" d="M30.4 17 A4.6 4.6 0 1 0 39.6 17 A4.6 4.6 0 1 0 30.4 17 Z"/>
    <circle class="dot" cx="35.4" cy="17" r="1.53"/>
    </g>`,
  pen: { 0: "M43.63 37.28 L4.37 40.72", 1: [116.6, 7.4] },
  parts: { branch: null, body: null },
  motion: [
    { verb: "pop", part: "body", scale: 1.08, sfx: "glow" },
  ],
};
