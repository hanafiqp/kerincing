// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "clam-pearl", label: "Clam pearl", group: "Sea animals", story: "Opens to show a pearl", color: "#8B5CF6", accent: "#FF5C93",
  body: "ceramic", size: 0.6,
  glass: { front: ["top", "low"], back: ["pearl"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="top">
    <path class="sh" d="M4 24 C4 12 13 5 24 5 C35 5 44 12 44 24 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M4 24 C4 12 13 5 24 5 C35 5 44 12 44 24 Z" fill="#8B5CF6"/>
    <path d="M24 9 L24 19 M14.4 12 L17.6 20 M33.6 12 L30.4 20" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="low">
    <path class="sh" d="M3.6 31 H44.4 C43 39 35 43.4 24 43.4 C13 43.4 5 39 3.6 31 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M3.6 31 H44.4 C43 39 35 43.4 24 43.4 C13 43.4 5 39 3.6 31 Z" fill="#8B5CF6"/>
    </g>
    <g data-part="pearl">
    <path class="sh" d="M17.6 27 A6.4 6.4 0 1 0 30.4 27 A6.4 6.4 0 1 0 17.6 27 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M17.6 27 A6.4 6.4 0 1 0 30.4 27 A6.4 6.4 0 1 0 17.6 27 Z" fill="#FF5C93"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="top">
    <path class="gap" d="M4 24 C4 12 13 5 24 5 C35 5 44 12 44 24 Z"/>
    <path d="M4 24 C4 12 13 5 24 5 C35 5 44 12 44 24 Z"/>
    <path class="ko" d="M23.9 9 Q22.6 9 22.6 10.3 L22.6 17.7 Q22.6 19 23.9 19 L24.1 19 Q25.4 19 25.4 17.7 L25.4 10.3 Q25.4 9 24.1 9 Z"/>
    <path class="ko" d="M14.3 12.04 Q13.1 12.52 13.58 13.73 L15.81 19.31 Q16.3 20.52 17.5 20.04 L17.7 19.96 Q18.9 19.48 18.42 18.27 L16.19 12.69 Q15.7 11.48 14.5 11.96 Z"/>
    <path class="ko" d="M33.5 11.96 Q32.3 11.48 31.81 12.69 L29.58 18.27 Q29.1 19.48 30.3 19.96 L30.5 20.04 Q31.7 20.52 32.19 19.31 L34.42 13.73 Q34.9 12.52 33.7 12.04 Z"/>
    </g>
    <g data-part="low">
    <path class="gap" d="M3.6 31 H44.4 C43 39 35 43.4 24 43.4 C13 43.4 5 39 3.6 31 Z"/>
    <path d="M3.6 31 H44.4 C43 39 35 43.4 24 43.4 C13 43.4 5 39 3.6 31 Z"/>
    </g>
    <g data-part="pearl">
    <path class="gap" d="M17.6 27 A6.4 6.4 0 1 0 30.4 27 A6.4 6.4 0 1 0 17.6 27 Z"/>
    <path d="M17.6 27 A6.4 6.4 0 1 0 30.4 27 A6.4 6.4 0 1 0 17.6 27 Z"/>
    </g>`,
  line: `
    <g data-part="top">
    <path class="s" d="M4 24 C4 12 13 5 24 5 C35 5 44 12 44 24 Z"/>
    <path d="M24 9 L24 19 M14.4 12 L17.6 20 M33.6 12 L30.4 20"/>
    </g>
    <g data-part="low">
    <path class="s" d="M3.6 31 H44.4 C43 39 35 43.4 24 43.4 C13 43.4 5 39 3.6 31 Z"/>
    </g>
    <g data-part="pearl">
    <path class="s ac" d="M17.6 27 A6.4 6.4 0 1 0 30.4 27 A6.4 6.4 0 1 0 17.6 27 Z"/>
    </g>`,
  pen: { 0: [42.8, 7.1], 2: [32, 6.6] },
  parts: { top: null, low: null, pearl: null },
  motion: [
    { verb: "ring", part: "top", pivot: [24, 30], amp: -8, cycles: 1, tone: "none", material: "drawer" },
    { verb: "pop", part: "pearl", scale: 1.24, sfx: "sparkle", delay: 120 },
  ],
};
