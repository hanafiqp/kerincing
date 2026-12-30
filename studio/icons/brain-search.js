// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "brain-search", label: "Brain search", group: "Health actions", story: "Idea stirs, lens looks round", color: "#FF5C93", accent: "#46C8FF", accent2: "#8B5CF6",
  body: "creature", size: 0.8,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="left">
    <path class="sh" d="M22.4 8 A6 6 0 0 0 12.6 10 A6.6 6.6 0 0 0 6.6 18 A7 7 0 0 0 5 28.6 A7 7 0 0 0 10.6 37 A6.6 6.6 0 0 0 22.4 39.4 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M22.4 8 A6 6 0 0 0 12.6 10 A6.6 6.6 0 0 0 6.6 18 A7 7 0 0 0 5 28.6 A7 7 0 0 0 10.6 37 A6.6 6.6 0 0 0 22.4 39.4 Z" fill="#FF5C93"/>
    <path d="M13 19 L17 19.6 L17.6 23.6 M11.4 29.4 L16 30" fill="none" stroke="#c14979" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="right">
    <path class="sh" d="M25.6 8 A6 6 0 0 1 35.4 10 A6.6 6.6 0 0 1 41.4 18 A7 7 0 0 1 43 28.6 A7 7 0 0 1 37.4 37 A6.6 6.6 0 0 1 25.6 39.4 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M25.6 8 A6 6 0 0 1 35.4 10 A6.6 6.6 0 0 1 41.4 18 A7 7 0 0 1 43 28.6 A7 7 0 0 1 37.4 37 A6.6 6.6 0 0 1 25.6 39.4 Z" fill="#8B5CF6"/>
    <path d="M35 19 L31 19.6 L30.4 23.6 M36.6 29.4 L32 30" fill="none" stroke="#6b49c3" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#46C8FF"/>
    <path class="sh" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#46C8FF"/>
    <path d="M30.17 33 A3.83 3.83 0 1 0 37.83 33 A3.83 3.83 0 1 0 30.17 33 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="left">
    <path class="gap" d="M22.4 8 A6 6 0 0 0 12.6 10 A6.6 6.6 0 0 0 6.6 18 A7 7 0 0 0 5 28.6 A7 7 0 0 0 10.6 37 A6.6 6.6 0 0 0 22.4 39.4 Z"/>
    <path d="M22.4 8 A6 6 0 0 0 12.6 10 A6.6 6.6 0 0 0 6.6 18 A7 7 0 0 0 5 28.6 A7 7 0 0 0 10.6 37 A6.6 6.6 0 0 0 22.4 39.4 Z"/>
    <path class="ko" d="M12.98 19.1 Q12.79 20.39 14.08 20.58 L14.97 20.72 Q15.77 20.83 15.88 21.63 L16.02 22.52 Q16.21 23.81 17.5 23.62 L17.7 23.58 Q18.99 23.39 18.8 22.11 L18.35 19.16 Q18.23 18.37 17.44 18.25 L14.49 17.8 Q13.21 17.61 13.02 18.9 Z"/>
    <path class="ko" d="M11.39 29.5 Q11.22 30.79 12.51 30.96 L14.53 31.22 Q15.82 31.39 15.99 30.1 L16.01 29.9 Q16.18 28.61 14.89 28.44 L12.87 28.18 Q11.58 28.01 11.41 29.3 Z"/>
    </g>
    <g data-part="right">
    <path class="gap" d="M25.6 8 A6 6 0 0 1 35.4 10 A6.6 6.6 0 0 1 41.4 18 A7 7 0 0 1 43 28.6 A7 7 0 0 1 37.4 37 A6.6 6.6 0 0 1 25.6 39.4 Z"/>
    <path d="M25.6 8 A6 6 0 0 1 35.4 10 A6.6 6.6 0 0 1 41.4 18 A7 7 0 0 1 43 28.6 A7 7 0 0 1 37.4 37 A6.6 6.6 0 0 1 25.6 39.4 Z"/>
    <path class="ko" d="M34.98 18.9 Q34.79 17.61 33.51 17.8 L30.56 18.25 Q29.77 18.37 29.65 19.16 L29.2 22.11 Q29.01 23.39 30.3 23.58 L30.5 23.62 Q31.79 23.81 31.98 22.52 L32.12 21.63 Q32.23 20.83 33.03 20.72 L33.92 20.58 Q35.21 20.39 35.02 19.1 Z"/>
    <path class="ko" d="M36.59 29.3 Q36.42 28.01 35.13 28.18 L33.11 28.44 Q31.82 28.61 31.99 29.9 L32.01 30.1 Q32.18 31.39 33.47 31.22 L35.49 30.96 Q36.78 30.79 36.61 29.5 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path class="gap" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path class="ko" d="M30.37 33 A3.63 3.63 0 1 0 37.63 33 A3.63 3.63 0 1 0 30.37 33 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="left">
    <path class="s" d="M22.4 8 A6 6 0 0 0 12.6 10 A6.6 6.6 0 0 0 6.6 18 A7 7 0 0 0 5 28.6 A7 7 0 0 0 10.6 37 A6.6 6.6 0 0 0 22.4 39.4 Z"/>
    <path d="M13 19 L17 19.6 L17.6 23.6 M11.4 29.4 L16 30"/>
    </g>
    <g data-part="right">
    <path class="s a2" d="M25.6 8 A6 6 0 0 1 35.4 10 A6.6 6.6 0 0 1 41.4 18 A7 7 0 0 1 43 28.6 A7 7 0 0 1 37.4 37 A6.6 6.6 0 0 1 25.6 39.4 Z"/>
    <path d="M35 19 L31 19.6 L30.4 23.6 M36.6 29.4 L32 30"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 0: [24.8, 6.7], 2: [24.8, 6.7], 4: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, left: "base", right: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.6, sfx: "squish", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
