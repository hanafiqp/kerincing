// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tool-call", label: "Tool call", group: "AI & data", story: "Picks the right tool itself", color: "#FF8A3D", accent: "#8B5CF6",
  body: "ui", size: 0.5,
  glass: { front: ["wrench"], back: ["spark"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="wrench">
    <path class="sh" d="M40.6 12.4 A11 11 0 0 1 26.6 26.6 L12.6 40.6 A5.2 5.2 0 0 1 5.2 33.2 L19.2 19.2 A11 11 0 0 1 33.4 5.2 L27 11.6 L28.6 17.2 L34.2 18.8 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M40.6 12.4 A11 11 0 0 1 26.6 26.6 L12.6 40.6 A5.2 5.2 0 0 1 5.2 33.2 L19.2 19.2 A11 11 0 0 1 33.4 5.2 L27 11.6 L28.6 17.2 L34.2 18.8 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="spark">
    <path class="sh" d="M36 26.6 C37.504 33.18 38.82 34.496 45.4 36 C38.82 37.504 37.504 38.82 36 45.4 C34.496 38.82 33.18 37.504 26.6 36 C33.18 34.496 34.496 33.18 36 26.6 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M36 26.6 C37.504 33.18 38.82 34.496 45.4 36 C38.82 37.504 37.504 38.82 36 45.4 C34.496 38.82 33.18 37.504 26.6 36 C33.18 34.496 34.496 33.18 36 26.6 Z" fill="#8B5CF6"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="wrench">
    <path class="gap" d="M40.6 12.4 A11 11 0 0 1 26.6 26.6 L12.6 40.6 A5.2 5.2 0 0 1 5.2 33.2 L19.2 19.2 A11 11 0 0 1 33.4 5.2 L27 11.6 L28.6 17.2 L34.2 18.8 Z"/>
    <path d="M40.6 12.4 A11 11 0 0 1 26.6 26.6 L12.6 40.6 A5.2 5.2 0 0 1 5.2 33.2 L19.2 19.2 A11 11 0 0 1 33.4 5.2 L27 11.6 L28.6 17.2 L34.2 18.8 Z"/>
    </g>
    <g data-part="spark">
    <path class="gap" d="M36 26.6 C37.504 33.18 38.82 34.496 45.4 36 C38.82 37.504 37.504 38.82 36 45.4 C34.496 38.82 33.18 37.504 26.6 36 C33.18 34.496 34.496 33.18 36 26.6 Z"/>
    <path d="M36 26.6 C37.504 33.18 38.82 34.496 45.4 36 C38.82 37.504 37.504 38.82 36 45.4 C34.496 38.82 33.18 37.504 26.6 36 C33.18 34.496 34.496 33.18 36 26.6 Z"/>
    </g>`,
  line: `
    <g data-part="wrench">
    <path class="s" d="M40.6 12.4 A11 11 0 0 1 26.6 26.6 L12.6 40.6 A5.2 5.2 0 0 1 5.2 33.2 L19.2 19.2 A11 11 0 0 1 33.4 5.2 L27 11.6 L28.6 17.2 L34.2 18.8 Z"/>
    </g>
    <g data-part="spark">
    <path class="s ac" d="M36 26.6 C37.504 33.18 38.82 34.496 45.4 36 C38.82 37.504 37.504 38.82 36 45.4 C34.496 38.82 33.18 37.504 26.6 36 C33.18 34.496 34.496 33.18 36 26.6 Z"/>
    </g>`,
  pen: { 0: [2, 7.4] },
  parts: { wrench: null, spark: null },
  motion: [
    { verb: "ring", part: "wrench", pivot: [10, 38], amp: 10, cycles: 2, tone: "none", sfx: "latch" },
    { verb: "pop", part: "spark", scale: 1.16, sfx: "none", delay: 130 },
  ],
};
