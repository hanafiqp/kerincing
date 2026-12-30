// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bunsen-burner", label: "Bunsen burner", group: "Science", story: "Flame leaps up", color: "#3F9BFF", accent: "#FF8A2B",
  body: "metal", size: 0.7,
  glass: { front: ["burner"], back: ["flame"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="flame">
    <path class="sh" d="M24 2.4 C28 8 32.4 11.4 32.4 17 A8.4 8.4 0 0 1 15.6 17 C15.6 11.4 20 8 24 2.4 Z" fill="#c16b2c" transform="translate(0 1.6)"/>
    <path d="M24 2.4 C28 8 32.4 11.4 32.4 17 A8.4 8.4 0 0 1 15.6 17 C15.6 11.4 20 8 24 2.4 Z" fill="#FF8A2B"/>
    <path d="M24 12.6 C26 15 27.4 16.4 27.4 18.4 A3.4 3.4 0 0 1 20.6 18.4 C20.6 16.4 22 15 24 12.6 Z" fill="#ffe5d0"/>
    </g>
    <g data-part="burner">
    <path class="sh" d="M22 24 H26 A2 2 0 0 1 28 26 V37 A2 2 0 0 1 26 39 H22 A2 2 0 0 1 20 37 V26 A2 2 0 0 1 22 24 Z" fill="#3378c9" transform="translate(0 1.6)"/>
    <path d="M22 24 H26 A2 2 0 0 1 28 26 V37 A2 2 0 0 1 26 39 H22 A2 2 0 0 1 20 37 V26 A2 2 0 0 1 22 24 Z" fill="#3F9BFF"/>
    <path class="sh" d="M18.2 28.6 H20.6 A1.8 1.8 0 0 1 22.4 30.4 V31.4 A1.8 1.8 0 0 1 20.6 33.2 H18.2 A1.8 1.8 0 0 1 16.4 31.4 V30.4 A1.8 1.8 0 0 1 18.2 28.6 Z" fill="#3378c9" transform="translate(0 1.6)"/>
    <path d="M18.2 28.6 H20.6 A1.8 1.8 0 0 1 22.4 30.4 V31.4 A1.8 1.8 0 0 1 20.6 33.2 H18.2 A1.8 1.8 0 0 1 16.4 31.4 V30.4 A1.8 1.8 0 0 1 18.2 28.6 Z" fill="#3F9BFF"/>
    <path class="sh" d="M13 37.6 H35 A3 3 0 0 1 38 40.6 V41.6 A3 3 0 0 1 35 44.6 H13 A3 3 0 0 1 10 41.6 V40.6 A3 3 0 0 1 13 37.6 Z" fill="#3378c9" transform="translate(0 1.6)"/>
    <path d="M13 37.6 H35 A3 3 0 0 1 38 40.6 V41.6 A3 3 0 0 1 35 44.6 H13 A3 3 0 0 1 10 41.6 V40.6 A3 3 0 0 1 13 37.6 Z" fill="#3F9BFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="flame">
    <path class="gap" d="M24 2.4 C28 8 32.4 11.4 32.4 17 A8.4 8.4 0 0 1 15.6 17 C15.6 11.4 20 8 24 2.4 Z"/>
    <path d="M24 2.4 C28 8 32.4 11.4 32.4 17 A8.4 8.4 0 0 1 15.6 17 C15.6 11.4 20 8 24 2.4 Z"/>
    <path class="ko" d="M24 12.6 C26 15 27.4 16.4 27.4 18.4 A3.4 3.4 0 0 1 20.6 18.4 C20.6 16.4 22 15 24 12.6 Z"/>
    </g>
    <g data-part="burner">
    <path class="gap" d="M22 24 H26 A2 2 0 0 1 28 26 V37 A2 2 0 0 1 26 39 H22 A2 2 0 0 1 20 37 V26 A2 2 0 0 1 22 24 Z"/>
    <path d="M22 24 H26 A2 2 0 0 1 28 26 V37 A2 2 0 0 1 26 39 H22 A2 2 0 0 1 20 37 V26 A2 2 0 0 1 22 24 Z"/>
    <path class="gap" d="M18.2 28.6 H20.6 A1.8 1.8 0 0 1 22.4 30.4 V31.4 A1.8 1.8 0 0 1 20.6 33.2 H18.2 A1.8 1.8 0 0 1 16.4 31.4 V30.4 A1.8 1.8 0 0 1 18.2 28.6 Z"/>
    <path d="M18.2 28.6 H20.6 A1.8 1.8 0 0 1 22.4 30.4 V31.4 A1.8 1.8 0 0 1 20.6 33.2 H18.2 A1.8 1.8 0 0 1 16.4 31.4 V30.4 A1.8 1.8 0 0 1 18.2 28.6 Z"/>
    <path class="gap" d="M13 37.6 H35 A3 3 0 0 1 38 40.6 V41.6 A3 3 0 0 1 35 44.6 H13 A3 3 0 0 1 10 41.6 V40.6 A3 3 0 0 1 13 37.6 Z"/>
    <path d="M13 37.6 H35 A3 3 0 0 1 38 40.6 V41.6 A3 3 0 0 1 35 44.6 H13 A3 3 0 0 1 10 41.6 V40.6 A3 3 0 0 1 13 37.6 Z"/>
    </g>`,
  line: `
    <g data-part="flame">
    <path class="s ac" d="M24 2.4 C28 8 32.4 11.4 32.4 17 A8.4 8.4 0 0 1 15.6 17 C15.6 11.4 20 8 24 2.4 Z"/>
    <path class="s lt" d="M24 12.6 C26 15 27.4 16.4 27.4 18.4 A3.4 3.4 0 0 1 20.6 18.4 C20.6 16.4 22 15 24 12.6 Z"/>
    </g>
    <g data-part="burner">
    <path class="s" d="M22 24 H26 A2 2 0 0 1 28 26 V37 A2 2 0 0 1 26 39 H22 A2 2 0 0 1 20 37 V26 A2 2 0 0 1 22 24 Z"/>
    <path class="s" d="M18.2 28.6 H20.6 A1.8 1.8 0 0 1 22.4 30.4 V31.4 A1.8 1.8 0 0 1 20.6 33.2 H18.2 A1.8 1.8 0 0 1 16.4 31.4 V30.4 A1.8 1.8 0 0 1 18.2 28.6 Z"/>
    <path class="s" d="M13 37.6 H35 A3 3 0 0 1 38 40.6 V41.6 A3 3 0 0 1 35 44.6 H13 A3 3 0 0 1 10 41.6 V40.6 A3 3 0 0 1 13 37.6 Z"/>
    </g>`,
  pen: { 0: [5, 5.6], 4: "M36.7 41.1 L11.3 41.1" },
  parts: { flame: null, burner: null },
  motion: [
    { verb: "pop", part: "flame", scale: 1.18, sfx: "fire", origin: "50% 100%", beats: 2, gap: 200 },
  ],
};
