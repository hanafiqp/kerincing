// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cone", label: "Cone", group: "Basic shapes", story: "Wobbles on its base", color: "#2FC274",
  body: "plastic", size: 1,
  glass: { front: ["cone"], back: ["rim"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cone">
    <path class="sh" d="M26.7 5.2 L41.6 34.6 C42 41 34 44 24 44 C14 44 6 41 6.4 34.6 L21.3 5.2 A3 3 0 0 1 26.7 5.2 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M26.7 5.2 L41.6 34.6 C42 41 34 44 24 44 C14 44 6 41 6.4 34.6 L21.3 5.2 A3 3 0 0 1 26.7 5.2 Z" fill="#2FC274"/>
    </g>
    <g data-part="rim">
    <path class="sh" d="M6.4 35 A17.6 6 0 0 0 41.6 35 L40.2 32.2 A16.4 5.4 0 0 1 7.8 32.2 Z" fill="#67a88d" transform="translate(0 1.6)"/>
    <path d="M6.4 35 A17.6 6 0 0 0 41.6 35 L40.2 32.2 A16.4 5.4 0 0 1 7.8 32.2 Z" fill="#86dcae"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cone">
    <path class="gap" d="M26.7 5.2 L41.6 34.6 C42 41 34 44 24 44 C14 44 6 41 6.4 34.6 L21.3 5.2 A3 3 0 0 1 26.7 5.2 Z"/>
    <path d="M26.7 5.2 L41.6 34.6 C42 41 34 44 24 44 C14 44 6 41 6.4 34.6 L21.3 5.2 A3 3 0 0 1 26.7 5.2 Z"/>
    </g>
    <g data-part="rim">
    <path class="gap" d="M6.4 35 A17.6 6 0 0 0 41.6 35 L40.2 32.2 A16.4 5.4 0 0 1 7.8 32.2 Z"/>
    <path d="M6.4 35 A17.6 6 0 0 0 41.6 35 L40.2 32.2 A16.4 5.4 0 0 1 7.8 32.2 Z"/>
    </g>`,
  line: `
    <g data-part="cone">
    <path class="s" d="M26.7 5.2 L41.6 34.6 C42 41 34 44 24 44 C14 44 6 41 6.4 34.6 L21.3 5.2 A3 3 0 0 1 26.7 5.2 Z"/>
    </g>
    <g data-part="rim">
    <path class="s" d="M6.4 35 A17.6 6 0 0 0 41.6 35 L40.2 32.2 A16.4 5.4 0 0 1 7.8 32.2 Z"/>
    </g>`,
  parts: { cone: null, rim: null },
  motion: [
    { verb: "ring", part: "cone", pivot: [24, 42], amp: 7, cycles: 3, tone: "none", sfx: "corners", lag: { part: "rim", pivot: [24, 42], amp: 7 } },
  ],
};
