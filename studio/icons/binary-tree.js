// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "binary-tree", label: "Binary tree", group: "Data structures", story: "Left or right at every turn", color: "#2FC274", accent: "#FF8A3D",
  body: "ui", size: 0.5,
  glass: { front: ["root", "nodes", "leaves"], back: ["wires"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="wires">
    <path class="sh" d="M22.49 7.69 A2 2 0 0 1 25.51 10.31 L12.51 25.31 A2 2 0 0 1 9.49 22.69 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M22.49 7.69 A2 2 0 0 1 25.51 10.31 L12.51 25.31 A2 2 0 0 1 9.49 22.69 Z" fill="#7C8DB5"/>
    <path class="sh" d="M22.49 10.31 A2 2 0 0 1 25.51 7.69 L38.51 22.69 A2 2 0 0 1 35.49 25.31 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M22.49 10.31 A2 2 0 0 1 25.51 7.69 L38.51 22.69 A2 2 0 0 1 35.49 25.31 Z" fill="#7C8DB5"/>
    <path class="sh" d="M9.12 23.32 A2 2 0 0 1 12.88 24.68 L7.48 39.68 A2 2 0 0 1 3.72 38.32 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M9.12 23.32 A2 2 0 0 1 12.88 24.68 L7.48 39.68 A2 2 0 0 1 3.72 38.32 Z" fill="#7C8DB5"/>
    <path class="sh" d="M9.24 24.94 A2 2 0 0 1 12.76 23.06 L20.76 38.06 A2 2 0 0 1 17.24 39.94 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M9.24 24.94 A2 2 0 0 1 12.76 23.06 L20.76 38.06 A2 2 0 0 1 17.24 39.94 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="root">
    <path class="sh" d="M17.6 9 A6.4 6.4 0 1 0 30.4 9 A6.4 6.4 0 1 0 17.6 9 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M17.6 9 A6.4 6.4 0 1 0 30.4 9 A6.4 6.4 0 1 0 17.6 9 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="nodes">
    <path class="sh" d="M5.2 24 A5.8 5.8 0 1 0 16.8 24 A5.8 5.8 0 1 0 5.2 24 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M5.2 24 A5.8 5.8 0 1 0 16.8 24 A5.8 5.8 0 1 0 5.2 24 Z" fill="#2FC274"/>
    <path class="sh" d="M31.2 24 A5.8 5.8 0 1 0 42.8 24 A5.8 5.8 0 1 0 31.2 24 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M31.2 24 A5.8 5.8 0 1 0 42.8 24 A5.8 5.8 0 1 0 31.2 24 Z" fill="#2FC274"/>
    </g>
    <g data-part="leaves">
    <path class="sh" d="M1.6 39.4 A5 5 0 1 0 11.6 39.4 A5 5 0 1 0 1.6 39.4 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M1.6 39.4 A5 5 0 1 0 11.6 39.4 A5 5 0 1 0 1.6 39.4 Z" fill="#2FC274"/>
    <path class="sh" d="M15 39.4 A5 5 0 1 0 25 39.4 A5 5 0 1 0 15 39.4 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M15 39.4 A5 5 0 1 0 25 39.4 A5 5 0 1 0 15 39.4 Z" fill="#2FC274"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="wires">
    <path class="gap" d="M22.49 7.69 A2 2 0 0 1 25.51 10.31 L12.51 25.31 A2 2 0 0 1 9.49 22.69 Z"/>
    <path d="M22.49 7.69 A2 2 0 0 1 25.51 10.31 L12.51 25.31 A2 2 0 0 1 9.49 22.69 Z"/>
    <path class="gap" d="M22.49 10.31 A2 2 0 0 1 25.51 7.69 L38.51 22.69 A2 2 0 0 1 35.49 25.31 Z"/>
    <path d="M22.49 10.31 A2 2 0 0 1 25.51 7.69 L38.51 22.69 A2 2 0 0 1 35.49 25.31 Z"/>
    <path class="gap" d="M9.12 23.32 A2 2 0 0 1 12.88 24.68 L7.48 39.68 A2 2 0 0 1 3.72 38.32 Z"/>
    <path d="M9.12 23.32 A2 2 0 0 1 12.88 24.68 L7.48 39.68 A2 2 0 0 1 3.72 38.32 Z"/>
    <path class="gap" d="M9.24 24.94 A2 2 0 0 1 12.76 23.06 L20.76 38.06 A2 2 0 0 1 17.24 39.94 Z"/>
    <path d="M9.24 24.94 A2 2 0 0 1 12.76 23.06 L20.76 38.06 A2 2 0 0 1 17.24 39.94 Z"/>
    </g>
    <g data-part="root">
    <path class="gap" d="M17.6 9 A6.4 6.4 0 1 0 30.4 9 A6.4 6.4 0 1 0 17.6 9 Z"/>
    <path d="M17.6 9 A6.4 6.4 0 1 0 30.4 9 A6.4 6.4 0 1 0 17.6 9 Z"/>
    </g>
    <g data-part="nodes">
    <path class="gap" d="M5.2 24 A5.8 5.8 0 1 0 16.8 24 A5.8 5.8 0 1 0 5.2 24 Z"/>
    <path d="M5.2 24 A5.8 5.8 0 1 0 16.8 24 A5.8 5.8 0 1 0 5.2 24 Z"/>
    <path class="gap" d="M31.2 24 A5.8 5.8 0 1 0 42.8 24 A5.8 5.8 0 1 0 31.2 24 Z"/>
    <path d="M31.2 24 A5.8 5.8 0 1 0 42.8 24 A5.8 5.8 0 1 0 31.2 24 Z"/>
    </g>
    <g data-part="leaves">
    <path class="gap" d="M1.6 39.4 A5 5 0 1 0 11.6 39.4 A5 5 0 1 0 1.6 39.4 Z"/>
    <path d="M1.6 39.4 A5 5 0 1 0 11.6 39.4 A5 5 0 1 0 1.6 39.4 Z"/>
    <path class="gap" d="M15 39.4 A5 5 0 1 0 25 39.4 A5 5 0 1 0 15 39.4 Z"/>
    <path d="M15 39.4 A5 5 0 1 0 25 39.4 A5 5 0 1 0 15 39.4 Z"/>
    </g>`,
  line: `
    <g data-part="wires">
    <path class="s ac" d="M22.49 7.69 A2 2 0 0 1 25.51 10.31 L12.51 25.31 A2 2 0 0 1 9.49 22.69 Z"/>
    <path class="s ac" d="M22.49 10.31 A2 2 0 0 1 25.51 7.69 L38.51 22.69 A2 2 0 0 1 35.49 25.31 Z"/>
    <path class="s ac" d="M9.12 23.32 A2 2 0 0 1 12.88 24.68 L7.48 39.68 A2 2 0 0 1 3.72 38.32 Z"/>
    <path class="s ac" d="M9.24 24.94 A2 2 0 0 1 12.76 23.06 L20.76 38.06 A2 2 0 0 1 17.24 39.94 Z"/>
    </g>
    <g data-part="root">
    <path class="s ac" d="M17.6 9 A6.4 6.4 0 1 0 30.4 9 A6.4 6.4 0 1 0 17.6 9 Z"/>
    </g>
    <g data-part="nodes">
    <path class="s" d="M5.2 24 A5.8 5.8 0 1 0 16.8 24 A5.8 5.8 0 1 0 5.2 24 Z"/>
    <path class="s" d="M31.2 24 A5.8 5.8 0 1 0 42.8 24 A5.8 5.8 0 1 0 31.2 24 Z"/>
    </g>
    <g data-part="leaves">
    <path class="s" d="M1.6 39.4 A5 5 0 1 0 11.6 39.4 A5 5 0 1 0 1.6 39.4 Z"/>
    <path class="s" d="M15 39.4 A5 5 0 1 0 25 39.4 A5 5 0 1 0 15 39.4 Z"/>
    </g>`,
  pen: { 0: "M24.33 8.62 L10.67 24.38", 1: "M23.67 8.62 L37.33 24.38", 2: "M11.17 23.53 L5.43 39.47", 3: "M10.76 23.56 L19.24 39.44", 4: [20.6, 6.2] },
  parts: { wires: null, root: null, nodes: null, leaves: null },
  motion: [
    { verb: "pop", part: "root", scale: 1.12, sfx: "split" },
    { verb: "pop", part: "nodes", scale: 1.1, sfx: "none", delay: 90 },
    { verb: "pop", part: "leaves", scale: 1.1, sfx: "none", delay: 180 },
  ],
};
