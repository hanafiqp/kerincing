// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ai-idea", label: "Ai idea", group: "AI & data", story: "And what if we", color: "#FFBE2E", accent: "#8B5CF6",
  body: "ui", size: 0.5,
  glass: { front: ["bulb", "foot"], back: [], top: ["spark"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bulb">
    <path class="sh" d="M22 4 A15 15 0 0 1 37 19 C37 25 32 28 31 33.4 H13 C12 28 7 25 7 19 A15 15 0 0 1 22 4 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M22 4 A15 15 0 0 1 37 19 C37 25 32 28 31 33.4 H13 C12 28 7 25 7 19 A15 15 0 0 1 22 4 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="foot">
    <path class="sh" d="M16.6 36 H27.4 A3 3 0 0 1 30.4 39 V41.6 A3 3 0 0 1 27.4 44.6 H16.6 A3 3 0 0 1 13.6 41.6 V39 A3 3 0 0 1 16.6 36 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M16.6 36 H27.4 A3 3 0 0 1 30.4 39 V41.6 A3 3 0 0 1 27.4 44.6 H16.6 A3 3 0 0 1 13.6 41.6 V39 A3 3 0 0 1 16.6 36 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="spark">
    <path class="sh" d="M22 10.4 C23.376 16.42 24.58 17.624 30.6 19 C24.58 20.376 23.376 21.58 22 27.6 C20.624 21.58 19.42 20.376 13.4 19 C19.42 17.624 20.624 16.42 22 10.4 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M22 10.4 C23.376 16.42 24.58 17.624 30.6 19 C24.58 20.376 23.376 21.58 22 27.6 C20.624 21.58 19.42 20.376 13.4 19 C19.42 17.624 20.624 16.42 22 10.4 Z" fill="#8B5CF6"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bulb">
    <path class="gap" d="M22 4 A15 15 0 0 1 37 19 C37 25 32 28 31 33.4 H13 C12 28 7 25 7 19 A15 15 0 0 1 22 4 Z"/>
    <path d="M22 4 A15 15 0 0 1 37 19 C37 25 32 28 31 33.4 H13 C12 28 7 25 7 19 A15 15 0 0 1 22 4 Z"/>
    </g>
    <g data-part="foot">
    <path class="gap" d="M16.6 36 H27.4 A3 3 0 0 1 30.4 39 V41.6 A3 3 0 0 1 27.4 44.6 H16.6 A3 3 0 0 1 13.6 41.6 V39 A3 3 0 0 1 16.6 36 Z"/>
    <path d="M16.6 36 H27.4 A3 3 0 0 1 30.4 39 V41.6 A3 3 0 0 1 27.4 44.6 H16.6 A3 3 0 0 1 13.6 41.6 V39 A3 3 0 0 1 16.6 36 Z"/>
    </g>
    <g data-part="spark">
    <path class="gap" d="M22 10.4 C23.376 16.42 24.58 17.624 30.6 19 C24.58 20.376 23.376 21.58 22 27.6 C20.624 21.58 19.42 20.376 13.4 19 C19.42 17.624 20.624 16.42 22 10.4 Z"/>
    <path d="M22 10.4 C23.376 16.42 24.58 17.624 30.6 19 C24.58 20.376 23.376 21.58 22 27.6 C20.624 21.58 19.42 20.376 13.4 19 C19.42 17.624 20.624 16.42 22 10.4 Z"/>
    </g>`,
  line: `
    <g data-part="bulb">
    <path class="s" d="M22 4 A15 15 0 0 1 37 19 C37 25 32 28 31 33.4 H13 C12 28 7 25 7 19 A15 15 0 0 1 22 4 Z"/>
    </g>
    <g data-part="foot">
    <path class="s ac" d="M16.6 36 H27.4 A3 3 0 0 1 30.4 39 V41.6 A3 3 0 0 1 27.4 44.6 H16.6 A3 3 0 0 1 13.6 41.6 V39 A3 3 0 0 1 16.6 36 Z"/>
    </g>
    <g data-part="spark">
    <path class="s ac" d="M22 10.4 C23.376 16.42 24.58 17.624 30.6 19 C24.58 20.376 23.376 21.58 22 27.6 C20.624 21.58 19.42 20.376 13.4 19 C19.42 17.624 20.624 16.42 22 10.4 Z"/>
    </g>`,
  pen: { 0: [11, 6.8] },
  parts: { bulb: null, foot: null, spark: null },
  motion: [
    { verb: "pop", part: "spark", scale: 1.14, sfx: "glow" },
  ],
};
