// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tree-house", label: "Tree house", group: "Buildings", story: "The ladder creaks", color: "#C98A3A", accent: "#2FC274",
  body: "wood", size: 3,
  glass: { front: ["body", "tree"], back: ["top"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="tree">
    <path class="sh" d="M20 31 H28 V41 L31 44.6 H17 L20 41 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M20 31 H28 V41 L31 44.6 H17 L20 41 Z" fill="#2FC274"/>
    <path class="sh" d="M2.4 25 A5 5 0 1 0 12.4 25 A5 5 0 1 0 2.4 25 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M2.4 25 A5 5 0 1 0 12.4 25 A5 5 0 1 0 2.4 25 Z" fill="#2FC274"/>
    <path class="sh" d="M35.6 25 A5 5 0 1 0 45.6 25 A5 5 0 1 0 35.6 25 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M35.6 25 A5 5 0 1 0 45.6 25 A5 5 0 1 0 35.6 25 Z" fill="#2FC274"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M14 16 H34 A2 2 0 0 1 36 18 V28 A2 2 0 0 1 34 30 H14 A2 2 0 0 1 12 28 V18 A2 2 0 0 1 14 16 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M14 16 H34 A2 2 0 0 1 36 18 V28 A2 2 0 0 1 34 30 H14 A2 2 0 0 1 12 28 V18 A2 2 0 0 1 14 16 Z" fill="#C98A3A"/>
    <path d="M20.6 30 V22.4 A3.4 3.4 0 0 1 27.4 22.4 V30 Z" fill="#f3e5d4"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M22.01 5.07 Q24 3.4 25.99 5.07 L38.62 15.64 Q40 16.8 38.2 16.8 L9.8 16.8 Q8 16.8 9.38 15.64 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M22.01 5.07 Q24 3.4 25.99 5.07 L38.62 15.64 Q40 16.8 38.2 16.8 L9.8 16.8 Q8 16.8 9.38 15.64 Z" fill="#FF5263"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="tree">
    <path class="gap" d="M20 31 H28 V41 L31 44.6 H17 L20 41 Z"/>
    <path d="M20 31 H28 V41 L31 44.6 H17 L20 41 Z"/>
    <path class="gap" d="M2.4 25 A5 5 0 1 0 12.4 25 A5 5 0 1 0 2.4 25 Z"/>
    <path d="M2.4 25 A5 5 0 1 0 12.4 25 A5 5 0 1 0 2.4 25 Z"/>
    <path class="gap" d="M35.6 25 A5 5 0 1 0 45.6 25 A5 5 0 1 0 35.6 25 Z"/>
    <path d="M35.6 25 A5 5 0 1 0 45.6 25 A5 5 0 1 0 35.6 25 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M14 16 H34 A2 2 0 0 1 36 18 V28 A2 2 0 0 1 34 30 H14 A2 2 0 0 1 12 28 V18 A2 2 0 0 1 14 16 Z"/>
    <path d="M14 16 H34 A2 2 0 0 1 36 18 V28 A2 2 0 0 1 34 30 H14 A2 2 0 0 1 12 28 V18 A2 2 0 0 1 14 16 Z"/>
    <path class="ko" d="M20.6 30 V22.4 A3.4 3.4 0 0 1 27.4 22.4 V30 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M22.01 5.07 Q24 3.4 25.99 5.07 L38.62 15.64 Q40 16.8 38.2 16.8 L9.8 16.8 Q8 16.8 9.38 15.64 Z"/>
    <path d="M22.01 5.07 Q24 3.4 25.99 5.07 L38.62 15.64 Q40 16.8 38.2 16.8 L9.8 16.8 Q8 16.8 9.38 15.64 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="tree">
    <path class="s ac" d="M20 31 H28 V41 L31 44.6 H17 L20 41 Z"/>
    <path class="s ac" d="M2.4 25 A5 5 0 1 0 12.4 25 A5 5 0 1 0 2.4 25 Z"/>
    <path class="s ac" d="M35.6 25 A5 5 0 1 0 45.6 25 A5 5 0 1 0 35.6 25 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M14 16 H34 A2 2 0 0 1 36 18 V28 A2 2 0 0 1 34 30 H14 A2 2 0 0 1 12 28 V18 A2 2 0 0 1 14 16 Z"/>
    <path class="s lt" d="M20.6 30 V22.4 A3.4 3.4 0 0 1 27.4 22.4 V30 Z"/>
    </g>
    <g data-part="top">
    <path class="s ac" d="M22.01 5.07 Q24 3.4 25.99 5.07 L38.62 15.64 Q40 16.8 38.2 16.8 L9.8 16.8 Q8 16.8 9.38 15.64 Z"/>
    </g>
    </g>`,
  pen: { 0: [24.8, 6.2], 5: [6.8, 6.2] },
  parts: { all: null, tree: "all", body: "all", top: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 44], amp: 5, cycles: 2, tone: "none", sfx: "chop" },
  ],
};
