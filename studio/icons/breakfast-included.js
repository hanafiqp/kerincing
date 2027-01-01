// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "breakfast-included", label: "Breakfast included", group: "Hotel desk", story: "Eggs until ten", color: "#FFBE2E", accent: "#4A90FF",
  body: "ceramic", size: 0.6,
  glass: { front: ["tick"], back: ["plate"], top: ["yolk"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="plate">
    <path class="sh" d="M2.8 26.4 A18.6 18.6 0 1 0 40 26.4 A18.6 18.6 0 1 0 2.8 26.4 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M2.8 26.4 A18.6 18.6 0 1 0 40 26.4 A18.6 18.6 0 1 0 2.8 26.4 Z" fill="#4A90FF"/>
    <path d="M12.4 20.4 C16.4 14.4 22.4 18.4 27.4 16.4 C33.4 15.4 35.4 22.4 32.4 26.4 C33.4 32.4 27.4 36.4 21.4 35.4 C14.4 37.4 8.4 32.4 10.4 27.4 C9.4 24.4 10.4 22.4 12.4 20.4 Z" fill="#d7e7ff"/>
    </g>
    <g data-part="yolk">
    <path class="sh" d="M16.4 26.4 A5 5 0 1 0 26.4 26.4 A5 5 0 1 0 16.4 26.4 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M16.4 26.4 A5 5 0 1 0 26.4 26.4 A5 5 0 1 0 16.4 26.4 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="tick">
    <path class="sh" d="M30.6 10.6 A7.8 7.8 0 1 0 46.2 10.6 A7.8 7.8 0 1 0 30.6 10.6 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M30.6 10.6 A7.8 7.8 0 1 0 46.2 10.6 A7.8 7.8 0 1 0 30.6 10.6 Z" fill="#4A90FF"/>
    <path d="M35.32 10.74 L37.56 12.98 L41.62 8.22" fill="none" stroke="#fff" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="plate">
    <path class="gap" d="M2.8 26.4 A18.6 18.6 0 1 0 40 26.4 A18.6 18.6 0 1 0 2.8 26.4 Z"/>
    <path d="M2.8 26.4 A18.6 18.6 0 1 0 40 26.4 A18.6 18.6 0 1 0 2.8 26.4 Z"/>
    <path class="ko" d="M12.4 20.4 C16.4 14.4 22.4 18.4 27.4 16.4 C33.4 15.4 35.4 22.4 32.4 26.4 C33.4 32.4 27.4 36.4 21.4 35.4 C14.4 37.4 8.4 32.4 10.4 27.4 C9.4 24.4 10.4 22.4 12.4 20.4 Z"/>
    </g>
    <g data-part="yolk">
    <path class="gap" d="M16.4 26.4 A5 5 0 1 0 26.4 26.4 A5 5 0 1 0 16.4 26.4 Z"/>
    <path d="M16.4 26.4 A5 5 0 1 0 26.4 26.4 A5 5 0 1 0 16.4 26.4 Z"/>
    </g>
    <g data-part="tick">
    <path class="gap" d="M30.6 10.6 A7.8 7.8 0 1 0 46.2 10.6 A7.8 7.8 0 1 0 30.6 10.6 Z"/>
    <path d="M30.6 10.6 A7.8 7.8 0 1 0 46.2 10.6 A7.8 7.8 0 1 0 30.6 10.6 Z"/>
    <path class="ko" d="M35.24 10.82 Q34.21 11.85 35.24 12.87 L37.09 14.72 Q37.65 15.29 38.17 14.68 L41.87 10.34 Q42.81 9.24 41.71 8.3 L41.53 8.14 Q40.43 7.2 39.49 8.31 L37.95 10.11 Q37.47 10.67 36.95 10.15 L36.95 10.15 Q36.43 9.63 35.91 10.15 Z"/>
    </g>`,
  line: `
    <g data-part="plate">
    <path class="s ac" d="M2.8 26.4 A18.6 18.6 0 1 0 40 26.4 A18.6 18.6 0 1 0 2.8 26.4 Z"/>
    <path class="s lt" d="M12.4 20.4 C16.4 14.4 22.4 18.4 27.4 16.4 C33.4 15.4 35.4 22.4 32.4 26.4 C33.4 32.4 27.4 36.4 21.4 35.4 C14.4 37.4 8.4 32.4 10.4 27.4 C9.4 24.4 10.4 22.4 12.4 20.4 Z"/>
    </g>
    <g data-part="yolk">
    <path class="s" d="M16.4 26.4 A5 5 0 1 0 26.4 26.4 A5 5 0 1 0 16.4 26.4 Z"/>
    </g>
    <g data-part="tick">
    <path class="s ac" d="M30.6 10.6 A7.8 7.8 0 1 0 46.2 10.6 A7.8 7.8 0 1 0 30.6 10.6 Z"/>
    <path d="M35.32 10.74 L37.56 12.98 L41.62 8.22"/>
    </g>`,
  pen: { 0: [51.8, 7.4] },
  parts: { plate: null, yolk: null, tick: null },
  motion: [
    { verb: "pop", part: "yolk", scale: 1.1, sfx: "sizzle" },
    { verb: "pop", part: "tick", scale: 1.14, sfx: "none", delay: 130 },
  ],
};
