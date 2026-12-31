// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "git-branch-search", label: "Git branch search", group: "Everyday actions", story: "Branch grows, lens looks round", color: "#8B5CF6", accent: "#46C8FF", accent2: "#34C96B",
  body: "ui", size: 1,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="branch">
    <path class="sh" d="M12 23.75 L27 23.75 A5.75 5.75 0 0 0 32.75 18 L32.75 11 A3.25 3.25 0 0 1 39.25 11 L39.25 18 A12.25 12.25 0 0 1 27 30.25 L12 30.25 A3.25 3.25 0 0 1 12 23.75 Z" fill="#22994D" transform="translate(0 1.6)"/>
    <path d="M12 23.75 L27 23.75 A5.75 5.75 0 0 0 32.75 18 L32.75 11 A3.25 3.25 0 0 1 39.25 11 L39.25 18 A12.25 12.25 0 0 1 27 30.25 L12 30.25 A3.25 3.25 0 0 1 12 23.75 Z" fill="#34C96B"/>
    <path class="sh" d="M29 11 A7 7 0 1 0 43 11 A7 7 0 1 0 29 11 Z" fill="#22994D" transform="translate(0 1.6)"/>
    <path d="M29 11 A7 7 0 1 0 43 11 A7 7 0 1 0 29 11 Z" fill="#34C96B"/>
    <circle cx="36" cy="11" r="2.8" fill="#fff"/>
    </g>
    <g data-part="trunk">
    <path class="sh" d="M15.25 11 L15.25 37 A3.25 3.25 0 0 1 8.75 37 L8.75 11 A3.25 3.25 0 0 1 15.25 11 Z" fill="#6A3DD6" transform="translate(0 1.6)"/>
    <path d="M15.25 11 L15.25 37 A3.25 3.25 0 0 1 8.75 37 L8.75 11 A3.25 3.25 0 0 1 15.25 11 Z" fill="#8B5CF6"/>
    <path class="sh" d="M5 11 A7 7 0 1 0 19 11 A7 7 0 1 0 5 11 Z" fill="#6A3DD6" transform="translate(0 1.6)"/>
    <path d="M5 11 A7 7 0 1 0 19 11 A7 7 0 1 0 5 11 Z" fill="#8B5CF6"/>
    <circle cx="12" cy="11" r="2.8" fill="#fff"/>
    <g data-part="end">
    <path class="sh" d="M5 37 A7 7 0 1 0 19 37 A7 7 0 1 0 5 37 Z" fill="#6A3DD6" transform="translate(0 1.6)"/>
    <path d="M5 37 A7 7 0 1 0 19 37 A7 7 0 1 0 5 37 Z" fill="#8B5CF6"/>
    <circle cx="12" cy="37" r="2.8" fill="#fff"/>
    </g>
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
    <g data-part="branch">
    <path d="M12 23.75 L27 23.75 A5.75 5.75 0 0 0 32.75 18 L32.75 11 A3.25 3.25 0 0 1 39.25 11 L39.25 18 A12.25 12.25 0 0 1 27 30.25 L12 30.25 A3.25 3.25 0 0 1 12 23.75 Z"/>
    <path d="M29 11 A7 7 0 1 0 43 11 A7 7 0 1 0 29 11 Z"/>
    <circle class="ko" cx="36" cy="11" r="2.8"/>
    </g>
    <g data-part="trunk">
    <path d="M15.25 11 L15.25 37 A3.25 3.25 0 0 1 8.75 37 L8.75 11 A3.25 3.25 0 0 1 15.25 11 Z"/>
    <path d="M5 11 A7 7 0 1 0 19 11 A7 7 0 1 0 5 11 Z"/>
    <circle class="ko" cx="12" cy="11" r="2.8"/>
    <g data-part="end">
    <path d="M5 37 A7 7 0 1 0 19 37 A7 7 0 1 0 5 37 Z"/>
    <circle class="ko" cx="12" cy="37" r="2.8"/>
    </g>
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
    <g data-part="branch">
    <path class="s a2" d="M12 23.75 L27 23.75 A5.75 5.75 0 0 0 32.75 18 L32.75 11 A3.25 3.25 0 0 1 39.25 11 L39.25 18 A12.25 12.25 0 0 1 27 30.25 L12 30.25 A3.25 3.25 0 0 1 12 23.75 Z"/>
    <path class="s a2" d="M29 11 A7 7 0 1 0 43 11 A7 7 0 1 0 29 11 Z"/>
    </g>
    <g data-part="trunk">
    <path class="s" d="M15.25 11 L15.25 37 A3.25 3.25 0 0 1 8.75 37 L8.75 11 A3.25 3.25 0 0 1 15.25 11 Z"/>
    <path class="s" d="M5 11 A7 7 0 1 0 19 11 A7 7 0 1 0 5 11 Z"/>
    <path data-part="end" class="s" d="M5 37 A7 7 0 1 0 19 37 A7 7 0 1 0 5 37 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 0: "M36.07 9.05 L35.74 18.74 Q35.68 20.36 34.98 21.83 Q34.28 23.29 33.11 24.41 L32.8 24.7 Q31.93 25.53 30.86 26.04 L30.76 26.09 Q29.78 26.56 28.72 26.77 Q27.65 26.98 26.57 26.98 L10.05 27", 1: [23, 6.2], 2: "M12 38.95 L12 9.05", 3: [23, 6.2], 5: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, branch: "base", trunk: "base", end: "trunk", mark: null },
  motion: [
    { verb: "pop", part: "branch", scale: 0.6, origin: "8% 85%", tone: "pop" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
