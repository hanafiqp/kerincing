// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "garbage-truck", label: "Garbage truck", group: "Vehicles", story: "Swallows the bins", color: "#2FC274", accent: "#FF8A3D",
  body: "metal", size: 7,
  glass: { front: ["body"], back: ["bin", "wheels"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bin">
    <path class="sh" d="M8 7 H28 V36.4 H6 A2.4 2.4 0 0 1 3.6 34 V18 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M8 7 H28 V36.4 H6 A2.4 2.4 0 0 1 3.6 34 V18 Z" fill="#FF8A3D"/>
    <path d="M14 13 L14 30 M21 13 L21 30" fill="none" stroke="#c16b3a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M31 13 H37 A4 4 0 0 1 40.6 15.4 L44.4 23 V34 A2.4 2.4 0 0 1 42 36.4 H30 V14 A1 1 0 0 1 31 13 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M31 13 H37 A4 4 0 0 1 40.6 15.4 L44.4 23 V34 A2.4 2.4 0 0 1 42 36.4 H30 V14 A1 1 0 0 1 31 13 Z" fill="#2FC274"/>
    <path d="M34 17 H37 L40.4 24 H34 Z" fill="#d1f2e0"/>
    </g>
    <g data-part="wheels">
    <path class="sh" d="M6.8 37.4 A5.8 5.8 0 1 0 18.4 37.4 A5.8 5.8 0 1 0 6.8 37.4 Z" fill="#5e6a95" transform="translate(0 1.6)"/>
    <path d="M6.8 37.4 A5.8 5.8 0 1 0 18.4 37.4 A5.8 5.8 0 1 0 6.8 37.4 Z" fill="#7A88B8"/>
    <path class="sh" d="M29.6 37.4 A5.8 5.8 0 1 0 41.2 37.4 A5.8 5.8 0 1 0 29.6 37.4 Z" fill="#5e6a95" transform="translate(0 1.6)"/>
    <path d="M29.6 37.4 A5.8 5.8 0 1 0 41.2 37.4 A5.8 5.8 0 1 0 29.6 37.4 Z" fill="#7A88B8"/>
    <circle cx="12.6" cy="37.4" r="1.9" fill="#fff"/>
    <circle cx="35.4" cy="37.4" r="1.9" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bin">
    <path class="gap" d="M8 7 H28 V36.4 H6 A2.4 2.4 0 0 1 3.6 34 V18 Z"/>
    <path d="M8 7 H28 V36.4 H6 A2.4 2.4 0 0 1 3.6 34 V18 Z"/>
    <path class="ko" d="M13.9 13 Q12.6 13 12.6 14.3 L12.6 28.7 Q12.6 30 13.9 30 L14.1 30 Q15.4 30 15.4 28.7 L15.4 14.3 Q15.4 13 14.1 13 Z"/>
    <path class="ko" d="M20.9 13 Q19.6 13 19.6 14.3 L19.6 28.7 Q19.6 30 20.9 30 L21.1 30 Q22.4 30 22.4 28.7 L22.4 14.3 Q22.4 13 21.1 13 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M31 13 H37 A4 4 0 0 1 40.6 15.4 L44.4 23 V34 A2.4 2.4 0 0 1 42 36.4 H30 V14 A1 1 0 0 1 31 13 Z"/>
    <path d="M31 13 H37 A4 4 0 0 1 40.6 15.4 L44.4 23 V34 A2.4 2.4 0 0 1 42 36.4 H30 V14 A1 1 0 0 1 31 13 Z"/>
    <path class="ko" d="M34 17 H37 L40.4 24 H34 Z"/>
    </g>
    <g data-part="wheels">
    <path class="gap" d="M6.8 37.4 A5.8 5.8 0 1 0 18.4 37.4 A5.8 5.8 0 1 0 6.8 37.4 Z"/>
    <path d="M6.8 37.4 A5.8 5.8 0 1 0 18.4 37.4 A5.8 5.8 0 1 0 6.8 37.4 Z"/>
    <path class="gap" d="M29.6 37.4 A5.8 5.8 0 1 0 41.2 37.4 A5.8 5.8 0 1 0 29.6 37.4 Z"/>
    <path d="M29.6 37.4 A5.8 5.8 0 1 0 41.2 37.4 A5.8 5.8 0 1 0 29.6 37.4 Z"/>
    <circle class="ko" cx="12.6" cy="37.4" r="1.9"/>
    <circle class="ko" cx="35.4" cy="37.4" r="1.9"/>
    </g>`,
  line: `
    <g data-part="bin">
    <path class="s ac" d="M8 7 H28 V36.4 H6 A2.4 2.4 0 0 1 3.6 34 V18 Z"/>
    <path d="M14 13 L14 30 M21 13 L21 30"/>
    </g>
    <g data-part="body">
    <path class="s" d="M31 13 H37 A4 4 0 0 1 40.6 15.4 L44.4 23 V34 A2.4 2.4 0 0 1 42 36.4 H30 V14 A1 1 0 0 1 31 13 Z"/>
    <path class="s lt" d="M34 17 H37 L40.4 24 H34 Z"/>
    </g>
    <g data-part="wheels">
    <path class="s ac" d="M6.8 37.4 A5.8 5.8 0 1 0 18.4 37.4 A5.8 5.8 0 1 0 6.8 37.4 Z"/>
    <path class="s ac" d="M29.6 37.4 A5.8 5.8 0 1 0 41.2 37.4 A5.8 5.8 0 1 0 29.6 37.4 Z"/>
    <circle class="dot" cx="12.6" cy="37.4" r="1.61"/>
    <circle class="dot" cx="35.4" cy="37.4" r="1.61"/>
    </g>`,
  pen: { 0: [11, 7.2], 2: [11, 5.6] },
  parts: { bin: null, body: null, wheels: null },
  motion: [
    { verb: "slide", part: "body", by: [2, 0], hold: 50, sfx: "crunch" },
    { verb: "slide", part: "wheels", by: [2, 0], hold: 50, sfx: "none" },
    { verb: "slide", part: "bin", by: [2, 0], hold: 50, sfx: "none" },
  ],
};
