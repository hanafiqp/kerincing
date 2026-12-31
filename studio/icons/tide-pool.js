// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tide-pool", label: "Tide pool", group: "Sights", story: "Something moves in there", color: "#F2C063", accent: "#16B8C4",
  body: "water", size: 1.4,
  glass: { front: ["rocks"], back: [], top: ["pool"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="rocks">
    <path class="sh" d="M3.6 26 C5 16 14 9 24 9 C35 9 43 16 44.4 26 C45 37 36 43 24 43 C12 43 3 37 3.6 26 Z" fill="#b79356" transform="translate(0 1.6)"/>
    <path d="M3.6 26 C5 16 14 9 24 9 C35 9 43 16 44.4 26 C45 37 36 43 24 43 C12 43 3 37 3.6 26 Z" fill="#F2C063"/>
    </g>
    <g data-part="pool">
    <path class="sh" d="M10 26 C11 19 17 15 24 15 C31 15 37 19 38 26 C38 33 32 37 24 37 C16 37 10 33 10 26 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M10 26 C11 19 17 15 24 15 C31 15 37 19 38 26 C38 33 32 37 24 37 C16 37 10 33 10 26 Z" fill="#16B8C4"/>
    <path d="M24 19 L26.06 23.17 L30.66 23.84 L27.33 27.08 L28.11 31.66 L24 29.5 L19.89 31.66 L20.67 27.08 L17.34 23.84 L21.94 23.17 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="rocks">
    <path class="gap" d="M3.6 26 C5 16 14 9 24 9 C35 9 43 16 44.4 26 C45 37 36 43 24 43 C12 43 3 37 3.6 26 Z"/>
    <path d="M3.6 26 C5 16 14 9 24 9 C35 9 43 16 44.4 26 C45 37 36 43 24 43 C12 43 3 37 3.6 26 Z"/>
    </g>
    <g data-part="pool">
    <path class="gap" d="M10 26 C11 19 17 15 24 15 C31 15 37 19 38 26 C38 33 32 37 24 37 C16 37 10 33 10 26 Z"/>
    <path d="M10 26 C11 19 17 15 24 15 C31 15 37 19 38 26 C38 33 32 37 24 37 C16 37 10 33 10 26 Z"/>
    <path class="ko" d="M24 19 L26.06 23.17 L30.66 23.84 L27.33 27.08 L28.11 31.66 L24 29.5 L19.89 31.66 L20.67 27.08 L17.34 23.84 L21.94 23.17 Z"/>
    </g>`,
  line: `
    <g data-part="rocks">
    <path class="s" d="M3.6 26 C5 16 14 9 24 9 C35 9 43 16 44.4 26 C45 37 36 43 24 43 C12 43 3 37 3.6 26 Z"/>
    </g>
    <g data-part="pool">
    <path class="s ac" d="M10 26 C11 19 17 15 24 15 C31 15 37 19 38 26 C38 33 32 37 24 37 C16 37 10 33 10 26 Z"/>
    <path class="s lt" d="M24 19 L26.06 23.17 L30.66 23.84 L27.33 27.08 L28.11 31.66 L24 29.5 L19.89 31.66 L20.67 27.08 L17.34 23.84 L21.94 23.17 Z"/>
    </g>`,
  pen: { 0: [44, 7.4] },
  parts: { rocks: null, pool: null },
  motion: [
    { verb: "press", part: "pool", depth: 2, sfx: "bubble" },
  ],
};
