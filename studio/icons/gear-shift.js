// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "gear-shift", label: "Gear shift", group: "Car parts", story: "Clunks into third", color: "#7C8DB5", accent: "#FF5263",
  body: "metal", size: 0.8,
  glass: { front: ["plate"], back: ["stick"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="plate">
    <path class="sh" d="M9 14 H39 A5 5 0 0 1 44 19 V39 A5 5 0 0 1 39 44 H9 A5 5 0 0 1 4 39 V19 A5 5 0 0 1 9 14 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M9 14 H39 A5 5 0 0 1 44 19 V39 A5 5 0 0 1 39 44 H9 A5 5 0 0 1 4 39 V19 A5 5 0 0 1 9 14 Z" fill="#7C8DB5"/>
    <path d="M12 21 L12 37 M24 21 L24 37 M36 21 L36 29 M12 29 L36 29" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="stick">
    <path class="sh" d="M21.8 14 A2.2 2.2 0 0 1 26.2 14 L26.2 29 A2.2 2.2 0 0 1 21.8 29 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M21.8 14 A2.2 2.2 0 0 1 26.2 14 L26.2 29 A2.2 2.2 0 0 1 21.8 29 Z" fill="#FF5263"/>
    <path class="sh" d="M17 9.4 A7 7 0 1 0 31 9.4 A7 7 0 1 0 17 9.4 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M17 9.4 A7 7 0 1 0 31 9.4 A7 7 0 1 0 17 9.4 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="plate">
    <path class="gap" d="M9 14 H39 A5 5 0 0 1 44 19 V39 A5 5 0 0 1 39 44 H9 A5 5 0 0 1 4 39 V19 A5 5 0 0 1 9 14 Z"/>
    <path d="M9 14 H39 A5 5 0 0 1 44 19 V39 A5 5 0 0 1 39 44 H9 A5 5 0 0 1 4 39 V19 A5 5 0 0 1 9 14 Z"/>
    <path class="ko" d="M11.86 21 Q10.16 21 10.16 22.7 L10.16 35.3 Q10.16 37 11.86 37 L12.14 37 Q13.84 37 13.84 35.3 L13.84 22.7 Q13.84 21 12.14 21 Z"/>
    <path class="ko" d="M23.86 21 Q22.16 21 22.16 22.7 L22.16 35.3 Q22.16 37 23.86 37 L24.14 37 Q25.84 37 25.84 35.3 L25.84 22.7 Q25.84 21 24.14 21 Z"/>
    <path class="ko" d="M35.86 21 Q34.16 21 34.16 22.7 L34.16 27.3 Q34.16 29 35.86 29 L36.14 29 Q37.84 29 37.84 27.3 L37.84 22.7 Q37.84 21 36.14 21 Z"/>
    <path class="ko" d="M12 29.14 Q12 30.84 13.7 30.84 L34.3 30.84 Q36 30.84 36 29.14 L36 28.86 Q36 27.16 34.3 27.16 L13.7 27.16 Q12 27.16 12 28.86 Z"/>
    </g>
    <g data-part="stick">
    <path class="gap" d="M21.8 14 A2.2 2.2 0 0 1 26.2 14 L26.2 29 A2.2 2.2 0 0 1 21.8 29 Z"/>
    <path d="M21.8 14 A2.2 2.2 0 0 1 26.2 14 L26.2 29 A2.2 2.2 0 0 1 21.8 29 Z"/>
    <path class="gap" d="M17 9.4 A7 7 0 1 0 31 9.4 A7 7 0 1 0 17 9.4 Z"/>
    <path d="M17 9.4 A7 7 0 1 0 31 9.4 A7 7 0 1 0 17 9.4 Z"/>
    </g>`,
  line: `
    <g data-part="plate">
    <path class="s" d="M9 14 H39 A5 5 0 0 1 44 19 V39 A5 5 0 0 1 39 44 H9 A5 5 0 0 1 4 39 V19 A5 5 0 0 1 9 14 Z"/>
    <path d="M12 21 L12 37 M24 21 L24 37 M36 21 L36 29 M12 29 L36 29"/>
    </g>
    <g data-part="stick">
    <path class="s ac" d="M21.8 14 A2.2 2.2 0 0 1 26.2 14 L26.2 29 A2.2 2.2 0 0 1 21.8 29 Z"/>
    <path class="s ac" d="M17 9.4 A7 7 0 1 0 31 9.4 A7 7 0 1 0 17 9.4 Z"/>
    </g>`,
  pen: { 0: [39.2, 7.4], 2: "M24 13.3 L24 29.7" },
  parts: { plate: null, stick: null },
  motion: [
    { verb: "slide", part: "stick", by: [0, 4], hold: 50, sfx: "clink" },
  ],
};
