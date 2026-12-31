// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "asparagus", label: "Asparagus", group: "Fruit basket", story: "Snaps clean", color: "#2FC274", accent: "#FF5C93",
  body: "plant", size: 0.1,
  glass: { front: ["spears"], back: ["band"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="spears">
    <path class="sh" d="M12 7 C17 12 17.4 15 16 19 V42 A2 2 0 0 1 14 44 H10 A2 2 0 0 1 8 42 V19 C6.6 15 7 12 12 7 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M12 7 C17 12 17.4 15 16 19 V42 A2 2 0 0 1 14 44 H10 A2 2 0 0 1 8 42 V19 C6.6 15 7 12 12 7 Z" fill="#2FC274"/>
    <path class="sh" d="M24 3 C29 8 29.4 15 28 19 V42 A2 2 0 0 1 26 44 H22 A2 2 0 0 1 20 42 V19 C18.6 15 19 8 24 3 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M24 3 C29 8 29.4 15 28 19 V42 A2 2 0 0 1 26 44 H22 A2 2 0 0 1 20 42 V19 C18.6 15 19 8 24 3 Z" fill="#2FC274"/>
    <path class="sh" d="M36 7 C41 12 41.4 15 40 19 V42 A2 2 0 0 1 38 44 H34 A2 2 0 0 1 32 42 V19 C30.6 15 31 12 36 7 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M36 7 C41 12 41.4 15 40 19 V42 A2 2 0 0 1 38 44 H34 A2 2 0 0 1 32 42 V19 C30.6 15 31 12 36 7 Z" fill="#2FC274"/>
    </g>
    <g data-part="band">
    <path class="sh" d="M7.2 28 H40.8 A2.2 2.2 0 0 1 43 30.2 V32.8 A2.2 2.2 0 0 1 40.8 35 H7.2 A2.2 2.2 0 0 1 5 32.8 V30.2 A2.2 2.2 0 0 1 7.2 28 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M7.2 28 H40.8 A2.2 2.2 0 0 1 43 30.2 V32.8 A2.2 2.2 0 0 1 40.8 35 H7.2 A2.2 2.2 0 0 1 5 32.8 V30.2 A2.2 2.2 0 0 1 7.2 28 Z" fill="#FF5C93"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="spears">
    <path class="gap" d="M12 7 C17 12 17.4 15 16 19 V42 A2 2 0 0 1 14 44 H10 A2 2 0 0 1 8 42 V19 C6.6 15 7 12 12 7 Z"/>
    <path d="M12 7 C17 12 17.4 15 16 19 V42 A2 2 0 0 1 14 44 H10 A2 2 0 0 1 8 42 V19 C6.6 15 7 12 12 7 Z"/>
    <path class="gap" d="M24 3 C29 8 29.4 15 28 19 V42 A2 2 0 0 1 26 44 H22 A2 2 0 0 1 20 42 V19 C18.6 15 19 8 24 3 Z"/>
    <path d="M24 3 C29 8 29.4 15 28 19 V42 A2 2 0 0 1 26 44 H22 A2 2 0 0 1 20 42 V19 C18.6 15 19 8 24 3 Z"/>
    <path class="gap" d="M36 7 C41 12 41.4 15 40 19 V42 A2 2 0 0 1 38 44 H34 A2 2 0 0 1 32 42 V19 C30.6 15 31 12 36 7 Z"/>
    <path d="M36 7 C41 12 41.4 15 40 19 V42 A2 2 0 0 1 38 44 H34 A2 2 0 0 1 32 42 V19 C30.6 15 31 12 36 7 Z"/>
    </g>
    <g data-part="band">
    <path class="gap" d="M7.2 28 H40.8 A2.2 2.2 0 0 1 43 30.2 V32.8 A2.2 2.2 0 0 1 40.8 35 H7.2 A2.2 2.2 0 0 1 5 32.8 V30.2 A2.2 2.2 0 0 1 7.2 28 Z"/>
    <path d="M7.2 28 H40.8 A2.2 2.2 0 0 1 43 30.2 V32.8 A2.2 2.2 0 0 1 40.8 35 H7.2 A2.2 2.2 0 0 1 5 32.8 V30.2 A2.2 2.2 0 0 1 7.2 28 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="spears">
    <path class="s" d="M12 7 C17 12 17.4 15 16 19 V42 A2 2 0 0 1 14 44 H10 A2 2 0 0 1 8 42 V19 C6.6 15 7 12 12 7 Z"/>
    <path class="s" d="M24 3 C29 8 29.4 15 28 19 V42 A2 2 0 0 1 26 44 H22 A2 2 0 0 1 20 42 V19 C18.6 15 19 8 24 3 Z"/>
    <path class="s" d="M36 7 C41 12 41.4 15 40 19 V42 A2 2 0 0 1 38 44 H34 A2 2 0 0 1 32 42 V19 C30.6 15 31 12 36 7 Z"/>
    </g>
    <g data-part="band">
    <path class="s ac" d="M7.2 28 H40.8 A2.2 2.2 0 0 1 43 30.2 V32.8 A2.2 2.2 0 0 1 40.8 35 H7.2 A2.2 2.2 0 0 1 5 32.8 V30.2 A2.2 2.2 0 0 1 7.2 28 Z"/>
    </g>
    </g>`,
  pen: { 0: [4.4, 6.2], 1: "M22.96 4.43 L24.12 14.23 Q24.18 14.76 24.09 15.3 Q24 15.83 24 16.37 L24 42.7", 2: [4.4, 6.2], 3: "M6.3 31.5 L41.7 31.5" },
  parts: { all: null, spears: "all", band: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 44], amp: 6, cycles: 2, tone: "none", sfx: "snip" },
  ],
};
