// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "group-objects", label: "Group objects", group: "Align & arrange", story: "Two things tie together", color: "#2FC274", accent: "#4B5BD6",
  body: "ui", size: 0.7,
  glass: { front: ["items"], back: ["corners"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="corners">
    <path class="sh" d="M6 4 H9.4 A2 2 0 0 1 11.4 6 V9.4 A2 2 0 0 1 9.4 11.4 H6 A2 2 0 0 1 4 9.4 V6 A2 2 0 0 1 6 4 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M6 4 H9.4 A2 2 0 0 1 11.4 6 V9.4 A2 2 0 0 1 9.4 11.4 H6 A2 2 0 0 1 4 9.4 V6 A2 2 0 0 1 6 4 Z" fill="#4B5BD6"/>
    <path class="sh" d="M39 4 H42.4 A2 2 0 0 1 44.4 6 V9.4 A2 2 0 0 1 42.4 11.4 H39 A2 2 0 0 1 37 9.4 V6 A2 2 0 0 1 39 4 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M39 4 H42.4 A2 2 0 0 1 44.4 6 V9.4 A2 2 0 0 1 42.4 11.4 H39 A2 2 0 0 1 37 9.4 V6 A2 2 0 0 1 39 4 Z" fill="#4B5BD6"/>
    <path class="sh" d="M6 37 H9.4 A2 2 0 0 1 11.4 39 V42.4 A2 2 0 0 1 9.4 44.4 H6 A2 2 0 0 1 4 42.4 V39 A2 2 0 0 1 6 37 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M6 37 H9.4 A2 2 0 0 1 11.4 39 V42.4 A2 2 0 0 1 9.4 44.4 H6 A2 2 0 0 1 4 42.4 V39 A2 2 0 0 1 6 37 Z" fill="#4B5BD6"/>
    <path class="sh" d="M39 37 H42.4 A2 2 0 0 1 44.4 39 V42.4 A2 2 0 0 1 42.4 44.4 H39 A2 2 0 0 1 37 42.4 V39 A2 2 0 0 1 39 37 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M39 37 H42.4 A2 2 0 0 1 44.4 39 V42.4 A2 2 0 0 1 42.4 44.4 H39 A2 2 0 0 1 37 42.4 V39 A2 2 0 0 1 39 37 Z" fill="#4B5BD6"/>
    </g>
    <g data-part="items">
    <path class="sh" d="M15 13 H22 A3 3 0 0 1 25 16 V23 A3 3 0 0 1 22 26 H15 A3 3 0 0 1 12 23 V16 A3 3 0 0 1 15 13 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M15 13 H22 A3 3 0 0 1 25 16 V23 A3 3 0 0 1 22 26 H15 A3 3 0 0 1 12 23 V16 A3 3 0 0 1 15 13 Z" fill="#2FC274"/>
    <path class="sh" d="M22.6 30 A7.4 7.4 0 1 0 37.4 30 A7.4 7.4 0 1 0 22.6 30 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M22.6 30 A7.4 7.4 0 1 0 37.4 30 A7.4 7.4 0 1 0 22.6 30 Z" fill="#2FC274"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="corners">
    <path class="gap" d="M6 4 H9.4 A2 2 0 0 1 11.4 6 V9.4 A2 2 0 0 1 9.4 11.4 H6 A2 2 0 0 1 4 9.4 V6 A2 2 0 0 1 6 4 Z"/>
    <path d="M6 4 H9.4 A2 2 0 0 1 11.4 6 V9.4 A2 2 0 0 1 9.4 11.4 H6 A2 2 0 0 1 4 9.4 V6 A2 2 0 0 1 6 4 Z"/>
    <path class="gap" d="M39 4 H42.4 A2 2 0 0 1 44.4 6 V9.4 A2 2 0 0 1 42.4 11.4 H39 A2 2 0 0 1 37 9.4 V6 A2 2 0 0 1 39 4 Z"/>
    <path d="M39 4 H42.4 A2 2 0 0 1 44.4 6 V9.4 A2 2 0 0 1 42.4 11.4 H39 A2 2 0 0 1 37 9.4 V6 A2 2 0 0 1 39 4 Z"/>
    <path class="gap" d="M6 37 H9.4 A2 2 0 0 1 11.4 39 V42.4 A2 2 0 0 1 9.4 44.4 H6 A2 2 0 0 1 4 42.4 V39 A2 2 0 0 1 6 37 Z"/>
    <path d="M6 37 H9.4 A2 2 0 0 1 11.4 39 V42.4 A2 2 0 0 1 9.4 44.4 H6 A2 2 0 0 1 4 42.4 V39 A2 2 0 0 1 6 37 Z"/>
    <path class="gap" d="M39 37 H42.4 A2 2 0 0 1 44.4 39 V42.4 A2 2 0 0 1 42.4 44.4 H39 A2 2 0 0 1 37 42.4 V39 A2 2 0 0 1 39 37 Z"/>
    <path d="M39 37 H42.4 A2 2 0 0 1 44.4 39 V42.4 A2 2 0 0 1 42.4 44.4 H39 A2 2 0 0 1 37 42.4 V39 A2 2 0 0 1 39 37 Z"/>
    </g>
    <g data-part="items">
    <path class="gap" d="M15 13 H22 A3 3 0 0 1 25 16 V23 A3 3 0 0 1 22 26 H15 A3 3 0 0 1 12 23 V16 A3 3 0 0 1 15 13 Z"/>
    <path d="M15 13 H22 A3 3 0 0 1 25 16 V23 A3 3 0 0 1 22 26 H15 A3 3 0 0 1 12 23 V16 A3 3 0 0 1 15 13 Z"/>
    <path class="gap" d="M22.6 30 A7.4 7.4 0 1 0 37.4 30 A7.4 7.4 0 1 0 22.6 30 Z"/>
    <path d="M22.6 30 A7.4 7.4 0 1 0 37.4 30 A7.4 7.4 0 1 0 22.6 30 Z"/>
    </g>`,
  line: `
    <g data-part="corners">
    <path class="s ac" d="M6 4 H9.4 A2 2 0 0 1 11.4 6 V9.4 A2 2 0 0 1 9.4 11.4 H6 A2 2 0 0 1 4 9.4 V6 A2 2 0 0 1 6 4 Z"/>
    <path class="s ac" d="M39 4 H42.4 A2 2 0 0 1 44.4 6 V9.4 A2 2 0 0 1 42.4 11.4 H39 A2 2 0 0 1 37 9.4 V6 A2 2 0 0 1 39 4 Z"/>
    <path class="s ac" d="M6 37 H9.4 A2 2 0 0 1 11.4 39 V42.4 A2 2 0 0 1 9.4 44.4 H6 A2 2 0 0 1 4 42.4 V39 A2 2 0 0 1 6 37 Z"/>
    <path class="s ac" d="M39 37 H42.4 A2 2 0 0 1 44.4 39 V42.4 A2 2 0 0 1 42.4 44.4 H39 A2 2 0 0 1 37 42.4 V39 A2 2 0 0 1 39 37 Z"/>
    </g>
    <g data-part="items">
    <path class="s" d="M15 13 H22 A3 3 0 0 1 25 16 V23 A3 3 0 0 1 22 26 H15 A3 3 0 0 1 12 23 V16 A3 3 0 0 1 15 13 Z"/>
    <path class="s" d="M22.6 30 A7.4 7.4 0 1 0 37.4 30 A7.4 7.4 0 1 0 22.6 30 Z"/>
    </g>`,
  pen: { 4: [3.2, 5.6], 5: [24.8, 5.6] },
  parts: { corners: null, items: null },
  motion: [
    { verb: "pop", part: "items", scale: 1.12, sfx: "latch" },
  ],
};
