// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "signpost-wood", label: "Signpost wood", group: "Camping", story: "Points two ways", color: "#C98A3A", accent: "#2FC274",
  body: "wood", size: 1.4,
  glass: { front: ["a"], back: ["post", "b"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="post">
    <path class="sh" d="M23 3 H25 A2 2 0 0 1 27 5 V42.4 A2 2 0 0 1 25 44.4 H23 A2 2 0 0 1 21 42.4 V5 A2 2 0 0 1 23 3 Z" fill="#6a4534" transform="translate(0 1.6)"/>
    <path d="M23 3 H25 A2 2 0 0 1 27 5 V42.4 A2 2 0 0 1 25 44.4 H23 A2 2 0 0 1 21 42.4 V5 A2 2 0 0 1 23 3 Z" fill="#8A5636"/>
    </g>
    <g data-part="a">
    <path class="sh" d="M10 8 H36 L43 14 L36 20 H10 A1.6 1.6 0 0 1 8.4 18.4 V9.6 A1.6 1.6 0 0 1 10 8 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M10 8 H36 L43 14 L36 20 H10 A1.6 1.6 0 0 1 8.4 18.4 V9.6 A1.6 1.6 0 0 1 10 8 Z" fill="#C98A3A"/>
    </g>
    <g data-part="b">
    <path class="sh" d="M38 23 H12 L5 29 L12 35 H38 A1.6 1.6 0 0 0 39.6 33.4 V24.6 A1.6 1.6 0 0 0 38 23 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M38 23 H12 L5 29 L12 35 H38 A1.6 1.6 0 0 0 39.6 33.4 V24.6 A1.6 1.6 0 0 0 38 23 Z" fill="#2FC274"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="post">
    <path class="gap" d="M23 3 H25 A2 2 0 0 1 27 5 V42.4 A2 2 0 0 1 25 44.4 H23 A2 2 0 0 1 21 42.4 V5 A2 2 0 0 1 23 3 Z"/>
    <path d="M23 3 H25 A2 2 0 0 1 27 5 V42.4 A2 2 0 0 1 25 44.4 H23 A2 2 0 0 1 21 42.4 V5 A2 2 0 0 1 23 3 Z"/>
    </g>
    <g data-part="a">
    <path class="gap" d="M10 8 H36 L43 14 L36 20 H10 A1.6 1.6 0 0 1 8.4 18.4 V9.6 A1.6 1.6 0 0 1 10 8 Z"/>
    <path d="M10 8 H36 L43 14 L36 20 H10 A1.6 1.6 0 0 1 8.4 18.4 V9.6 A1.6 1.6 0 0 1 10 8 Z"/>
    </g>
    <g data-part="b">
    <path class="gap" d="M38 23 H12 L5 29 L12 35 H38 A1.6 1.6 0 0 0 39.6 33.4 V24.6 A1.6 1.6 0 0 0 38 23 Z"/>
    <path d="M38 23 H12 L5 29 L12 35 H38 A1.6 1.6 0 0 0 39.6 33.4 V24.6 A1.6 1.6 0 0 0 38 23 Z"/>
    </g>`,
  line: `
    <g data-part="post">
    <path class="s ac" d="M23 3 H25 A2 2 0 0 1 27 5 V42.4 A2 2 0 0 1 25 44.4 H23 A2 2 0 0 1 21 42.4 V5 A2 2 0 0 1 23 3 Z"/>
    </g>
    <g data-part="a">
    <path class="s" d="M10 8 H36 L43 14 L36 20 H10 A1.6 1.6 0 0 1 8.4 18.4 V9.6 A1.6 1.6 0 0 1 10 8 Z"/>
    </g>
    <g data-part="b">
    <path class="s ac" d="M38 23 H12 L5 29 L12 35 H38 A1.6 1.6 0 0 0 39.6 33.4 V24.6 A1.6 1.6 0 0 0 38 23 Z"/>
    </g>`,
  pen: { 1: [74.6, 6.2], 2: [74, 6.2] },
  parts: { post: null, a: null, b: null },
  motion: [
    { verb: "ring", part: "a", pivot: [24, 14], amp: 7, cycles: 2, tone: "none", sfx: "chop" },
    { verb: "ring", part: "b", pivot: [24, 29], amp: -7, cycles: 2, tone: "none", sfx: "none", delay: 90 },
  ],
};
