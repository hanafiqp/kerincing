// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ring-binder", label: "Ring binder", group: "School & office", story: "Rings snap", color: "#4A90FF", accent: "#7C8DB5",
  body: "plastic", size: 0.7,
  glass: { front: ["cover"], back: ["rings"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="rings">
    <path class="sh" d="M4 16.2 A2.2 2.2 0 0 1 4 11.8 L13 11.8 A2.2 2.2 0 0 1 13 16.2 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M4 16.2 A2.2 2.2 0 0 1 4 11.8 L13 11.8 A2.2 2.2 0 0 1 13 16.2 Z" fill="#7C8DB5"/>
    <path class="sh" d="M4 26.2 A2.2 2.2 0 0 1 4 21.8 L13 21.8 A2.2 2.2 0 0 1 13 26.2 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M4 26.2 A2.2 2.2 0 0 1 4 21.8 L13 21.8 A2.2 2.2 0 0 1 13 26.2 Z" fill="#7C8DB5"/>
    <path class="sh" d="M4 36.2 A2.2 2.2 0 0 1 4 31.8 L13 31.8 A2.2 2.2 0 0 1 13 36.2 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M4 36.2 A2.2 2.2 0 0 1 4 31.8 L13 31.8 A2.2 2.2 0 0 1 13 36.2 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="cover">
    <path class="sh" d="M12.4 3.6 H38.6 A4.4 4.4 0 0 1 43 8 V40 A4.4 4.4 0 0 1 38.6 44.4 H12.4 A4.4 4.4 0 0 1 8 40 V8 A4.4 4.4 0 0 1 12.4 3.6 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M12.4 3.6 H38.6 A4.4 4.4 0 0 1 43 8 V40 A4.4 4.4 0 0 1 38.6 44.4 H12.4 A4.4 4.4 0 0 1 8 40 V8 A4.4 4.4 0 0 1 12.4 3.6 Z" fill="#4A90FF"/>
    <path d="M20 11 H34 A2 2 0 0 1 36 13 V20 A2 2 0 0 1 34 22 H20 A2 2 0 0 1 18 20 V13 A2 2 0 0 1 20 11 Z" fill="#d7e7ff"/>
    <path d="M18 30 L36 30" fill="none" stroke="#3b70c9" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="rings">
    <path class="gap" d="M4 16.2 A2.2 2.2 0 0 1 4 11.8 L13 11.8 A2.2 2.2 0 0 1 13 16.2 Z"/>
    <path d="M4 16.2 A2.2 2.2 0 0 1 4 11.8 L13 11.8 A2.2 2.2 0 0 1 13 16.2 Z"/>
    <path class="gap" d="M4 26.2 A2.2 2.2 0 0 1 4 21.8 L13 21.8 A2.2 2.2 0 0 1 13 26.2 Z"/>
    <path d="M4 26.2 A2.2 2.2 0 0 1 4 21.8 L13 21.8 A2.2 2.2 0 0 1 13 26.2 Z"/>
    <path class="gap" d="M4 36.2 A2.2 2.2 0 0 1 4 31.8 L13 31.8 A2.2 2.2 0 0 1 13 36.2 Z"/>
    <path d="M4 36.2 A2.2 2.2 0 0 1 4 31.8 L13 31.8 A2.2 2.2 0 0 1 13 36.2 Z"/>
    </g>
    <g data-part="cover">
    <path class="gap" d="M12.4 3.6 H38.6 A4.4 4.4 0 0 1 43 8 V40 A4.4 4.4 0 0 1 38.6 44.4 H12.4 A4.4 4.4 0 0 1 8 40 V8 A4.4 4.4 0 0 1 12.4 3.6 Z"/>
    <path d="M12.4 3.6 H38.6 A4.4 4.4 0 0 1 43 8 V40 A4.4 4.4 0 0 1 38.6 44.4 H12.4 A4.4 4.4 0 0 1 8 40 V8 A4.4 4.4 0 0 1 12.4 3.6 Z"/>
    <path class="ko" d="M20 11 H34 A2 2 0 0 1 36 13 V20 A2 2 0 0 1 34 22 H20 A2 2 0 0 1 18 20 V13 A2 2 0 0 1 20 11 Z"/>
    <path class="ko" d="M18 30.1 Q18 31.4 19.3 31.4 L34.7 31.4 Q36 31.4 36 30.1 L36 29.9 Q36 28.6 34.7 28.6 L19.3 28.6 Q18 28.6 18 29.9 Z"/>
    </g>`,
  line: `
    <g data-part="rings">
    <path class="s ac" d="M4 16.2 A2.2 2.2 0 0 1 4 11.8 L13 11.8 A2.2 2.2 0 0 1 13 16.2 Z"/>
    <path class="s ac" d="M4 26.2 A2.2 2.2 0 0 1 4 21.8 L13 21.8 A2.2 2.2 0 0 1 13 26.2 Z"/>
    <path class="s ac" d="M4 36.2 A2.2 2.2 0 0 1 4 31.8 L13 31.8 A2.2 2.2 0 0 1 13 36.2 Z"/>
    </g>
    <g data-part="cover">
    <path class="s" d="M12.4 3.6 H38.6 A4.4 4.4 0 0 1 43 8 V40 A4.4 4.4 0 0 1 38.6 44.4 H12.4 A4.4 4.4 0 0 1 8 40 V8 A4.4 4.4 0 0 1 12.4 3.6 Z"/>
    <path class="s lt" d="M20 11 H34 A2 2 0 0 1 36 13 V20 A2 2 0 0 1 34 22 H20 A2 2 0 0 1 18 20 V13 A2 2 0 0 1 20 11 Z"/>
    <path d="M18 30 L36 30"/>
    </g>`,
  pen: { 0: "M3.3 14 L13.7 14", 1: "M3.3 24 L13.7 24", 2: "M3.3 34 L13.7 34", 3: [35, 7.4] },
  parts: { rings: null, cover: null },
  motion: [
    { verb: "press", part: "cover", depth: 2, sfx: "snip" },
    { verb: "slide", part: "rings", by: [-1.4, 0], hold: 50, sfx: "none" },
  ],
};
