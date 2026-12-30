// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "dependency-graph", label: "Dependency graph", group: "Developer", story: "One pulls the rest", color: "#8B5CF6", accent: "#FF8A3D",
  body: "ui", size: 0.4,
  glass: { front: ["nodes"], back: ["lines", "sides"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="lines">
    <path class="sh" d="M22.49 8.68 A2 2 0 0 1 25.51 11.32 L11.51 27.32 A2 2 0 0 1 8.49 24.68 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M22.49 8.68 A2 2 0 0 1 25.51 11.32 L11.51 27.32 A2 2 0 0 1 8.49 24.68 Z" fill="#A3B1CC"/>
    <path class="sh" d="M22.49 11.32 A2 2 0 0 1 25.51 8.68 L39.51 24.68 A2 2 0 0 1 36.49 27.32 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M22.49 11.32 A2 2 0 0 1 25.51 8.68 L39.51 24.68 A2 2 0 0 1 36.49 27.32 Z" fill="#A3B1CC"/>
    <path class="sh" d="M8.59 27.41 A2 2 0 0 1 11.41 24.59 L25.41 38.59 A2 2 0 0 1 22.59 41.41 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M8.59 27.41 A2 2 0 0 1 11.41 24.59 L25.41 38.59 A2 2 0 0 1 22.59 41.41 Z" fill="#A3B1CC"/>
    <path class="sh" d="M36.59 24.59 A2 2 0 0 1 39.41 27.41 L25.41 41.41 A2 2 0 0 1 22.59 38.59 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M36.59 24.59 A2 2 0 0 1 39.41 27.41 L25.41 41.41 A2 2 0 0 1 22.59 38.59 Z" fill="#A3B1CC"/>
    </g>
    <g data-part="nodes">
    <path class="sh" d="M17.6 9.4 A6.4 6.4 0 1 0 30.4 9.4 A6.4 6.4 0 1 0 17.6 9.4 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M17.6 9.4 A6.4 6.4 0 1 0 30.4 9.4 A6.4 6.4 0 1 0 17.6 9.4 Z" fill="#8B5CF6"/>
    <path class="sh" d="M18.6 39.6 A5.4 5.4 0 1 0 29.4 39.6 A5.4 5.4 0 1 0 18.6 39.6 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M18.6 39.6 A5.4 5.4 0 1 0 29.4 39.6 A5.4 5.4 0 1 0 18.6 39.6 Z" fill="#8B5CF6"/>
    </g>
    <g data-part="sides">
    <path class="sh" d="M3.6 25 A5.8 5.8 0 1 0 15.2 25 A5.8 5.8 0 1 0 3.6 25 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M3.6 25 A5.8 5.8 0 1 0 15.2 25 A5.8 5.8 0 1 0 3.6 25 Z" fill="#FF8A3D"/>
    <path class="sh" d="M32.8 25 A5.8 5.8 0 1 0 44.4 25 A5.8 5.8 0 1 0 32.8 25 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M32.8 25 A5.8 5.8 0 1 0 44.4 25 A5.8 5.8 0 1 0 32.8 25 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="lines">
    <path class="gap" d="M22.49 8.68 A2 2 0 0 1 25.51 11.32 L11.51 27.32 A2 2 0 0 1 8.49 24.68 Z"/>
    <path d="M22.49 8.68 A2 2 0 0 1 25.51 11.32 L11.51 27.32 A2 2 0 0 1 8.49 24.68 Z"/>
    <path class="gap" d="M22.49 11.32 A2 2 0 0 1 25.51 8.68 L39.51 24.68 A2 2 0 0 1 36.49 27.32 Z"/>
    <path d="M22.49 11.32 A2 2 0 0 1 25.51 8.68 L39.51 24.68 A2 2 0 0 1 36.49 27.32 Z"/>
    <path class="gap" d="M8.59 27.41 A2 2 0 0 1 11.41 24.59 L25.41 38.59 A2 2 0 0 1 22.59 41.41 Z"/>
    <path d="M8.59 27.41 A2 2 0 0 1 11.41 24.59 L25.41 38.59 A2 2 0 0 1 22.59 41.41 Z"/>
    <path class="gap" d="M36.59 24.59 A2 2 0 0 1 39.41 27.41 L25.41 41.41 A2 2 0 0 1 22.59 38.59 Z"/>
    <path d="M36.59 24.59 A2 2 0 0 1 39.41 27.41 L25.41 41.41 A2 2 0 0 1 22.59 38.59 Z"/>
    </g>
    <g data-part="nodes">
    <path class="gap" d="M17.6 9.4 A6.4 6.4 0 1 0 30.4 9.4 A6.4 6.4 0 1 0 17.6 9.4 Z"/>
    <path d="M17.6 9.4 A6.4 6.4 0 1 0 30.4 9.4 A6.4 6.4 0 1 0 17.6 9.4 Z"/>
    <path class="gap" d="M18.6 39.6 A5.4 5.4 0 1 0 29.4 39.6 A5.4 5.4 0 1 0 18.6 39.6 Z"/>
    <path d="M18.6 39.6 A5.4 5.4 0 1 0 29.4 39.6 A5.4 5.4 0 1 0 18.6 39.6 Z"/>
    </g>
    <g data-part="sides">
    <path class="gap" d="M3.6 25 A5.8 5.8 0 1 0 15.2 25 A5.8 5.8 0 1 0 3.6 25 Z"/>
    <path d="M3.6 25 A5.8 5.8 0 1 0 15.2 25 A5.8 5.8 0 1 0 3.6 25 Z"/>
    <path class="gap" d="M32.8 25 A5.8 5.8 0 1 0 44.4 25 A5.8 5.8 0 1 0 32.8 25 Z"/>
    <path d="M32.8 25 A5.8 5.8 0 1 0 44.4 25 A5.8 5.8 0 1 0 32.8 25 Z"/>
    </g>`,
  line: `
    <g data-part="lines">
    <path class="s ac" d="M22.49 8.68 A2 2 0 0 1 25.51 11.32 L11.51 27.32 A2 2 0 0 1 8.49 24.68 Z"/>
    <path class="s ac" d="M22.49 11.32 A2 2 0 0 1 25.51 8.68 L39.51 24.68 A2 2 0 0 1 36.49 27.32 Z"/>
    <path class="s ac" d="M8.59 27.41 A2 2 0 0 1 11.41 24.59 L25.41 38.59 A2 2 0 0 1 22.59 41.41 Z"/>
    <path class="s ac" d="M36.59 24.59 A2 2 0 0 1 39.41 27.41 L25.41 41.41 A2 2 0 0 1 22.59 38.59 Z"/>
    </g>
    <g data-part="nodes">
    <path class="s" d="M17.6 9.4 A6.4 6.4 0 1 0 30.4 9.4 A6.4 6.4 0 1 0 17.6 9.4 Z"/>
    <path class="s" d="M18.6 39.6 A5.4 5.4 0 1 0 29.4 39.6 A5.4 5.4 0 1 0 18.6 39.6 Z"/>
    </g>
    <g data-part="sides">
    <path class="s ac" d="M3.6 25 A5.8 5.8 0 1 0 15.2 25 A5.8 5.8 0 1 0 3.6 25 Z"/>
    <path class="s ac" d="M32.8 25 A5.8 5.8 0 1 0 44.4 25 A5.8 5.8 0 1 0 32.8 25 Z"/>
    </g>`,
  pen: { 0: "M24.33 9.62 L9.67 26.38", 1: "M23.67 9.62 L38.33 26.38", 2: "M9.65 25.65 L24.35 40.35", 3: "M38.35 25.65 L23.65 40.35", 4: [21.2, 5.6] },
  parts: { lines: null, nodes: null, sides: null },
  motion: [
    { verb: "pop", part: "nodes", scale: 1.14, sfx: "bubble" },
    { verb: "pop", part: "sides", scale: 1.14, sfx: "none", delay: 120 },
  ],
};
