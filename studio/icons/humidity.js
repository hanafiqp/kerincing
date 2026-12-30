// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "humidity", label: "Humidity", group: "Weather", story: "Sweats in the damp air", color: "#2F9BFF", accent: "#8B6CFF",
  body: "water", size: 0.5,
  glass: { front: ["drop"], back: ["pct"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="drop">
    <path class="sh" d="M20 5 A2.8 2.8 0 0 1 22 6 C28 14 34 20.4 34 28 A14 14 0 0 1 6 28 C6 20.4 12 14 18 6 A2.8 2.8 0 0 1 20 5 Z" fill="#2778c9" transform="translate(0 1.6)"/>
    <path d="M20 5 A2.8 2.8 0 0 1 22 6 C28 14 34 20.4 34 28 A14 14 0 0 1 6 28 C6 20.4 12 14 18 6 A2.8 2.8 0 0 1 20 5 Z" fill="#2F9BFF"/>
    </g>
    <g data-part="pct">
    <path class="sh" d="M31.49 44.18 A1.9 1.9 0 0 1 28.51 41.82 L41.11 25.82 A1.9 1.9 0 0 1 44.09 28.18 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M31.49 44.18 A1.9 1.9 0 0 1 28.51 41.82 L41.11 25.82 A1.9 1.9 0 0 1 44.09 28.18 Z" fill="#8B6CFF"/>
    <path class="sh" d="M26 29.6 A3.8 3.8 0 1 0 33.6 29.6 A3.8 3.8 0 1 0 26 29.6 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M26 29.6 A3.8 3.8 0 1 0 33.6 29.6 A3.8 3.8 0 1 0 26 29.6 Z" fill="#8B6CFF"/>
    <path class="sh" d="M38.2 40.6 A3.8 3.8 0 1 0 45.8 40.6 A3.8 3.8 0 1 0 38.2 40.6 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M38.2 40.6 A3.8 3.8 0 1 0 45.8 40.6 A3.8 3.8 0 1 0 38.2 40.6 Z" fill="#8B6CFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="drop">
    <path class="gap" d="M20 5 A2.8 2.8 0 0 1 22 6 C28 14 34 20.4 34 28 A14 14 0 0 1 6 28 C6 20.4 12 14 18 6 A2.8 2.8 0 0 1 20 5 Z"/>
    <path d="M20 5 A2.8 2.8 0 0 1 22 6 C28 14 34 20.4 34 28 A14 14 0 0 1 6 28 C6 20.4 12 14 18 6 A2.8 2.8 0 0 1 20 5 Z"/>
    </g>
    <g data-part="pct">
    <path class="gap" d="M31.49 44.18 A1.9 1.9 0 0 1 28.51 41.82 L41.11 25.82 A1.9 1.9 0 0 1 44.09 28.18 Z"/>
    <path d="M31.49 44.18 A1.9 1.9 0 0 1 28.51 41.82 L41.11 25.82 A1.9 1.9 0 0 1 44.09 28.18 Z"/>
    <path class="gap" d="M26 29.6 A3.8 3.8 0 1 0 33.6 29.6 A3.8 3.8 0 1 0 26 29.6 Z"/>
    <path d="M26 29.6 A3.8 3.8 0 1 0 33.6 29.6 A3.8 3.8 0 1 0 26 29.6 Z"/>
    <path class="gap" d="M38.2 40.6 A3.8 3.8 0 1 0 45.8 40.6 A3.8 3.8 0 1 0 38.2 40.6 Z"/>
    <path d="M38.2 40.6 A3.8 3.8 0 1 0 45.8 40.6 A3.8 3.8 0 1 0 38.2 40.6 Z"/>
    </g>`,
  line: `
    <g data-part="drop">
    <path class="s" d="M20 5 A2.8 2.8 0 0 1 22 6 C28 14 34 20.4 34 28 A14 14 0 0 1 6 28 C6 20.4 12 14 18 6 A2.8 2.8 0 0 1 20 5 Z"/>
    </g>
    <g data-part="pct">
    <path class="s ac" d="M31.49 44.18 A1.9 1.9 0 0 1 28.51 41.82 L41.11 25.82 A1.9 1.9 0 0 1 44.09 28.18 Z"/>
    <path class="s ac" d="M26 29.6 A3.8 3.8 0 1 0 33.6 29.6 A3.8 3.8 0 1 0 26 29.6 Z"/>
    <path class="s ac" d="M38.2 40.6 A3.8 3.8 0 1 0 45.8 40.6 A3.8 3.8 0 1 0 38.2 40.6 Z"/>
    </g>`,
  pen: { 0: [10.4, 7], 1: "M29.75 43.31 L42.85 26.69" },
  parts: { drop: null, pct: null },
  motion: [
    { verb: "pop", part: "drop", scale: 1.06, sfx: "drop" },
    { verb: "ring", part: "pct", pivot: [36, 35], amp: 12, cycles: 2, tone: "none", sfx: "none" },
  ],
};
