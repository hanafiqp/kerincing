// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "brooch", label: "Brooch", group: "Jewelry & extras", story: "Pinned to the coat", color: "#FF5C93", accent: "#FFBE2E",
  body: "metal", size: 0.1,
  glass: { front: ["petals"], back: [], top: ["gem"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="petals">
    <path class="sh" d="M24 6 A7.7 7.7 0 0 1 36.73 11.27 A7.7 7.7 0 0 1 42 24 A7.7 7.7 0 0 1 36.73 36.73 A7.7 7.7 0 0 1 24 42 A7.7 7.7 0 0 1 11.27 36.73 A7.7 7.7 0 0 1 6 24 A7.7 7.7 0 0 1 11.27 11.27 A7.7 7.7 0 0 1 24 6 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M24 6 A7.7 7.7 0 0 1 36.73 11.27 A7.7 7.7 0 0 1 42 24 A7.7 7.7 0 0 1 36.73 36.73 A7.7 7.7 0 0 1 24 42 A7.7 7.7 0 0 1 11.27 36.73 A7.7 7.7 0 0 1 6 24 A7.7 7.7 0 0 1 11.27 11.27 A7.7 7.7 0 0 1 24 6 Z" fill="#FF5C93"/>
    </g>
    <g data-part="gem">
    <path class="sh" d="M15 24 A9 9 0 1 0 33 24 A9 9 0 1 0 15 24 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M15 24 A9 9 0 1 0 33 24 A9 9 0 1 0 15 24 Z" fill="#FFBE2E"/>
    <path d="M19.4 24 L19.56 22.81 L20.02 21.7 L20.75 20.75 L21.7 20.02 L22.81 19.56 L24 19.4" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="petals">
    <path class="gap" d="M24 6 A7.7 7.7 0 0 1 36.73 11.27 A7.7 7.7 0 0 1 42 24 A7.7 7.7 0 0 1 36.73 36.73 A7.7 7.7 0 0 1 24 42 A7.7 7.7 0 0 1 11.27 36.73 A7.7 7.7 0 0 1 6 24 A7.7 7.7 0 0 1 11.27 11.27 A7.7 7.7 0 0 1 24 6 Z"/>
    <path d="M24 6 A7.7 7.7 0 0 1 36.73 11.27 A7.7 7.7 0 0 1 42 24 A7.7 7.7 0 0 1 36.73 36.73 A7.7 7.7 0 0 1 24 42 A7.7 7.7 0 0 1 11.27 36.73 A7.7 7.7 0 0 1 6 24 A7.7 7.7 0 0 1 11.27 11.27 A7.7 7.7 0 0 1 24 6 Z"/>
    </g>
    <g data-part="gem">
    <path class="gap" d="M15 24 A9 9 0 1 0 33 24 A9 9 0 1 0 15 24 Z"/>
    <path d="M15 24 A9 9 0 1 0 33 24 A9 9 0 1 0 15 24 Z"/>
    <path class="ko" d="M20.29 24.12 Q20.79 24.18 20.86 23.68 L20.87 23.59 Q20.92 23.18 21.08 22.79 L21.08 22.79 Q21.24 22.41 21.5 22.08 L21.5 22.08 Q21.75 21.75 22.08 21.5 L22.08 21.5 Q22.41 21.24 22.79 21.08 L22.79 21.08 Q23.18 20.92 23.59 20.87 L23.68 20.86 Q24.18 20.79 24.12 20.29 L23.91 18.69 Q23.82 18.01 23.13 18.1 L23.13 18.1 Q22.44 18.19 21.8 18.45 L21.72 18.49 Q20.99 18.79 20.37 19.27 L20.37 19.27 Q19.75 19.75 19.27 20.37 L19.27 20.37 Q18.79 20.99 18.49 21.72 L18.45 21.8 Q18.19 22.44 18.1 23.13 L18.1 23.13 Q18.01 23.82 18.69 23.91 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="petals">
    <path class="s" d="M24 6 A7.7 7.7 0 0 1 36.73 11.27 A7.7 7.7 0 0 1 42 24 A7.7 7.7 0 0 1 36.73 36.73 A7.7 7.7 0 0 1 24 42 A7.7 7.7 0 0 1 11.27 36.73 A7.7 7.7 0 0 1 6 24 A7.7 7.7 0 0 1 11.27 11.27 A7.7 7.7 0 0 1 24 6 Z"/>
    </g>
    <g data-part="gem">
    <path class="s ac" d="M15 24 A9 9 0 1 0 33 24 A9 9 0 1 0 15 24 Z"/>
    <path d="M19.4 24 L19.56 22.81 L20.02 21.7 L20.75 20.75 L21.7 20.02 L22.81 19.56 L24 19.4"/>
    </g>
    </g>`,
  pen: { 0: [18.8, 7.4] },
  parts: { all: null, petals: "all", gem: "all" },
  motion: [
    { verb: "spin", part: "all", pivot: [24, 24], turns: 0.125, duration: 800, sfx: "sparkle" },
  ],
};
