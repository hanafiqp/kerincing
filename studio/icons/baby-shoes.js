// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "baby-shoes", label: "Baby shoes", group: "Baby", story: "First steps, tiny ones", color: "#FF5C93", accent: "#4A90FF",
  body: "cloth", size: 0.6,
  glass: { front: ["front"], back: ["back"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="back">
    <path class="sh" d="M5 9 H17 C17 13 20 15 25 15.6 C31 16.4 34 19 34 25 H5 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M5 9 H17 C17 13 20 15 25 15.6 C31 16.4 34 19 34 25 H5 Z" fill="#4A90FF"/>
    </g>
    <g data-part="front">
    <path class="sh" d="M12 21 H25 C25 26 28 28.4 34 29 C41 29.6 45 32.6 45 38 H12 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M12 21 H25 C25 26 28 28.4 34 29 C41 29.6 45 32.6 45 38 H12 Z" fill="#FF5C93"/>
    <path class="sh" d="M13 36.4 H42.4 A3 3 0 0 1 45.4 39.4 V41 A3 3 0 0 1 42.4 44 H13 A3 3 0 0 1 10 41 V39.4 A3 3 0 0 1 13 36.4 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M13 36.4 H42.4 A3 3 0 0 1 45.4 39.4 V41 A3 3 0 0 1 42.4 44 H13 A3 3 0 0 1 10 41 V39.4 A3 3 0 0 1 13 36.4 Z" fill="#FF5C93"/>
    <path d="M24.6 31.4 L28 28.6 M18 31 L18 31.2" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="back">
    <path class="gap" d="M5 9 H17 C17 13 20 15 25 15.6 C31 16.4 34 19 34 25 H5 Z"/>
    <path d="M5 9 H17 C17 13 20 15 25 15.6 C31 16.4 34 19 34 25 H5 Z"/>
    </g>
    <g data-part="front">
    <path class="gap" d="M12 21 H25 C25 26 28 28.4 34 29 C41 29.6 45 32.6 45 38 H12 Z"/>
    <path d="M12 21 H25 C25 26 28 28.4 34 29 C41 29.6 45 32.6 45 38 H12 Z"/>
    <path class="gap" d="M13 36.4 H42.4 A3 3 0 0 1 45.4 39.4 V41 A3 3 0 0 1 42.4 44 H13 A3 3 0 0 1 10 41 V39.4 A3 3 0 0 1 13 36.4 Z"/>
    <path d="M13 36.4 H42.4 A3 3 0 0 1 45.4 39.4 V41 A3 3 0 0 1 42.4 44 H13 A3 3 0 0 1 10 41 V39.4 A3 3 0 0 1 13 36.4 Z"/>
    <path class="ko" d="M24.69 31.5 Q25.77 32.82 27.08 31.74 L27.85 31.1 Q29.17 30.02 28.09 28.7 L27.91 28.5 Q26.83 27.18 25.52 28.26 L24.75 28.9 Q23.43 29.98 24.51 31.3 Z"/>
    <path class="ko" d="M16.26 31 Q16.16 31 16.16 31.1 L16.16 31.1 Q16.16 31.2 16.26 31.2 L19.74 31.2 Q19.84 31.2 19.84 31.1 L19.84 31.1 Q19.84 31 19.74 31 Z"/>
    </g>`,
  line: `
    <g data-part="back">
    <path class="s ac" d="M5 9 H17 C17 13 20 15 25 15.6 C31 16.4 34 19 34 25 H5 Z"/>
    </g>
    <g data-part="front">
    <path class="s" d="M12 21 H25 C25 26 28 28.4 34 29 C41 29.6 45 32.6 45 38 H12 Z"/>
    <path class="s" d="M13 36.4 H42.4 A3 3 0 0 1 45.4 39.4 V41 A3 3 0 0 1 42.4 44 H13 A3 3 0 0 1 10 41 V39.4 A3 3 0 0 1 13 36.4 Z"/>
    <path d="M24.6 31.4 L28 28.6 M18 31 L18 31.2"/>
    </g>`,
  pen: { 0: [19.4, 6.2], 1: [25.4, 6.6], 2: "M44.1 40.2 L11.3 40.2" },
  parts: { back: null, front: null },
  motion: [
    { verb: "slide", part: "front", by: [0, -3], hold: 50, sfx: "squeak" },
    { verb: "slide", part: "back", by: [0, -3], hold: 50, sfx: "none", delay: 140 },
  ],
};
