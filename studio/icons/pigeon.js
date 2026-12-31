// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pigeon", label: "Pigeon", group: "Play & wonders", story: "Flutters up from the square", color: "#7C8DB5", accent: "#FF8A3D",
  body: "creature", size: 0.4,
  glass: { front: ["bird"], back: ["feet"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="feet">
    <path class="sh" d="M19.31 35.79 A1.7 1.7 0 0 1 22.69 36.21 L21.69 44.21 A1.7 1.7 0 0 1 18.31 43.79 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M19.31 35.79 A1.7 1.7 0 0 1 22.69 36.21 L21.69 44.21 A1.7 1.7 0 0 1 18.31 43.79 Z" fill="#FF8A3D"/>
    <path class="sh" d="M26.31 36.21 A1.7 1.7 0 0 1 29.69 35.79 L30.69 43.79 A1.7 1.7 0 0 1 27.31 44.21 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M26.31 36.21 A1.7 1.7 0 0 1 29.69 35.79 L30.69 43.79 A1.7 1.7 0 0 1 27.31 44.21 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="bird">
    <path class="sh" d="M4 15 L11 11.6 C13 6 21 5 24 11 C25 16 27 18 33 20 L45 26 C42 34 34 38 26 38 C16 38 10 31 12 20 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M4 15 L11 11.6 C13 6 21 5 24 11 C25 16 27 18 33 20 L45 26 C42 34 34 38 26 38 C16 38 10 31 12 20 Z" fill="#7C8DB5"/>
    <path d="M22 27 L28 31 L35 29" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="17" cy="12" r="1.7" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="feet">
    <path class="gap" d="M19.31 35.79 A1.7 1.7 0 0 1 22.69 36.21 L21.69 44.21 A1.7 1.7 0 0 1 18.31 43.79 Z"/>
    <path d="M19.31 35.79 A1.7 1.7 0 0 1 22.69 36.21 L21.69 44.21 A1.7 1.7 0 0 1 18.31 43.79 Z"/>
    <path class="gap" d="M26.31 36.21 A1.7 1.7 0 0 1 29.69 35.79 L30.69 43.79 A1.7 1.7 0 0 1 27.31 44.21 Z"/>
    <path d="M26.31 36.21 A1.7 1.7 0 0 1 29.69 35.79 L30.69 43.79 A1.7 1.7 0 0 1 27.31 44.21 Z"/>
    </g>
    <g data-part="bird">
    <path class="gap" d="M4 15 L11 11.6 C13 6 21 5 24 11 C25 16 27 18 33 20 L45 26 C42 34 34 38 26 38 C16 38 10 31 12 20 Z"/>
    <path d="M4 15 L11 11.6 C13 6 21 5 24 11 C25 16 27 18 33 20 L45 26 C42 34 34 38 26 38 C16 38 10 31 12 20 Z"/>
    <path class="ko" d="M21.94 27.09 Q21.16 28.26 22.33 29.03 L27.08 32.2 Q27.74 32.65 28.51 32.43 L34.07 30.84 Q35.42 30.45 35.03 29.11 L34.97 28.89 Q34.58 27.55 33.24 27.93 L29.03 29.13 Q28.26 29.35 27.59 28.91 L24 26.52 Q22.84 25.74 22.06 26.91 Z"/>
    <circle class="ko" cx="17" cy="12" r="1.7"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="feet">
    <path class="s ac" d="M19.31 35.79 A1.7 1.7 0 0 1 22.69 36.21 L21.69 44.21 A1.7 1.7 0 0 1 18.31 43.79 Z"/>
    <path class="s ac" d="M26.31 36.21 A1.7 1.7 0 0 1 29.69 35.79 L30.69 43.79 A1.7 1.7 0 0 1 27.31 44.21 Z"/>
    </g>
    <g data-part="bird">
    <path class="s" d="M4 15 L11 11.6 C13 6 21 5 24 11 C25 16 27 18 33 20 L45 26 C42 34 34 38 26 38 C16 38 10 31 12 20 Z"/>
    <path d="M22 27 L28 31 L35 29"/>
    <circle class="dot" cx="17" cy="12" r="1.44"/>
    </g>
    </g>`,
  pen: { 0: "M21.02 35.8 L19.98 44.2", 1: "M27.98 35.8 L29.02 44.2", 2: [32.6, 7.4] },
  parts: { all: null, feet: "all", bird: "all" },
  motion: [
    { verb: "press", part: "all", depth: 1.8, sfx: "flap" },
  ],
};
