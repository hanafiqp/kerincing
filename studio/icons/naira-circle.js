// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "naira-circle", label: "Naira circle", group: "Currencies", story: "Button presses, naira rings up", color: "#16A864",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#148256" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#16A864"/>
    <g data-part="mark">
    <path d="M19.19 31.85 Q20.33 31.85 20.33 30.71 L20.33 20.99 Q20.33 20.19 20.74 20.87 L29.53 35.21 Q29.95 35.89 29.95 35.09 L29.95 17.29 Q29.95 16.15 28.81 16.15 L28.81 16.15 Q27.67 16.15 27.67 17.29 L27.67 27.01 Q27.67 27.81 27.26 27.13 L18.47 12.79 Q18.05 12.11 18.05 12.91 L18.05 30.71 Q18.05 31.85 19.19 31.85 Z" fill="#ccecdd"/>
    <path d="M15.72 21.89 Q15.72 23.03 16.86 23.03 L31.14 23.03 Q32.28 23.03 32.28 21.89 L32.28 21.89 Q32.28 20.75 31.14 20.75 L16.86 20.75 Q15.72 20.75 15.72 21.89 Z" fill="#ccecdd"/>
    <path d="M15.72 25.94 Q15.72 27.08 16.86 27.08 L31.14 27.08 Q32.28 27.08 32.28 25.94 L32.28 25.94 Q32.28 24.8 31.14 24.8 L16.86 24.8 Q15.72 24.8 15.72 25.94 Z" fill="#ccecdd"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M19.19 31.85 Q20.33 31.85 20.33 30.71 L20.33 20.99 Q20.33 20.19 20.74 20.87 L29.53 35.21 Q29.95 35.89 29.95 35.09 L29.95 17.29 Q29.95 16.15 28.81 16.15 L28.81 16.15 Q27.67 16.15 27.67 17.29 L27.67 27.01 Q27.67 27.81 27.26 27.13 L18.47 12.79 Q18.05 12.11 18.05 12.91 L18.05 30.71 Q18.05 31.85 19.19 31.85 Z"/>
    <path class="ko" d="M15.72 21.89 Q15.72 23.03 16.86 23.03 L31.14 23.03 Q32.28 23.03 32.28 21.89 L32.28 21.89 Q32.28 20.75 31.14 20.75 L16.86 20.75 Q15.72 20.75 15.72 21.89 Z"/>
    <path class="ko" d="M15.72 25.94 Q15.72 27.08 16.86 27.08 L31.14 27.08 Q32.28 27.08 32.28 25.94 L32.28 25.94 Q32.28 24.8 31.14 24.8 L16.86 24.8 Q15.72 24.8 15.72 25.94 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M19.19 31.85 L19.19 16.15 L28.81 31.85 L28.81 16.15 M15.72 21.89 L32.28 21.89 M15.72 25.94 L32.28 25.94"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 12, cycles: 2, tone: "none", sfx: "clink", delay: 150 },
  ],
};
