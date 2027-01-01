// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "status-page", label: "Status page", group: "Running & uptime", story: "All green but one", color: "#16B8C4", accent: "#FF5263",
  body: "ui", size: 0.5,
  glass: { front: ["page"], back: [], top: ["fine", "down"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M9 3.4 H39 A5 5 0 0 1 44 8.4 V39.6 A5 5 0 0 1 39 44.6 H9 A5 5 0 0 1 4 39.6 V8.4 A5 5 0 0 1 9 3.4 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M9 3.4 H39 A5 5 0 0 1 44 8.4 V39.6 A5 5 0 0 1 39 44.6 H9 A5 5 0 0 1 4 39.6 V8.4 A5 5 0 0 1 9 3.4 Z" fill="#16B8C4"/>
    <path d="M22 13 L37 13 M22 24 L37 24 M22 35 L33 35" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="fine">
    <path class="sh" d="M9.1 13 A3.9 3.9 0 1 0 16.9 13 A3.9 3.9 0 1 0 9.1 13 Z" fill="#8cc2ad" transform="translate(0 1.6)"/>
    <path d="M9.1 13 A3.9 3.9 0 1 0 16.9 13 A3.9 3.9 0 1 0 9.1 13 Z" fill="#B8FFD9"/>
    <path class="sh" d="M9.1 35 A3.9 3.9 0 1 0 16.9 35 A3.9 3.9 0 1 0 9.1 35 Z" fill="#8cc2ad" transform="translate(0 1.6)"/>
    <path d="M9.1 35 A3.9 3.9 0 1 0 16.9 35 A3.9 3.9 0 1 0 9.1 35 Z" fill="#B8FFD9"/>
    </g>
    <g data-part="down">
    <path class="sh" d="M9.1 24 A3.9 3.9 0 1 0 16.9 24 A3.9 3.9 0 1 0 9.1 24 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M9.1 24 A3.9 3.9 0 1 0 16.9 24 A3.9 3.9 0 1 0 9.1 24 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="page">
    <path class="gap" d="M9 3.4 H39 A5 5 0 0 1 44 8.4 V39.6 A5 5 0 0 1 39 44.6 H9 A5 5 0 0 1 4 39.6 V8.4 A5 5 0 0 1 9 3.4 Z"/>
    <path d="M9 3.4 H39 A5 5 0 0 1 44 8.4 V39.6 A5 5 0 0 1 39 44.6 H9 A5 5 0 0 1 4 39.6 V8.4 A5 5 0 0 1 9 3.4 Z"/>
    <path class="ko" d="M22 13.14 Q22 14.84 23.7 14.84 L35.3 14.84 Q37 14.84 37 13.14 L37 12.86 Q37 11.16 35.3 11.16 L23.7 11.16 Q22 11.16 22 12.86 Z"/>
    <path class="ko" d="M22 24.14 Q22 25.84 23.7 25.84 L35.3 25.84 Q37 25.84 37 24.14 L37 23.86 Q37 22.16 35.3 22.16 L23.7 22.16 Q22 22.16 22 23.86 Z"/>
    <path class="ko" d="M22 35.14 Q22 36.84 23.7 36.84 L31.3 36.84 Q33 36.84 33 35.14 L33 34.86 Q33 33.16 31.3 33.16 L23.7 33.16 Q22 33.16 22 34.86 Z"/>
    </g>
    <g data-part="fine">
    <path class="gap" d="M9.1 13 A3.9 3.9 0 1 0 16.9 13 A3.9 3.9 0 1 0 9.1 13 Z"/>
    <path d="M9.1 13 A3.9 3.9 0 1 0 16.9 13 A3.9 3.9 0 1 0 9.1 13 Z"/>
    <path class="gap" d="M9.1 35 A3.9 3.9 0 1 0 16.9 35 A3.9 3.9 0 1 0 9.1 35 Z"/>
    <path d="M9.1 35 A3.9 3.9 0 1 0 16.9 35 A3.9 3.9 0 1 0 9.1 35 Z"/>
    </g>
    <g data-part="down">
    <path class="gap" d="M9.1 24 A3.9 3.9 0 1 0 16.9 24 A3.9 3.9 0 1 0 9.1 24 Z"/>
    <path d="M9.1 24 A3.9 3.9 0 1 0 16.9 24 A3.9 3.9 0 1 0 9.1 24 Z"/>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M9 3.4 H39 A5 5 0 0 1 44 8.4 V39.6 A5 5 0 0 1 39 44.6 H9 A5 5 0 0 1 4 39.6 V8.4 A5 5 0 0 1 9 3.4 Z"/>
    <path d="M22 13 L37 13 M22 24 L37 24 M22 35 L33 35"/>
    </g>
    <g data-part="fine">
    <path class="s ac" d="M9.1 13 A3.9 3.9 0 1 0 16.9 13 A3.9 3.9 0 1 0 9.1 13 Z"/>
    <path class="s ac" d="M9.1 35 A3.9 3.9 0 1 0 16.9 35 A3.9 3.9 0 1 0 9.1 35 Z"/>
    </g>
    <g data-part="down">
    <path class="s ac" d="M9.1 24 A3.9 3.9 0 1 0 16.9 24 A3.9 3.9 0 1 0 9.1 24 Z"/>
    </g>`,
  pen: { 0: [39.2, 7.4] },
  parts: { page: null, fine: null, down: null },
  motion: [
    { verb: "pop", part: "fine", scale: 1.3, sfx: "level" },
    { verb: "pop", part: "down", scale: 1.3, sfx: "none", delay: 150, beats: 2, gap: 160 },
  ],
};
