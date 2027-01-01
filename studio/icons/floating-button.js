// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "floating-button", label: "Floating button", group: "UI parts", story: "The big round plus", color: "#8B5CF6", accent: "#FF5C93",
  body: "ui", size: 0.5,
  glass: { front: ["button"], back: ["phone"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="phone">
    <path class="sh" d="M10 2.6 H28 A6 6 0 0 1 34 8.6 V39.4 A6 6 0 0 1 28 45.4 H10 A6 6 0 0 1 4 39.4 V8.6 A6 6 0 0 1 10 2.6 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M10 2.6 H28 A6 6 0 0 1 34 8.6 V39.4 A6 6 0 0 1 28 45.4 H10 A6 6 0 0 1 4 39.4 V8.6 A6 6 0 0 1 10 2.6 Z" fill="#8B5CF6"/>
    <path d="M15.6 8.6 L22.4 8.6 M10 39 L17 39" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="button">
    <path class="sh" d="M23.4 33 A10.6 10.6 0 1 0 44.6 33 A10.6 10.6 0 1 0 23.4 33 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M23.4 33 A10.6 10.6 0 1 0 44.6 33 A10.6 10.6 0 1 0 23.4 33 Z" fill="#FF5C93"/>
    <path d="M29 33 L39 33 M34 28 L34 38" fill="none" stroke="#fff" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="phone">
    <path class="gap" d="M10 2.6 H28 A6 6 0 0 1 34 8.6 V39.4 A6 6 0 0 1 28 45.4 H10 A6 6 0 0 1 4 39.4 V8.6 A6 6 0 0 1 10 2.6 Z"/>
    <path d="M10 2.6 H28 A6 6 0 0 1 34 8.6 V39.4 A6 6 0 0 1 28 45.4 H10 A6 6 0 0 1 4 39.4 V8.6 A6 6 0 0 1 10 2.6 Z"/>
    <path class="ko" d="M15.6 8.74 Q15.6 10.44 17.3 10.44 L20.7 10.44 Q22.4 10.44 22.4 8.74 L22.4 8.46 Q22.4 6.76 20.7 6.76 L17.3 6.76 Q15.6 6.76 15.6 8.46 Z"/>
    <path class="ko" d="M10 39.14 Q10 40.84 11.7 40.84 L15.3 40.84 Q17 40.84 17 39.14 L17 38.86 Q17 37.16 15.3 37.16 L11.7 37.16 Q10 37.16 10 38.86 Z"/>
    </g>
    <g data-part="button">
    <path class="gap" d="M23.4 33 A10.6 10.6 0 1 0 44.6 33 A10.6 10.6 0 1 0 23.4 33 Z"/>
    <path d="M23.4 33 A10.6 10.6 0 1 0 44.6 33 A10.6 10.6 0 1 0 23.4 33 Z"/>
    <path class="ko" d="M29 33.15 Q29 35.05 30.9 35.05 L37.1 35.05 Q39 35.05 39 33.15 L39 32.85 Q39 30.95 37.1 30.95 L30.9 30.95 Q29 30.95 29 32.85 Z"/>
    <path class="ko" d="M33.85 28 Q31.95 28 31.95 29.9 L31.95 36.1 Q31.95 38 33.85 38 L34.15 38 Q36.05 38 36.05 36.1 L36.05 29.9 Q36.05 28 34.15 28 Z"/>
    </g>`,
  line: `
    <g data-part="phone">
    <path class="s" d="M10 2.6 H28 A6 6 0 0 1 34 8.6 V39.4 A6 6 0 0 1 28 45.4 H10 A6 6 0 0 1 4 39.4 V8.6 A6 6 0 0 1 10 2.6 Z"/>
    <path d="M15.6 8.6 L22.4 8.6 M10 39 L17 39"/>
    </g>
    <g data-part="button">
    <path class="s ac" d="M23.4 33 A10.6 10.6 0 1 0 44.6 33 A10.6 10.6 0 1 0 23.4 33 Z"/>
    <path d="M29 33 L39 33 M34 28 L34 38"/>
    </g>`,
  pen: { 0: [26.6, 7.4] },
  parts: { phone: null, button: null },
  motion: [
    { verb: "pop", part: "button", scale: 1.14, sfx: "add" },
  ],
};
