// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-queue", label: "Message queue", group: "API & keys", story: "First come, first served", color: "#16B8C4", accent: "#FF8A3D",
  body: "ui", size: 0.5,
  glass: { front: ["notes"], back: ["rails", "next"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="rails">
    <path class="sh" d="M4 11.2 A2.2 2.2 0 0 1 4 6.8 L44 6.8 A2.2 2.2 0 0 1 44 11.2 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M4 11.2 A2.2 2.2 0 0 1 4 6.8 L44 6.8 A2.2 2.2 0 0 1 44 11.2 Z" fill="#7C8DB5"/>
    <path class="sh" d="M4 41.2 A2.2 2.2 0 0 1 4 36.8 L44 36.8 A2.2 2.2 0 0 1 44 41.2 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M4 41.2 A2.2 2.2 0 0 1 4 36.8 L44 36.8 A2.2 2.2 0 0 1 44 41.2 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="notes">
    <path class="sh" d="M5.8 17 H12.2 A2.8 2.8 0 0 1 15 19.8 V28.2 A2.8 2.8 0 0 1 12.2 31 H5.8 A2.8 2.8 0 0 1 3 28.2 V19.8 A2.8 2.8 0 0 1 5.8 17 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M5.8 17 H12.2 A2.8 2.8 0 0 1 15 19.8 V28.2 A2.8 2.8 0 0 1 12.2 31 H5.8 A2.8 2.8 0 0 1 3 28.2 V19.8 A2.8 2.8 0 0 1 5.8 17 Z" fill="#16B8C4"/>
    <path class="sh" d="M20.8 17 H27.2 A2.8 2.8 0 0 1 30 19.8 V28.2 A2.8 2.8 0 0 1 27.2 31 H20.8 A2.8 2.8 0 0 1 18 28.2 V19.8 A2.8 2.8 0 0 1 20.8 17 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M20.8 17 H27.2 A2.8 2.8 0 0 1 30 19.8 V28.2 A2.8 2.8 0 0 1 27.2 31 H20.8 A2.8 2.8 0 0 1 18 28.2 V19.8 A2.8 2.8 0 0 1 20.8 17 Z" fill="#16B8C4"/>
    <path d="M5.4 20.4 L9 24 L12.6 20.4 M20.4 20.4 L24 24 L27.6 20.4" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="next">
    <path class="sh" d="M35.8 17 H42.2 A2.8 2.8 0 0 1 45 19.8 V28.2 A2.8 2.8 0 0 1 42.2 31 H35.8 A2.8 2.8 0 0 1 33 28.2 V19.8 A2.8 2.8 0 0 1 35.8 17 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M35.8 17 H42.2 A2.8 2.8 0 0 1 45 19.8 V28.2 A2.8 2.8 0 0 1 42.2 31 H35.8 A2.8 2.8 0 0 1 33 28.2 V19.8 A2.8 2.8 0 0 1 35.8 17 Z" fill="#FF8A3D"/>
    <path d="M35.4 20.4 L39 24 L42.6 20.4" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="rails">
    <path class="gap" d="M4 11.2 A2.2 2.2 0 0 1 4 6.8 L44 6.8 A2.2 2.2 0 0 1 44 11.2 Z"/>
    <path d="M4 11.2 A2.2 2.2 0 0 1 4 6.8 L44 6.8 A2.2 2.2 0 0 1 44 11.2 Z"/>
    <path class="gap" d="M4 41.2 A2.2 2.2 0 0 1 4 36.8 L44 36.8 A2.2 2.2 0 0 1 44 41.2 Z"/>
    <path d="M4 41.2 A2.2 2.2 0 0 1 4 36.8 L44 36.8 A2.2 2.2 0 0 1 44 41.2 Z"/>
    </g>
    <g data-part="notes">
    <path class="gap" d="M5.8 17 H12.2 A2.8 2.8 0 0 1 15 19.8 V28.2 A2.8 2.8 0 0 1 12.2 31 H5.8 A2.8 2.8 0 0 1 3 28.2 V19.8 A2.8 2.8 0 0 1 5.8 17 Z"/>
    <path d="M5.8 17 H12.2 A2.8 2.8 0 0 1 15 19.8 V28.2 A2.8 2.8 0 0 1 12.2 31 H5.8 A2.8 2.8 0 0 1 3 28.2 V19.8 A2.8 2.8 0 0 1 5.8 17 Z"/>
    <path class="gap" d="M20.8 17 H27.2 A2.8 2.8 0 0 1 30 19.8 V28.2 A2.8 2.8 0 0 1 27.2 31 H20.8 A2.8 2.8 0 0 1 18 28.2 V19.8 A2.8 2.8 0 0 1 20.8 17 Z"/>
    <path d="M20.8 17 H27.2 A2.8 2.8 0 0 1 30 19.8 V28.2 A2.8 2.8 0 0 1 27.2 31 H20.8 A2.8 2.8 0 0 1 18 28.2 V19.8 A2.8 2.8 0 0 1 20.8 17 Z"/>
    <path class="ko" d="M5.33 20.47 Q4.41 21.39 5.33 22.31 L8.43 25.42 Q9 25.99 9.57 25.42 L12.67 22.31 Q13.59 21.39 12.67 20.47 L12.53 20.33 Q11.61 19.41 10.69 20.33 L9.57 21.45 Q9 22.01 8.43 21.45 L7.31 20.33 Q6.39 19.41 5.47 20.33 Z"/>
    <path class="ko" d="M20.33 20.47 Q19.41 21.39 20.33 22.31 L23.43 25.42 Q24 25.99 24.57 25.42 L27.67 22.31 Q28.59 21.39 27.67 20.47 L27.53 20.33 Q26.61 19.41 25.69 20.33 L24.57 21.45 Q24 22.01 23.43 21.45 L22.31 20.33 Q21.39 19.41 20.47 20.33 Z"/>
    </g>
    <g data-part="next">
    <path class="gap" d="M35.8 17 H42.2 A2.8 2.8 0 0 1 45 19.8 V28.2 A2.8 2.8 0 0 1 42.2 31 H35.8 A2.8 2.8 0 0 1 33 28.2 V19.8 A2.8 2.8 0 0 1 35.8 17 Z"/>
    <path d="M35.8 17 H42.2 A2.8 2.8 0 0 1 45 19.8 V28.2 A2.8 2.8 0 0 1 42.2 31 H35.8 A2.8 2.8 0 0 1 33 28.2 V19.8 A2.8 2.8 0 0 1 35.8 17 Z"/>
    <path class="ko" d="M35.33 20.47 Q34.41 21.39 35.33 22.31 L38.43 25.42 Q39 25.99 39.57 25.42 L42.67 22.31 Q43.59 21.39 42.67 20.47 L42.53 20.33 Q41.61 19.41 40.69 20.33 L39.57 21.45 Q39 22.01 38.43 21.45 L37.31 20.33 Q36.39 19.41 35.47 20.33 Z"/>
    </g>`,
  line: `
    <g data-part="rails">
    <path class="s ac" d="M4 11.2 A2.2 2.2 0 0 1 4 6.8 L44 6.8 A2.2 2.2 0 0 1 44 11.2 Z"/>
    <path class="s ac" d="M4 41.2 A2.2 2.2 0 0 1 4 36.8 L44 36.8 A2.2 2.2 0 0 1 44 41.2 Z"/>
    </g>
    <g data-part="notes">
    <path class="s" d="M5.8 17 H12.2 A2.8 2.8 0 0 1 15 19.8 V28.2 A2.8 2.8 0 0 1 12.2 31 H5.8 A2.8 2.8 0 0 1 3 28.2 V19.8 A2.8 2.8 0 0 1 5.8 17 Z"/>
    <path class="s" d="M20.8 17 H27.2 A2.8 2.8 0 0 1 30 19.8 V28.2 A2.8 2.8 0 0 1 27.2 31 H20.8 A2.8 2.8 0 0 1 18 28.2 V19.8 A2.8 2.8 0 0 1 20.8 17 Z"/>
    <path d="M5.4 20.4 L9 24 L12.6 20.4 M20.4 20.4 L24 24 L27.6 20.4"/>
    </g>
    <g data-part="next">
    <path class="s ac" d="M35.8 17 H42.2 A2.8 2.8 0 0 1 45 19.8 V28.2 A2.8 2.8 0 0 1 42.2 31 H35.8 A2.8 2.8 0 0 1 33 28.2 V19.8 A2.8 2.8 0 0 1 35.8 17 Z"/>
    <path d="M35.4 20.4 L39 24 L42.6 20.4"/>
    </g>`,
  pen: { 0: "M3.3 9 L44.7 9", 1: "M3.3 39 L44.7 39", 2: [22.4, 6.2], 3: [22.4, 6.2] },
  parts: { rails: null, notes: null, next: null },
  motion: [
    { verb: "slide", part: "notes", by: [2, 0], hold: 50, sfx: "rows" },
    { verb: "slide", part: "next", by: [3, 0], hold: 50, sfx: "none" },
  ],
};
