// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "lotus", label: "Lotus", group: "Plants", story: "Opens at dawn", color: "#FF5C93", accent: "#D93F7F",
  body: "plant", size: 0.2,
  glass: { front: ["side", "mid"], back: ["back"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="back">
    <path class="sh" d="M13 12 C19 15 22 22 22 30 L9 33 C6 25 8 17 13 12 Z" fill="#a5346a" transform="translate(0 1.6)"/>
    <path d="M13 12 C19 15 22 22 22 30 L9 33 C6 25 8 17 13 12 Z" fill="#D93F7F"/>
    <path class="sh" d="M35 12 C29 15 26 22 26 30 L39 33 C42 25 40 17 35 12 Z" fill="#a5346a" transform="translate(0 1.6)"/>
    <path d="M35 12 C29 15 26 22 26 30 L39 33 C42 25 40 17 35 12 Z" fill="#D93F7F"/>
    </g>
    <g data-part="side">
    <path class="sh" d="M2.6 23 C10 23 17 28 20 38 C11 39.6 4 34 2.6 23 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M2.6 23 C10 23 17 28 20 38 C11 39.6 4 34 2.6 23 Z" fill="#FF5C93"/>
    <path class="sh" d="M45.4 23 C38 23 31 28 28 38 C37 39.6 44 34 45.4 23 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M45.4 23 C38 23 31 28 28 38 C37 39.6 44 34 45.4 23 Z" fill="#FF5C93"/>
    </g>
    <g data-part="mid">
    <path class="sh" d="M24 6 C31 13 33 22 31 30 C29.6 35 27 38 24 39.6 C21 38 18.4 35 17 30 C15 22 17 13 24 6 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M24 6 C31 13 33 22 31 30 C29.6 35 27 38 24 39.6 C21 38 18.4 35 17 30 C15 22 17 13 24 6 Z" fill="#FF5C93"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="back">
    <path class="gap" d="M13 12 C19 15 22 22 22 30 L9 33 C6 25 8 17 13 12 Z"/>
    <path d="M13 12 C19 15 22 22 22 30 L9 33 C6 25 8 17 13 12 Z"/>
    <path class="gap" d="M35 12 C29 15 26 22 26 30 L39 33 C42 25 40 17 35 12 Z"/>
    <path d="M35 12 C29 15 26 22 26 30 L39 33 C42 25 40 17 35 12 Z"/>
    </g>
    <g data-part="side">
    <path class="gap" d="M2.6 23 C10 23 17 28 20 38 C11 39.6 4 34 2.6 23 Z"/>
    <path d="M2.6 23 C10 23 17 28 20 38 C11 39.6 4 34 2.6 23 Z"/>
    <path class="gap" d="M45.4 23 C38 23 31 28 28 38 C37 39.6 44 34 45.4 23 Z"/>
    <path d="M45.4 23 C38 23 31 28 28 38 C37 39.6 44 34 45.4 23 Z"/>
    </g>
    <g data-part="mid">
    <path class="gap" d="M24 6 C31 13 33 22 31 30 C29.6 35 27 38 24 39.6 C21 38 18.4 35 17 30 C15 22 17 13 24 6 Z"/>
    <path d="M24 6 C31 13 33 22 31 30 C29.6 35 27 38 24 39.6 C21 38 18.4 35 17 30 C15 22 17 13 24 6 Z"/>
    </g>`,
  line: `
    <g data-part="back">
    <path class="s ac" d="M13 12 C19 15 22 22 22 30 L9 33 C6 25 8 17 13 12 Z"/>
    <path class="s ac" d="M35 12 C29 15 26 22 26 30 L39 33 C42 25 40 17 35 12 Z"/>
    </g>
    <g data-part="side">
    <path class="s" d="M2.6 23 C10 23 17 28 20 38 C11 39.6 4 34 2.6 23 Z"/>
    <path class="s" d="M45.4 23 C38 23 31 28 28 38 C37 39.6 44 34 45.4 23 Z"/>
    </g>
    <g data-part="mid">
    <path class="s" d="M24 6 C31 13 33 22 31 30 C29.6 35 27 38 24 39.6 C21 38 18.4 35 17 30 C15 22 17 13 24 6 Z"/>
    </g>`,
  pen: { 0: [49.4, 5.6], 1: [49.4, 5.6], 2: "M19.16 36.93 L15.24 34.25 Q11.33 31.57 8.2 28 L4.14 23.38", 3: "M28.84 36.93 L32.76 34.25 Q36.67 31.57 39.8 28 L43.86 23.38" },
  parts: { back: null, side: null, mid: null },
  motion: [
    { verb: "pop", part: "side", scale: 1.08, sfx: "flute" },
    { verb: "pop", part: "back", scale: 1.08, sfx: "none", delay: 110 },
  ],
};
