// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "broomstick", label: "Broomstick", group: "Tales & fantasy", story: "No parking on the roof", color: "#C98A3A", accent: "#FFBE2E",
  body: "wood", size: 0.8,
  glass: { front: ["stick", "brush"], back: [], top: ["band"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="stick">
    <path class="sh" d="M43.86 4.86 Q42.41 3.34 40.89 4.79 L21.93 22.89 Q20.41 24.34 21.86 25.86 L22.14 26.14 Q23.59 27.66 25.11 26.21 L44.07 8.11 Q45.59 6.66 44.14 5.14 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M43.86 4.86 Q42.41 3.34 40.89 4.79 L21.93 22.89 Q20.41 24.34 21.86 25.86 L22.14 26.14 Q23.59 27.66 25.11 26.21 L44.07 8.11 Q45.59 6.66 44.14 5.14 Z" fill="#C98A3A"/>
    </g>
    <g data-part="brush">
    <path class="sh" d="M24 20 L29 25 C28 34 20 43 5 44 C5 30 14 21 24 20 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M24 20 L29 25 C28 34 20 43 5 44 C5 30 14 21 24 20 Z" fill="#FFBE2E"/>
    <path d="M20 29 L11 38 M24 31 L18 39" fill="none" stroke="#A9683A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="band">
    <path class="sh" d="M19.01 25.04 A2 2 0 0 1 21.79 22.16 L27.19 27.36 A2 2 0 0 1 24.41 30.24 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M19.01 25.04 A2 2 0 0 1 21.79 22.16 L27.19 27.36 A2 2 0 0 1 24.41 30.24 Z" fill="#FF5263"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="stick">
    <path class="gap" d="M43.86 4.86 Q42.41 3.34 40.89 4.79 L21.93 22.89 Q20.41 24.34 21.86 25.86 L22.14 26.14 Q23.59 27.66 25.11 26.21 L44.07 8.11 Q45.59 6.66 44.14 5.14 Z"/>
    <path d="M43.86 4.86 Q42.41 3.34 40.89 4.79 L21.93 22.89 Q20.41 24.34 21.86 25.86 L22.14 26.14 Q23.59 27.66 25.11 26.21 L44.07 8.11 Q45.59 6.66 44.14 5.14 Z"/>
    </g>
    <g data-part="brush">
    <path class="gap" d="M24 20 L29 25 C28 34 20 43 5 44 C5 30 14 21 24 20 Z"/>
    <path d="M24 20 L29 25 C28 34 20 43 5 44 C5 30 14 21 24 20 Z"/>
    <path class="ko" d="M19.93 28.93 Q19.01 28.01 18.09 28.93 L10.93 36.09 Q10.01 37.01 10.93 37.93 L11.07 38.07 Q11.99 38.99 12.91 38.07 L20.07 30.91 Q20.99 29.99 20.07 29.07 Z"/>
    <path class="ko" d="M23.92 30.94 Q22.88 30.16 22.1 31.2 L17.66 37.12 Q16.88 38.16 17.92 38.94 L18.08 39.06 Q19.12 39.84 19.9 38.8 L24.34 32.88 Q25.12 31.84 24.08 31.06 Z"/>
    </g>
    <g data-part="band">
    <path class="gap" d="M19.01 25.04 A2 2 0 0 1 21.79 22.16 L27.19 27.36 A2 2 0 0 1 24.41 30.24 Z"/>
    <path d="M19.01 25.04 A2 2 0 0 1 21.79 22.16 L27.19 27.36 A2 2 0 0 1 24.41 30.24 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="stick">
    <path class="s" d="M43.86 4.86 Q42.41 3.34 40.89 4.79 L21.93 22.89 Q20.41 24.34 21.86 25.86 L22.14 26.14 Q23.59 27.66 25.11 26.21 L44.07 8.11 Q45.59 6.66 44.14 5.14 Z"/>
    </g>
    <g data-part="brush">
    <path class="s ac" d="M24 20 L29 25 C28 34 20 43 5 44 C5 30 14 21 24 20 Z"/>
    <path d="M20 29 L11 38 M24 31 L18 39"/>
    </g>
    <g data-part="band">
    <path class="s ac" d="M19.01 25.04 A2 2 0 0 1 21.79 22.16 L27.19 27.36 A2 2 0 0 1 24.41 30.24 Z"/>
    </g>
    </g>`,
  pen: { 0: "M44 5 L22 26", 1: [56, 6.2], 3: "M20.04 23.25 L26.16 29.15" },
  parts: { all: null, stick: "all", brush: "all", band: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], amp: 9, cycles: 2, tone: "none", sfx: "swoosh" },
  ],
};
