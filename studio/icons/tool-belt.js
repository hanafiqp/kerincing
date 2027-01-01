// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tool-belt", label: "Tool belt", group: "Outdoors & workshop", story: "Everything within reach", color: "#A9683A", accent: "#A3B1CC",
  body: "leather", size: 1,
  glass: { front: ["belt", "pouches"], back: ["tools"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="tools">
    <path class="sh" d="M10.5 6 A2.5 2.5 0 0 1 15.5 6 L15.5 24 A2.5 2.5 0 0 1 10.5 24 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M10.5 6 A2.5 2.5 0 0 1 15.5 6 L15.5 24 A2.5 2.5 0 0 1 10.5 24 Z" fill="#A3B1CC"/>
    <path class="sh" d="M10 4 H16 A2 2 0 0 1 18 6 V8 A2 2 0 0 1 16 10 H10 A2 2 0 0 1 8 8 V6 A2 2 0 0 1 10 4 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M10 4 H16 A2 2 0 0 1 18 6 V8 A2 2 0 0 1 16 10 H10 A2 2 0 0 1 8 8 V6 A2 2 0 0 1 10 4 Z" fill="#A3B1CC"/>
    <path class="sh" d="M31.5 9 A2.5 2.5 0 0 1 36.5 9 L36.5 24 A2.5 2.5 0 0 1 31.5 24 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M31.5 9 A2.5 2.5 0 0 1 36.5 9 L36.5 24 A2.5 2.5 0 0 1 31.5 24 Z" fill="#A3B1CC"/>
    <path class="sh" d="M31 7 A2 2 0 0 1 31 3 L37 3 A2 2 0 0 1 37 7 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M31 7 A2 2 0 0 1 31 3 L37 3 A2 2 0 0 1 37 7 Z" fill="#A3B1CC"/>
    </g>
    <g data-part="belt">
    <path class="sh" d="M5.6 17 H42.4 A3 3 0 0 1 45.4 20 V22 A3 3 0 0 1 42.4 25 H5.6 A3 3 0 0 1 2.6 22 V20 A3 3 0 0 1 5.6 17 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M5.6 17 H42.4 A3 3 0 0 1 45.4 20 V22 A3 3 0 0 1 42.4 25 H5.6 A3 3 0 0 1 2.6 22 V20 A3 3 0 0 1 5.6 17 Z" fill="#A9683A"/>
    </g>
    <g data-part="pouches">
    <path class="sh" d="M5 23 H21 V36 A5 5 0 0 1 16 41 H10 A5 5 0 0 1 5 36 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M5 23 H21 V36 A5 5 0 0 1 16 41 H10 A5 5 0 0 1 5 36 Z" fill="#A9683A"/>
    <path class="sh" d="M27 23 H43 V36 A5 5 0 0 1 38 41 H32 A5 5 0 0 1 27 36 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M27 23 H43 V36 A5 5 0 0 1 38 41 H32 A5 5 0 0 1 27 36 Z" fill="#A9683A"/>
    <path d="M10 30 L16 30 M32 30 L38 30" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="tools">
    <path class="gap" d="M10.5 6 A2.5 2.5 0 0 1 15.5 6 L15.5 24 A2.5 2.5 0 0 1 10.5 24 Z"/>
    <path d="M10.5 6 A2.5 2.5 0 0 1 15.5 6 L15.5 24 A2.5 2.5 0 0 1 10.5 24 Z"/>
    <path class="gap" d="M10 4 H16 A2 2 0 0 1 18 6 V8 A2 2 0 0 1 16 10 H10 A2 2 0 0 1 8 8 V6 A2 2 0 0 1 10 4 Z"/>
    <path d="M10 4 H16 A2 2 0 0 1 18 6 V8 A2 2 0 0 1 16 10 H10 A2 2 0 0 1 8 8 V6 A2 2 0 0 1 10 4 Z"/>
    <path class="gap" d="M31.5 9 A2.5 2.5 0 0 1 36.5 9 L36.5 24 A2.5 2.5 0 0 1 31.5 24 Z"/>
    <path d="M31.5 9 A2.5 2.5 0 0 1 36.5 9 L36.5 24 A2.5 2.5 0 0 1 31.5 24 Z"/>
    <path class="gap" d="M31 7 A2 2 0 0 1 31 3 L37 3 A2 2 0 0 1 37 7 Z"/>
    <path d="M31 7 A2 2 0 0 1 31 3 L37 3 A2 2 0 0 1 37 7 Z"/>
    </g>
    <g data-part="belt">
    <path class="gap" d="M5.6 17 H42.4 A3 3 0 0 1 45.4 20 V22 A3 3 0 0 1 42.4 25 H5.6 A3 3 0 0 1 2.6 22 V20 A3 3 0 0 1 5.6 17 Z"/>
    <path d="M5.6 17 H42.4 A3 3 0 0 1 45.4 20 V22 A3 3 0 0 1 42.4 25 H5.6 A3 3 0 0 1 2.6 22 V20 A3 3 0 0 1 5.6 17 Z"/>
    </g>
    <g data-part="pouches">
    <path class="gap" d="M5 23 H21 V36 A5 5 0 0 1 16 41 H10 A5 5 0 0 1 5 36 Z"/>
    <path d="M5 23 H21 V36 A5 5 0 0 1 16 41 H10 A5 5 0 0 1 5 36 Z"/>
    <path class="gap" d="M27 23 H43 V36 A5 5 0 0 1 38 41 H32 A5 5 0 0 1 27 36 Z"/>
    <path d="M27 23 H43 V36 A5 5 0 0 1 38 41 H32 A5 5 0 0 1 27 36 Z"/>
    <path class="ko" d="M10 30.13 Q10 31.73 11.6 31.73 L14.4 31.73 Q16 31.73 16 30.13 L16 29.87 Q16 28.27 14.4 28.27 L11.6 28.27 Q10 28.27 10 29.87 Z"/>
    <path class="ko" d="M32 30.13 Q32 31.73 33.6 31.73 L36.4 31.73 Q38 31.73 38 30.13 L38 29.87 Q38 28.27 36.4 28.27 L33.6 28.27 Q32 28.27 32 29.87 Z"/>
    </g>`,
  line: `
    <g data-part="tools">
    <path class="s ac" d="M10.5 6 A2.5 2.5 0 0 1 15.5 6 L15.5 24 A2.5 2.5 0 0 1 10.5 24 Z"/>
    <path class="s ac" d="M10 4 H16 A2 2 0 0 1 18 6 V8 A2 2 0 0 1 16 10 H10 A2 2 0 0 1 8 8 V6 A2 2 0 0 1 10 4 Z"/>
    <path class="s ac" d="M31.5 9 A2.5 2.5 0 0 1 36.5 9 L36.5 24 A2.5 2.5 0 0 1 31.5 24 Z"/>
    <path class="s ac" d="M31 7 A2 2 0 0 1 31 3 L37 3 A2 2 0 0 1 37 7 Z"/>
    </g>
    <g data-part="belt">
    <path class="s" d="M5.6 17 H42.4 A3 3 0 0 1 45.4 20 V22 A3 3 0 0 1 42.4 25 H5.6 A3 3 0 0 1 2.6 22 V20 A3 3 0 0 1 5.6 17 Z"/>
    </g>
    <g data-part="pouches">
    <path class="s" d="M5 23 H21 V36 A5 5 0 0 1 16 41 H10 A5 5 0 0 1 5 36 Z"/>
    <path class="s" d="M27 23 H43 V36 A5 5 0 0 1 38 41 H32 A5 5 0 0 1 27 36 Z"/>
    <path d="M10 30 L16 30 M32 30 L38 30"/>
    </g>`,
  pen: { 0: "M13 5 L13 25", 2: "M34 8 L34 25", 3: "M30.5 5 L37.5 5", 4: [14.6, 6.8], 5: [23, 6.2] },
  parts: { tools: null, belt: null, pouches: null },
  motion: [
    { verb: "slide", part: "tools", by: [0, -3], hold: 50, sfx: "rattle" },
  ],
};
