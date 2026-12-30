// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "seashell", label: "Seashell", group: "Sea animals", story: "Hums the ocean", color: "#FFA08A", accent: "#E0705A",
  body: "ceramic", size: 0.3,
  glass: { front: ["shell"], back: ["foot"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="shell">
    <path class="sh" d="M24 4 C38 4 45 14 44 24 L29.6 39 H18.4 L4 24 C3 14 10 4 24 4 Z" fill="#c17c73" transform="translate(0 1.6)"/>
    <path d="M24 4 C38 4 45 14 44 24 L29.6 39 H18.4 L4 24 C3 14 10 4 24 4 Z" fill="#FFA08A"/>
    <path d="M24 10 L24 34 M13 13 L20.6 33 M35 13 L27.4 33" fill="none" stroke="#c17c73" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="foot">
    <path class="sh" d="M17 37.4 H31 A3 3 0 0 1 34 40.4 V41.6 A3 3 0 0 1 31 44.6 H17 A3 3 0 0 1 14 41.6 V40.4 A3 3 0 0 1 17 37.4 Z" fill="#aa584f" transform="translate(0 1.6)"/>
    <path d="M17 37.4 H31 A3 3 0 0 1 34 40.4 V41.6 A3 3 0 0 1 31 44.6 H17 A3 3 0 0 1 14 41.6 V40.4 A3 3 0 0 1 17 37.4 Z" fill="#E0705A"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="shell">
    <path class="gap" d="M24 4 C38 4 45 14 44 24 L29.6 39 H18.4 L4 24 C3 14 10 4 24 4 Z"/>
    <path d="M24 4 C38 4 45 14 44 24 L29.6 39 H18.4 L4 24 C3 14 10 4 24 4 Z"/>
    <path class="ko" d="M23.9 10 Q22.6 10 22.6 11.3 L22.6 32.7 Q22.6 34 23.9 34 L24.1 34 Q25.4 34 25.4 32.7 L25.4 11.3 Q25.4 10 24.1 10 Z"/>
    <path class="ko" d="M12.9 13.04 Q11.69 13.5 12.15 14.71 L18.83 32.28 Q19.29 33.5 20.5 33.04 L20.7 32.96 Q21.91 32.5 21.45 31.29 L14.77 13.72 Q14.31 12.5 13.1 12.96 Z"/>
    <path class="ko" d="M34.9 12.96 Q33.69 12.5 33.23 13.72 L26.55 31.29 Q26.09 32.5 27.3 32.96 L27.5 33.04 Q28.71 33.5 29.17 32.28 L35.85 14.71 Q36.31 13.5 35.1 13.04 Z"/>
    </g>
    <g data-part="foot">
    <path class="gap" d="M17 37.4 H31 A3 3 0 0 1 34 40.4 V41.6 A3 3 0 0 1 31 44.6 H17 A3 3 0 0 1 14 41.6 V40.4 A3 3 0 0 1 17 37.4 Z"/>
    <path d="M17 37.4 H31 A3 3 0 0 1 34 40.4 V41.6 A3 3 0 0 1 31 44.6 H17 A3 3 0 0 1 14 41.6 V40.4 A3 3 0 0 1 17 37.4 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="shell">
    <path class="s" d="M24 4 C38 4 45 14 44 24 L29.6 39 H18.4 L4 24 C3 14 10 4 24 4 Z"/>
    <path d="M24 10 L24 34 M13 13 L20.6 33 M35 13 L27.4 33"/>
    </g>
    <g data-part="foot">
    <path class="s ac" d="M17 37.4 H31 A3 3 0 0 1 34 40.4 V41.6 A3 3 0 0 1 31 44.6 H17 A3 3 0 0 1 14 41.6 V40.4 A3 3 0 0 1 17 37.4 Z"/>
    </g>
    </g>`,
  pen: { 0: [15.2, 7.4] },
  parts: { all: null, shell: "all", foot: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 44], amp: 8, cycles: 2, tone: "none", sfx: "wind" },
  ],
};
