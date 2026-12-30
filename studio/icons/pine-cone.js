// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pine-cone", label: "Pine cone", group: "Plants", story: "Scales open", color: "#8A5636", accent: "#2FC274",
  body: "wood", size: 0.2,
  glass: { front: ["cone"], back: ["stem"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="stem">
    <path class="sh" d="M26.3 10 A2.3 2.3 0 0 1 21.7 10 L21.7 3.6 A2.3 2.3 0 0 1 26.3 3.6 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M26.3 10 A2.3 2.3 0 0 1 21.7 10 L21.7 3.6 A2.3 2.3 0 0 1 26.3 3.6 Z" fill="#2FC274"/>
    </g>
    <g data-part="cone">
    <path class="sh" d="M24 7 C33 9 39 17 39 26 C39 36 32 42 24 45 C16 42 9 36 9 26 C9 17 15 9 24 7 Z" fill="#6a4534" transform="translate(0 1.6)"/>
    <path d="M24 7 C33 9 39 17 39 26 C39 36 32 42 24 45 C16 42 9 36 9 26 C9 17 15 9 24 7 Z" fill="#8A5636"/>
    <path d="M13 19 L18.6 24 L24 19 L29.4 24 L35 19 M11.6 28 L18.6 34 L24 28.6 L29.4 34 L36.4 28" fill="none" stroke="#6a4534" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="stem">
    <path class="gap" d="M26.3 10 A2.3 2.3 0 0 1 21.7 10 L21.7 3.6 A2.3 2.3 0 0 1 26.3 3.6 Z"/>
    <path d="M26.3 10 A2.3 2.3 0 0 1 21.7 10 L21.7 3.6 A2.3 2.3 0 0 1 26.3 3.6 Z"/>
    </g>
    <g data-part="cone">
    <path class="gap" d="M24 7 C33 9 39 17 39 26 C39 36 32 42 24 45 C16 42 9 36 9 26 C9 17 15 9 24 7 Z"/>
    <path d="M24 7 C33 9 39 17 39 26 C39 36 32 42 24 45 C16 42 9 36 9 26 C9 17 15 9 24 7 Z"/>
    <path class="ko" d="M12.93 19.08 Q12.06 20.05 13.03 20.91 L18.02 25.36 Q18.62 25.9 19.2 25.35 L23.41 21.46 Q24 20.91 24.59 21.46 L28.8 25.35 Q29.38 25.9 29.98 25.36 L34.97 20.91 Q35.94 20.05 35.07 19.08 L34.93 18.92 Q34.06 17.95 33.1 18.82 L30.01 21.57 Q29.42 22.1 28.83 21.56 L24.59 17.63 Q24 17.09 23.41 17.63 L19.17 21.56 Q18.58 22.1 17.99 21.57 L14.9 18.82 Q13.94 17.95 13.07 18.92 Z"/>
    <path class="ko" d="M11.53 28.08 Q10.69 29.07 11.67 29.91 L18.07 35.39 Q18.67 35.91 19.24 35.35 L23.43 31.15 Q24 30.59 24.57 31.15 L28.76 35.35 Q29.33 35.91 29.93 35.39 L36.33 29.91 Q37.31 29.07 36.47 28.08 L36.33 27.92 Q35.49 26.93 34.5 27.78 L30.08 31.57 Q29.47 32.09 28.91 31.52 L24.57 27.18 Q24 26.61 23.43 27.18 L19.09 31.52 Q18.53 32.09 17.92 31.57 L13.5 27.78 Q12.51 26.93 11.67 27.92 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="stem">
    <path class="s ac" d="M26.3 10 A2.3 2.3 0 0 1 21.7 10 L21.7 3.6 A2.3 2.3 0 0 1 26.3 3.6 Z"/>
    </g>
    <g data-part="cone">
    <path class="s" d="M24 7 C33 9 39 17 39 26 C39 36 32 42 24 45 C16 42 9 36 9 26 C9 17 15 9 24 7 Z"/>
    <path d="M13 19 L18.6 24 L24 19 L29.4 24 L35 19 M11.6 28 L18.6 34 L24 28.6 L29.4 34 L36.4 28"/>
    </g>
    </g>`,
  pen: { 0: "M24 10.8 L24 2.8", 1: [6.2, 7.2] },
  parts: { all: null, stem: "all", cone: "all" },
  motion: [
    { verb: "pop", part: "all", scale: 1.1, sfx: "crack" },
  ],
};
