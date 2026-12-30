// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "asterisk-circle", label: "Asterisk circle", group: "Basic circles", story: "Button swells, star twirls", color: "#FF6FA5",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c15787" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FF6FA5"/>
    <g data-part="mark">
    <path d="M24 15.6 Q22.25 15.6 22.25 17.35 L22.25 30.65 Q22.25 32.4 24 32.4 L24 32.4 Q25.75 32.4 25.75 30.65 L25.75 17.35 Q25.75 15.6 24 15.6 Z" fill="#ffdfeb"/>
    <path d="M31.27 19.8 Q30.4 18.28 28.88 19.16 L17.37 25.81 Q15.85 26.68 16.73 28.2 L16.73 28.2 Q17.6 29.72 19.12 28.84 L30.63 22.19 Q32.15 21.32 31.27 19.8 Z" fill="#ffdfeb"/>
    <path d="M31.27 28.2 Q32.15 26.68 30.63 25.81 L19.12 19.16 Q17.6 18.28 16.73 19.8 L16.73 19.8 Q15.85 21.32 17.37 22.19 L28.88 28.84 Q30.4 29.72 31.27 28.2 Z" fill="#ffdfeb"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M24 15.6 Q22.25 15.6 22.25 17.35 L22.25 30.65 Q22.25 32.4 24 32.4 L24 32.4 Q25.75 32.4 25.75 30.65 L25.75 17.35 Q25.75 15.6 24 15.6 Z"/>
    <path class="ko" d="M31.27 19.8 Q30.4 18.28 28.88 19.16 L17.37 25.81 Q15.85 26.68 16.73 28.2 L16.73 28.2 Q17.6 29.72 19.12 28.84 L30.63 22.19 Q32.15 21.32 31.27 19.8 Z"/>
    <path class="ko" d="M31.27 28.2 Q32.15 26.68 30.63 25.81 L19.12 19.16 Q17.6 18.28 16.73 19.8 L16.73 19.8 Q15.85 21.32 17.37 22.19 L28.88 28.84 Q30.4 29.72 31.27 28.2 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M24 15.6 L24 32.4 M31.27 19.8 L16.73 28.2 M31.27 28.2 L16.73 19.8"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "spin", pivot: [24, 24], turns: 1, duration: 620, sfx: "twirl", delay: 150 },
  ],
};
