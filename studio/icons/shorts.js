// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "shorts", label: "Shorts", group: "Clothing", story: "Swish", color: "#4A90FF",
  body: "cloth", size: 0.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="shorts">
    <path class="sh" d="M7 7 H41 L45 36 A2 2 0 0 1 43 38.4 H28 L24 22 L20 38.4 H5 A2 2 0 0 1 3 36 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M7 7 H41 L45 36 A2 2 0 0 1 43 38.4 H28 L24 22 L20 38.4 H5 A2 2 0 0 1 3 36 Z" fill="#4A90FF"/>
    <path d="M7.4 13.6 L40.6 13.6" fill="none" stroke="#3b70c9" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="shorts">
    <path class="gap" d="M7 7 H41 L45 36 A2 2 0 0 1 43 38.4 H28 L24 22 L20 38.4 H5 A2 2 0 0 1 3 36 Z"/>
    <path d="M7 7 H41 L45 36 A2 2 0 0 1 43 38.4 H28 L24 22 L20 38.4 H5 A2 2 0 0 1 3 36 Z"/>
    <path class="ko" d="M7.4 13.7 Q7.4 15 8.7 15 L39.3 15 Q40.6 15 40.6 13.7 L40.6 13.5 Q40.6 12.2 39.3 12.2 L8.7 12.2 Q7.4 12.2 7.4 13.5 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="shorts">
    <path class="s" d="M7 7 H41 L45 36 A2 2 0 0 1 43 38.4 H28 L24 22 L20 38.4 H5 A2 2 0 0 1 3 36 Z"/>
    <path d="M7.4 13.6 L40.6 13.6"/>
    </g>
    </g>`,
  pen: { 0: [24.8, 7.4] },
  parts: { all: null, shorts: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 8], amp: 8, cycles: 2, tone: "none", sfx: "rustle" },
  ],
};
