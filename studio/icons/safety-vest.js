// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "safety-vest", label: "Safety vest", group: "Signs & safety", story: "Shines in the dark", color: "#FF8A3D",
  body: "cloth", size: 0.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="vest">
    <path class="sh" d="M13 4 H18 L24 16 L30 4 H35 L39 15 V41 A3 3 0 0 1 36 44 H12 A3 3 0 0 1 9 41 V15 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M13 4 H18 L24 16 L30 4 H35 L39 15 V41 A3 3 0 0 1 36 44 H12 A3 3 0 0 1 9 41 V15 Z" fill="#FF8A3D"/>
    <path d="M9 26 H39 V32.4 H9 Z" fill="#ffe5d4"/>
    <path d="M24 18 L24 43" fill="none" stroke="#c16b3a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="vest">
    <path class="gap" d="M13 4 H18 L24 16 L30 4 H35 L39 15 V41 A3 3 0 0 1 36 44 H12 A3 3 0 0 1 9 41 V15 Z"/>
    <path d="M13 4 H18 L24 16 L30 4 H35 L39 15 V41 A3 3 0 0 1 36 44 H12 A3 3 0 0 1 9 41 V15 Z"/>
    <path class="ko" d="M9 26 H39 V32.4 H9 Z"/>
    <path class="ko" d="M23.9 18 Q22.6 18 22.6 19.3 L22.6 41.7 Q22.6 43 23.9 43 L24.1 43 Q25.4 43 25.4 41.7 L25.4 19.3 Q25.4 18 24.1 18 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="vest">
    <path class="s" d="M13 4 H18 L24 16 L30 4 H35 L39 15 V41 A3 3 0 0 1 36 44 H12 A3 3 0 0 1 9 41 V15 Z"/>
    <path class="s lt" d="M9 26 H39 V32.4 H9 Z"/>
    <path d="M24 18 L24 43"/>
    </g>
    </g>`,
  pen: { 0: [39.2, 7.4], 1: "M10.3 29.2 L37.7 29.2" },
  parts: { all: null, vest: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2, material: "zip" },
  ],
};
