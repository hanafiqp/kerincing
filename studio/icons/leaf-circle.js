// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "leaf-circle", label: "Leaf circle", group: "Things on a circle", story: "Button swells, leaf flutters", color: "#2FC274",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#279562" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#2FC274"/>
    <g data-part="mark">
    <path d="M20.65 28.09 Q19.98 27.42 19.32 28.09 L16.56 30.85 Q15.89 31.52 16.56 32.18 L16.56 32.18 Q17.23 32.85 17.9 32.18 L20.65 29.43 Q21.32 28.76 20.65 28.09 Z" fill="#d1f2e0"/>
    <path d="M32 16 C33.11 25.49 29.58 31.44 22.88 31.44 A6.7 6.7 0 0 1 17.3 24.74 C17.3 18.42 23.63 15.63 32 16 Z M21.58 26.6 Q22.27 27.25 22.92 26.56 L26.65 22.55 Q27.3 21.85 26.6 21.21 L26.6 21.21 Q25.91 20.57 25.27 21.26 L21.53 25.27 Q20.89 25.96 21.58 26.6 Z" fill="#d1f2e0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M20.65 28.09 Q19.98 27.42 19.32 28.09 L16.56 30.85 Q15.89 31.52 16.56 32.18 L16.56 32.18 Q17.23 32.85 17.9 32.18 L20.65 29.43 Q21.32 28.76 20.65 28.09 Z"/>
    <path class="ko" d="M32 16 C33.11 25.49 29.58 31.44 22.88 31.44 A6.7 6.7 0 0 1 17.3 24.74 C17.3 18.42 23.63 15.63 32 16 Z M21.58 26.6 Q22.27 27.25 22.92 26.56 L26.65 22.55 Q27.3 21.85 26.6 21.21 L26.6 21.21 Q25.91 20.57 25.27 21.26 L21.53 25.27 Q20.89 25.96 21.58 26.6 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M32 16 C33.11 25.49 29.58 31.44 22.88 31.44 A6.7 6.7 0 0 1 17.3 24.74 C17.3 18.42 23.63 15.63 32 16 Z"/>
    <path d="M20.65 28.09 L16.56 32.18 M26.6 21.21 L21.58 26.6"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 14, cycles: 2, tone: "none", sfx: "flap", delay: 150 },
  ],
};
