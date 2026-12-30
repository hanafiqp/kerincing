// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "user-shield", label: "User shield", group: "Users", story: "Shield steps in front of the person", color: "#12B5CB", accent: "#6C8CFF",
  body: "creature", size: 1.1,
  glass: { front: ["mark"], back: ["body", "head"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="body">
    <path class="sh" d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z" fill="#118ba3" transform="translate(0 1.6)"/>
    <path d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z" fill="#12B5CB"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z" fill="#118ba3" transform="translate(0 1.6)"/>
    <path d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z" fill="#12B5CB"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M36 23.6 C38.8 25 41.4 25.8 44 26 A1.4 1.4 0 0 1 45.4 27.4 V33.2 C45.4 38.6 41.6 42.6 36 45 C30.4 42.6 26.6 38.6 26.6 33.2 V27.4 A1.4 1.4 0 0 1 28 26 C30.6 25.8 33.2 25 36 23.6 Z" fill="#546dc9" transform="translate(0 1.1)"/>
    <path d="M36 23.6 C38.8 25 41.4 25.8 44 26 A1.4 1.4 0 0 1 45.4 27.4 V33.2 C45.4 38.6 41.6 42.6 36 45 C30.4 42.6 26.6 38.6 26.6 33.2 V27.4 A1.4 1.4 0 0 1 28 26 C30.6 25.8 33.2 25 36 23.6 Z" fill="#6C8CFF"/>
    <path d="M32 34 L35 37 L40.2 31.2" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="body">
    <path class="gap" d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z"/>
    <path d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z"/>
    <path d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M36 23.6 C38.8 25 41.4 25.8 44 26 A1.4 1.4 0 0 1 45.4 27.4 V33.2 C45.4 38.6 41.6 42.6 36 45 C30.4 42.6 26.6 38.6 26.6 33.2 V27.4 A1.4 1.4 0 0 1 28 26 C30.6 25.8 33.2 25 36 23.6 Z"/>
    <path d="M36 23.6 C38.8 25 41.4 25.8 44 26 A1.4 1.4 0 0 1 45.4 27.4 V33.2 C45.4 38.6 41.6 42.6 36 45 C30.4 42.6 26.6 38.6 26.6 33.2 V27.4 A1.4 1.4 0 0 1 28 26 C30.6 25.8 33.2 25 36 23.6 Z"/>
    <path class="ko" d="M31.01 34.99 A1.4 1.4 0 0 1 32.99 33.01 L35.99 36.01 A1.4 1.4 0 0 1 34.01 37.99 Z"/>
    <path class="ko" d="M36.04 37.93 A1.4 1.4 0 0 1 33.96 36.07 L39.16 30.27 A1.4 1.4 0 0 1 41.24 32.13 Z"/>
    </g>`,
  line: `
    <g data-part="body">
    <path class="s" d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M36 23.6 C38.8 25 41.4 25.8 44 26 A1.4 1.4 0 0 1 45.4 27.4 V33.2 C45.4 38.6 41.6 42.6 36 45 C30.4 42.6 26.6 38.6 26.6 33.2 V27.4 A1.4 1.4 0 0 1 28 26 C30.6 25.8 33.2 25 36 23.6 Z"/>
    <path d="M32 34 L35 37 L40.2 31.2"/>
    </g>`,
  pen: { 0: [23, 6.3], 2: [12.2, 6.2] },
  parts: { body: null, head: null, mark: null },
  motion: [
    { verb: "ring", part: "head", pivot: [21, 24], amp: 10, cycles: 1, tone: "none" },
    { verb: "slide", part: "mark", by: [-6, -3], hold: 220, delay: 120, sfx: "clink" },
  ],
};
