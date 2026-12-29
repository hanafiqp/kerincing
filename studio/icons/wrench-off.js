// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "wrench-off", label: "Wrench off", group: "Basic tools", story: "Wrench turns, line strikes it out", color: "#3D8BFF", accent: "#FF5263", accent2: "#F5C451",
  body: "metal", size: 0.9,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="wrench">
    <g transform="rotate(45 24 24)">
    <path class="sh" d="M17 20 H38 V28 H17 Z" fill="#2A66CC" transform="translate(0 1)"/>
    <path d="M17 20 H38 V28 H17 Z" fill="#3D8BFF"/>
    <rect class="hl" x="20" y="21.6" width="12" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <path class="sh" d="M1.07 19 A9.8 9.8 0 1 1 1.07 29 H12.39 L15.27 24 L12.39 19 Z" fill="#2A66CC" transform="translate(0 1)"/>
    <path d="M1.07 19 A9.8 9.8 0 1 1 1.07 29 H12.39 L15.27 24 L12.39 19 Z" fill="#3D8BFF"/>
    <path class="sh" d="M34.3 24 A7.2 7.2 0 1 0 48.7 24 A7.2 7.2 0 1 0 34.3 24 Z" fill="#2A66CC" transform="translate(0 1)"/>
    <path d="M34.3 24 A7.2 7.2 0 1 0 48.7 24 A7.2 7.2 0 1 0 34.3 24 Z" fill="#3D8BFF"/>
    <circle cx="41.5" cy="24" r="3" fill="#DCE9FF"/>
    <path class="sh" d="M15.27 24 L12.39 29 H6.61 L3.73 24 L6.61 19 H12.39 Z" fill="#C9952A" transform="translate(0 0)"/>
    <path d="M15.27 24 L12.39 29 H6.61 L3.73 24 L6.61 19 H12.39 Z" fill="#F5C451"/>
    <circle class="dt" cx="9.5" cy="24" r="1.9" fill="#C9952A"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M39.33 4.42 A2.3 2.3 0 0 1 42.67 7.58 L8.67 43.58 A2.3 2.3 0 0 1 5.33 40.42 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M39.33 4.42 A2.3 2.3 0 0 1 42.67 7.58 L8.67 43.58 A2.3 2.3 0 0 1 5.33 40.42 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="wrench">
    <g transform="rotate(45 24 24)">
    <path d="M17 20 H38 V28 H17 Z"/>
    <path d="M1.07 19 A9.8 9.8 0 1 1 1.07 29 H12.39 L15.27 24 L12.39 19 Z"/>
    <path d="M34.3 24 A7.2 7.2 0 1 0 48.7 24 A7.2 7.2 0 1 0 34.3 24 Z"/>
    <circle class="ko" cx="41.5" cy="24" r="3"/>
    <path class="gap" d="M15.27 24 L12.39 29 H6.61 L3.73 24 L6.61 19 H12.39 Z"/>
    <path d="M15.27 24 L12.39 29 H6.61 L3.73 24 L6.61 19 H12.39 Z"/>
    <circle class="ko dt" cx="9.5" cy="24" r="1.7"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M39.33 4.42 A2.3 2.3 0 0 1 42.67 7.58 L8.67 43.58 A2.3 2.3 0 0 1 5.33 40.42 Z"/>
    <path d="M39.33 4.42 A2.3 2.3 0 0 1 42.67 7.58 L8.67 43.58 A2.3 2.3 0 0 1 5.33 40.42 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="wrench">
    <g transform="rotate(45 24 24)">
    <path class="s" d="M17 20 H38 V28 H17 Z"/>
    <path class="s" d="M1.07 19 A9.8 9.8 0 1 1 1.07 29 H12.39 L15.27 24 L12.39 19 Z"/>
    <path class="s" d="M34.3 24 A7.2 7.2 0 1 0 48.7 24 A7.2 7.2 0 1 0 34.3 24 Z"/>
    <circle class="s lt" cx="41.5" cy="24" r="2.8"/>
    <path class="s a2" d="M15.27 24 L12.39 29 H6.61 L3.73 24 L6.61 19 H12.39 Z"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M39.33 4.42 A2.3 2.3 0 0 1 42.67 7.58 L8.67 43.58 A2.3 2.3 0 0 1 5.33 40.42 Z"/>
    </g>`,
  parts: { base: null, wrench: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [13.75, 13.75], amp: 12, cycles: 1, tone: "none", sfx: "clink", part: "base" },
    { verb: "pop", part: "mark", scale: 1.1, origin: "100% 0%", sfx: "remove", delay: 150 },
  ],
};
