// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "forest", label: "Forest", group: "Parks & fairs", story: "Trees whisper", color: "#2FC274", accent: "#1E8A5A",
  body: "plant", size: 5,
  glass: { front: ["front"], back: ["back"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="back">
    <path class="sh" d="M34.6 7 L44 29 H40 L45 38 H36.6 V44 H32 V20 Z" fill="#1a6b4f" transform="translate(0 1.6)"/>
    <path d="M34.6 7 L44 29 H40 L45 38 H36.6 V44 H32 V20 Z" fill="#1E8A5A"/>
    </g>
    <g data-part="front">
    <path class="sh" d="M17 3.6 L27 18 H23.4 L31 29 H27 L33 38 H20 V44.4 H14 V38 H3 L8 29 H4 L11 18 H7.4 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M17 3.6 L27 18 H23.4 L31 29 H27 L33 38 H20 V44.4 H14 V38 H3 L8 29 H4 L11 18 H7.4 Z" fill="#2FC274"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="back">
    <path class="gap" d="M34.6 7 L44 29 H40 L45 38 H36.6 V44 H32 V20 Z"/>
    <path d="M34.6 7 L44 29 H40 L45 38 H36.6 V44 H32 V20 Z"/>
    </g>
    <g data-part="front">
    <path class="gap" d="M17 3.6 L27 18 H23.4 L31 29 H27 L33 38 H20 V44.4 H14 V38 H3 L8 29 H4 L11 18 H7.4 Z"/>
    <path d="M17 3.6 L27 18 H23.4 L31 29 H27 L33 38 H20 V44.4 H14 V38 H3 L8 29 H4 L11 18 H7.4 Z"/>
    </g>`,
  line: `
    <g data-part="back">
    <path class="s ac" d="M34.6 7 L44 29 H40 L45 38 H36.6 V44 H32 V20 Z"/>
    </g>
    <g data-part="front">
    <path class="s" d="M17 3.6 L27 18 H23.4 L31 29 H27 L33 38 H20 V44.4 H14 V38 H3 L8 29 H4 L11 18 H7.4 Z"/>
    </g>`,
  pen: { 1: [8, 7.4] },
  parts: { back: null, front: null },
  motion: [
    { verb: "ring", part: "front", pivot: [17, 44], amp: 5, cycles: 2, tone: "none", sfx: "wind" },
    { verb: "ring", part: "back", pivot: [38, 44], amp: 5, cycles: 2, tone: "none", sfx: "none", delay: 100 },
  ],
};
