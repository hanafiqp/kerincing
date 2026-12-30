// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "shapes-unite", label: "Shapes unite", group: "Align & arrange", story: "Two shapes melt into one", color: "#5B7CFF",
  body: "rubber", size: 0.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="shape">
    <path class="sh" d="M4 8.4 Q4 4 8.4 4 L24.6 4 Q29 4 29 8.4 L29 15.6 Q29 17 30.4 17 L39.6 17 Q44 17 44 21.4 L44 39.6 Q44 44 39.6 44 L21.4 44 Q17 44 17 39.6 L17 30.4 Q17 29 15.6 29 L8.4 29 Q4 29 4 24.6 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M4 8.4 Q4 4 8.4 4 L24.6 4 Q29 4 29 8.4 L29 15.6 Q29 17 30.4 17 L39.6 17 Q44 17 44 21.4 L44 39.6 Q44 44 39.6 44 L21.4 44 Q17 44 17 39.6 L17 30.4 Q17 29 15.6 29 L8.4 29 Q4 29 4 24.6 Z" fill="#5B7CFF"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="shape">
    <path class="gap" d="M4 8.4 Q4 4 8.4 4 L24.6 4 Q29 4 29 8.4 L29 15.6 Q29 17 30.4 17 L39.6 17 Q44 17 44 21.4 L44 39.6 Q44 44 39.6 44 L21.4 44 Q17 44 17 39.6 L17 30.4 Q17 29 15.6 29 L8.4 29 Q4 29 4 24.6 Z"/>
    <path d="M4 8.4 Q4 4 8.4 4 L24.6 4 Q29 4 29 8.4 L29 15.6 Q29 17 30.4 17 L39.6 17 Q44 17 44 21.4 L44 39.6 Q44 44 39.6 44 L21.4 44 Q17 44 17 39.6 L17 30.4 Q17 29 15.6 29 L8.4 29 Q4 29 4 24.6 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="shape">
    <path class="s" d="M4 8.4 Q4 4 8.4 4 L24.6 4 Q29 4 29 8.4 L29 15.6 Q29 17 30.4 17 L39.6 17 Q44 17 44 21.4 L44 39.6 Q44 44 39.6 44 L21.4 44 Q17 44 17 39.6 L17 30.4 Q17 29 15.6 29 L8.4 29 Q4 29 4 24.6 Z"/>
    </g>
    </g>`,
  pen: { 0: [41.6, 7.4] },
  parts: { all: null, shape: "all" },
  motion: [
    { verb: "pop", part: "all", scale: 1.1, sfx: "merge" },
  ],
};
