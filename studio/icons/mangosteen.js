// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mangosteen", label: "Mangosteen", group: "Fruit basket", story: "Snaps in half", color: "#8B5CF6", accent: "#2FC274",
  body: "plant", size: 0.1,
  glass: { front: ["fruit"], back: ["crown"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="crown">
    <path class="sh" d="M12 10.4 A5 5 0 1 0 22 10.4 A5 5 0 1 0 12 10.4 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M12 10.4 A5 5 0 1 0 22 10.4 A5 5 0 1 0 12 10.4 Z" fill="#2FC274"/>
    <path class="sh" d="M19 7.4 A5 5 0 1 0 29 7.4 A5 5 0 1 0 19 7.4 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M19 7.4 A5 5 0 1 0 29 7.4 A5 5 0 1 0 19 7.4 Z" fill="#2FC274"/>
    <path class="sh" d="M26 10.4 A5 5 0 1 0 36 10.4 A5 5 0 1 0 26 10.4 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M26 10.4 A5 5 0 1 0 36 10.4 A5 5 0 1 0 26 10.4 Z" fill="#2FC274"/>
    </g>
    <g data-part="fruit">
    <path class="sh" d="M6.6 27 A17.4 17.4 0 1 0 41.4 27 A17.4 17.4 0 1 0 6.6 27 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M6.6 27 A17.4 17.4 0 1 0 41.4 27 A17.4 17.4 0 1 0 6.6 27 Z" fill="#8B5CF6"/>
    <path d="M16 30 A8 8 0 1 0 32 30 A8 8 0 1 0 16 30 Z" fill="#e5dbfd"/>
    <path d="M24 24 L24 36 M18.6 27 L29.4 33 M29.4 27 L18.6 33" fill="none" stroke="#8B5CF6" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="crown">
    <path class="gap" d="M12 10.4 A5 5 0 1 0 22 10.4 A5 5 0 1 0 12 10.4 Z"/>
    <path d="M12 10.4 A5 5 0 1 0 22 10.4 A5 5 0 1 0 12 10.4 Z"/>
    <path class="gap" d="M19 7.4 A5 5 0 1 0 29 7.4 A5 5 0 1 0 19 7.4 Z"/>
    <path d="M19 7.4 A5 5 0 1 0 29 7.4 A5 5 0 1 0 19 7.4 Z"/>
    <path class="gap" d="M26 10.4 A5 5 0 1 0 36 10.4 A5 5 0 1 0 26 10.4 Z"/>
    <path d="M26 10.4 A5 5 0 1 0 36 10.4 A5 5 0 1 0 26 10.4 Z"/>
    </g>
    <g data-part="fruit">
    <path class="gap" d="M6.6 27 A17.4 17.4 0 1 0 41.4 27 A17.4 17.4 0 1 0 6.6 27 Z"/>
    <path d="M6.6 27 A17.4 17.4 0 1 0 41.4 27 A17.4 17.4 0 1 0 6.6 27 Z"/>
    <path class="ko" d="M16 30 A8 8 0 1 0 32 30 A8 8 0 1 0 16 30 Z"/>
    <path class="ko" d="M23.93 24 Q23.03 24 23.03 24.9 L23.03 35.1 Q23.03 36 23.93 36 L24.07 36 Q24.97 36 24.97 35.1 L24.97 24.9 Q24.97 24 24.07 24 Z"/>
    <path class="ko" d="M18.57 27.06 Q18.13 27.85 18.91 28.29 L28.14 33.41 Q28.93 33.85 29.37 33.06 L29.43 32.94 Q29.87 32.15 29.09 31.71 L19.86 26.59 Q19.07 26.15 18.63 26.94 Z"/>
    <path class="ko" d="M29.37 26.94 Q28.93 26.15 28.14 26.59 L18.91 31.71 Q18.13 32.15 18.57 32.94 L18.63 33.06 Q19.07 33.85 19.86 33.41 L29.09 28.29 Q29.87 27.85 29.43 27.06 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="crown">
    <path class="s ac" d="M12 10.4 A5 5 0 1 0 22 10.4 A5 5 0 1 0 12 10.4 Z"/>
    <path class="s ac" d="M19 7.4 A5 5 0 1 0 29 7.4 A5 5 0 1 0 19 7.4 Z"/>
    <path class="s ac" d="M26 10.4 A5 5 0 1 0 36 10.4 A5 5 0 1 0 26 10.4 Z"/>
    </g>
    <g data-part="fruit">
    <path class="s" d="M6.6 27 A17.4 17.4 0 1 0 41.4 27 A17.4 17.4 0 1 0 6.6 27 Z"/>
    <path class="s lt" d="M16 30 A8 8 0 1 0 32 30 A8 8 0 1 0 16 30 Z"/>
    <path d="M24 24 L24 36 M18.6 27 L29.4 33 M29.4 27 L18.6 33"/>
    </g>
    </g>`,
  pen: { 3: [55.4, 7.4] },
  parts: { all: null, crown: "all", fruit: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2.4, sfx: "crunch" },
  ],
};
