// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "dreamcatcher", label: "Dreamcatcher", group: "Play & wonders", story: "Only good ones pass", color: "#8B5CF6", accent: "#FF8A3D",
  body: "wood", size: 0.2,
  glass: { front: ["ring"], back: ["feathers"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="feathers">
    <path class="sh" d="M12 30 C16 34 16 40 12 45 C8 40 8 34 12 30 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M12 30 C16 34 16 40 12 45 C8 40 8 34 12 30 Z" fill="#FF8A3D"/>
    <path class="sh" d="M24 33 C28 37 28 42 24 46 C20 42 20 37 24 33 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M24 33 C28 37 28 42 24 46 C20 42 20 37 24 33 Z" fill="#FF8A3D"/>
    <path class="sh" d="M36 30 C40 34 40 40 36 45 C32 40 32 34 36 30 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M36 30 C40 34 40 40 36 45 C32 40 32 34 36 30 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="ring">
    <path class="sh" d="M9 17 A15 15 0 1 0 39 17 A15 15 0 1 0 9 17 Z M24 6 A11 11 0 1 1 24 28 A11 11 0 1 1 24 6 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M9 17 A15 15 0 1 0 39 17 A15 15 0 1 0 9 17 Z M24 6 A11 11 0 1 1 24 28 A11 11 0 1 1 24 6 Z" fill="#8B5CF6"/>
    </g>
    <g data-part="web">
    <path d="M24 6 L33.6 22 L14.4 22 L24 6" fill="none" stroke="#8B5CF6" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="feathers">
    <path class="gap" d="M12 30 C16 34 16 40 12 45 C8 40 8 34 12 30 Z"/>
    <path d="M12 30 C16 34 16 40 12 45 C8 40 8 34 12 30 Z"/>
    <path class="gap" d="M24 33 C28 37 28 42 24 46 C20 42 20 37 24 33 Z"/>
    <path d="M24 33 C28 37 28 42 24 46 C20 42 20 37 24 33 Z"/>
    <path class="gap" d="M36 30 C40 34 40 40 36 45 C32 40 32 34 36 30 Z"/>
    <path d="M36 30 C40 34 40 40 36 45 C32 40 32 34 36 30 Z"/>
    </g>
    <g data-part="ring">
    <path class="gap" d="M9 17 A15 15 0 1 0 39 17 A15 15 0 1 0 9 17 Z M24 6 A11 11 0 1 1 24 28 A11 11 0 1 1 24 6 Z"/>
    <path d="M9 17 A15 15 0 1 0 39 17 A15 15 0 1 0 9 17 Z M24 6 A11 11 0 1 1 24 28 A11 11 0 1 1 24 6 Z"/>
    </g>
    <g data-part="web">
    <path class="ko" d="M19.8 14.34 Q24 7.4 28.2 14.34 L28.2 14.34 Q32.4 21.28 24.29 21.28 L23.71 21.28 Q15.6 21.28 19.8 14.34 Z M17.8 14.99 Q13.2 22.72 22.2 22.72 L25.8 22.72 Q34.8 22.72 30.2 14.99 L28.61 12.33 Q24 4.6 19.39 12.33 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="feathers">
    <path class="s ac" d="M12 30 C16 34 16 40 12 45 C8 40 8 34 12 30 Z"/>
    <path class="s ac" d="M24 33 C28 37 28 42 24 46 C20 42 20 37 24 33 Z"/>
    <path class="s ac" d="M36 30 C40 34 40 40 36 45 C32 40 32 34 36 30 Z"/>
    </g>
    <g data-part="ring">
    <path class="s" d="M9 17 A15 15 0 1 0 39 17 A15 15 0 1 0 9 17 Z M24 6 A11 11 0 1 1 24 28 A11 11 0 1 1 24 6 Z"/>
    </g>
    <g data-part="web">
    <path d="M24 6 L33.6 22 L14.4 22 L24 6"/>
    </g>
    </g>`,
  pen: { 0: "M11.79 31.3 L11.99 43.7", 1: "M23.8 34.3 L23.8 44.7", 2: "M35.79 31.3 L35.99 43.7", 3: [7.4, 6.2, "M25.48 4.15 L25.55 4.16 Q26.81 4.31 28.01 4.71 L28.36 4.83 Q29.49 5.21 30.52 5.81 Q31.54 6.41 32.44 7.2 L32.55 7.29 Q33.45 8.07 34.19 9.01 Q34.92 9.95 35.47 11.01 L35.5 11.07 Q36.08 12.2 36.42 13.42 L36.52 13.77 Q36.83 14.92 36.91 16.11 Q37 17.3 36.85 18.48 L36.84 18.55 Q36.69 19.81 36.29 21.01 L36.17 21.36 Q35.79 22.49 35.19 23.52 Q34.59 24.54 33.8 25.44 L33.71 25.55 Q32.93 26.45 31.99 27.19 Q31.05 27.92 29.99 28.47 L29.93 28.5 Q28.8 29.08 27.58 29.42 L27.23 29.52 Q26.08 29.83 24.89 29.91 Q23.7 30 22.52 29.85 L22.45 29.84 Q21.19 29.69 19.99 29.29 L19.64 29.17 Q18.51 28.79 17.48 28.19 Q16.46 27.59 15.56 26.8 L15.45 26.71 Q14.55 25.93 13.81 24.99 Q13.08 24.05 12.53 22.99 L12.5 22.93 Q11.92 21.8 11.58 20.58 L11.48 20.23 Q11.17 19.08 11.09 17.89 Q11 16.7 11.15 15.52 L11.16 15.45 Q11.31 14.19 11.71 12.99 L11.83 12.64 Q12.21 11.51 12.81 10.48 Q13.41 9.46 14.2 8.56 L14.29 8.45 Q15.07 7.55 16.01 6.81 Q16.95 6.08 18.01 5.53 L18.07 5.5 Q19.2 4.92 20.42 4.58 L20.77 4.48 Q21.92 4.17 23.11 4.09 Q24.3 4 25.48 4.15 Z"] },
  parts: { all: null, feathers: "all", ring: "all", web: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 2], amp: 6, cycles: 2, tone: "none", sfx: "wind" },
  ],
};
