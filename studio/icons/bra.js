// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bra", label: "Bra", group: "Clothing", story: "Hooks on", color: "#FF5C93",
  body: "cloth", size: 0.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="bra">
    <path class="sh" d="M9 5 L12 18 C17 18 22 21 24 27 C26 21 31 18 36 18 L39 5 H42.4 L41 20 L44 26 C44 36 39 40 33 40 C28 40 25 38 24 35 C23 38 20 40 15 40 C9 40 4 36 4 26 L7 20 L5.6 5 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M9 5 L12 18 C17 18 22 21 24 27 C26 21 31 18 36 18 L39 5 H42.4 L41 20 L44 26 C44 36 39 40 33 40 C28 40 25 38 24 35 C23 38 20 40 15 40 C9 40 4 36 4 26 L7 20 L5.6 5 Z" fill="#FF5C93"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="bra">
    <path class="gap" d="M9 5 L12 18 C17 18 22 21 24 27 C26 21 31 18 36 18 L39 5 H42.4 L41 20 L44 26 C44 36 39 40 33 40 C28 40 25 38 24 35 C23 38 20 40 15 40 C9 40 4 36 4 26 L7 20 L5.6 5 Z"/>
    <path d="M9 5 L12 18 C17 18 22 21 24 27 C26 21 31 18 36 18 L39 5 H42.4 L41 20 L44 26 C44 36 39 40 33 40 C28 40 25 38 24 35 C23 38 20 40 15 40 C9 40 4 36 4 26 L7 20 L5.6 5 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="bra">
    <path class="s" d="M9 5 L12 18 C17 18 22 21 24 27 C26 21 31 18 36 18 L39 5 H42.4 L41 20 L44 26 C44 36 39 40 33 40 C28 40 25 38 24 35 C23 38 20 40 15 40 C9 40 4 36 4 26 L7 20 L5.6 5 Z"/>
    </g>
    </g>`,
  pen: { 0: [66.8, 7.4] },
  parts: { all: null, bra: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2, material: "soft" },
  ],
};
