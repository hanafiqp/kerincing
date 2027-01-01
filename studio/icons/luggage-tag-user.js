// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "luggage-tag-user", label: "Luggage tag user", group: "Desk & paper actions", story: "Tag swings, face nods", color: "#D69A4E", accent: "#20C997",
  body: "leather", size: 0.1,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="tag">
    <g data-part="top">
    <path class="sh" d="M20 8 H28 Q29.6 8 30.8 9.2 L33.8 12.2 Q35 13.4 35 15 V32 H13 V15 Q13 13.4 14.2 12.2 L17.2 9.2 Q18.4 8 20 8 Z" fill="#A8722F" transform="translate(0 1.5)"/>
    <path d="M20 8 H28 Q29.6 8 30.8 9.2 L33.8 12.2 Q35 13.4 35 15 V32 H13 V15 Q13 13.4 14.2 12.2 L17.2 9.2 Q18.4 8 20 8 Z" fill="#D69A4E"/>
    <circle class="dt" cx="24" cy="13.5" r="3.8" fill="#F6E1C2"/>
    <circle cx="24" cy="13.5" r="2.4" fill="#A8722F"/>
    <rect class="dt" x="17" y="19.5" width="14" height="2" rx="1" fill="#F6E1C2"/>
    <rect class="dt" x="17" y="23.5" width="10" height="2" rx="1" fill="#F6E1C2"/>
    <rect class="dt" x="17" y="27.5" width="12" height="2" rx="1" fill="#F6E1C2"/>
    <path d="M24 13.5 C19.5 10 19.5 4 24 3.5 C28.5 4 28.5 10 24 13.5" fill="none" stroke="#D9483B" stroke-width="2.2" stroke-linecap="round"/>
    </g>
    <g data-part="stub">
    <path class="sh" d="M13 32 H35 V41 A3 3 0 0 1 32 44 H16 A3 3 0 0 1 13 41 Z" fill="#A8722F" transform="translate(0 1.5)"/>
    <path d="M13 32 H35 V41 A3 3 0 0 1 32 44 H16 A3 3 0 0 1 13 41 Z" fill="#D69A4E"/>
    <path class="dt" d="M14.5 32.6 H33.5" stroke="#A8722F" stroke-width="1.6" stroke-dasharray="2 2"/>
    <rect x="16" y="35.5" width="16" height="3.5" rx="1.5" fill="#F6E1C2"/>
    <rect class="hl" x="16" y="40.8" width="6" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#20C997"/>
    <g data-part="face">
    <path class="sh" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#20C997"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="tag">
    <g data-part="top">
    <path d="M20 8 H28 Q29.6 8 30.8 9.2 L33.8 12.2 Q35 13.4 35 15 V32 H13 V15 Q13 13.4 14.2 12.2 L17.2 9.2 Q18.4 8 20 8 Z"/>
    <path fill-rule="evenodd" d="M24 14.6 C18.4 10.4 18.4 2.6 24 2.1 C29.6 2.6 29.6 10.4 24 14.6 Z M24 11.9 C26.6 9.8 26.6 5 24 4.5 C21.4 5 21.4 9.8 24 11.9 Z"/>
    <circle class="ko" cx="24" cy="13.5" r="2.4"/>
    <rect class="ko dt" x="17" y="19.5" width="14" height="2" rx="1"/>
    <rect class="ko dt" x="17" y="23.5" width="10" height="2" rx="1"/>
    <rect class="ko dt" x="17" y="27.5" width="12" height="2" rx="1"/>
    </g>
    <g data-part="stub">
    <path class="gap" d="M13 32 H35 V41 A3 3 0 0 1 32 44 H16 A3 3 0 0 1 13 41 Z"/>
    <path d="M13 32 H35 V41 A3 3 0 0 1 32 44 H16 A3 3 0 0 1 13 41 Z"/>
    <rect class="ko" x="16" y="35.5" width="16" height="3.5" rx="1.5"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="gap" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="tag">
    <g data-part="top">
    <path class="s" d="M20 8 H28 Q29.6 8 30.8 9.2 L33.8 12.2 Q35 13.4 35 15 V32 H13 V15 Q13 13.4 14.2 12.2 L17.2 9.2 Q18.4 8 20 8 Z"/>
    <circle cx="24" cy="13.5" r="2.2"/>
    <path d="M24 11.3 C20.5 8.5 20.5 4 24 3.5 C27.5 4 27.5 8.5 24 11.3"/>
    <rect class="s lt" x="16.5" y="18.5" width="15" height="10.5" rx="3"/>
    <path class="dt" d="M19.5 22.5 H28.5 M19.5 25.5 H26"/>
    </g>
    <g data-part="stub">
    <path class="s" d="M13 32 H35 V41 A3 3 0 0 1 32 44 H16 A3 3 0 0 1 13 41 Z"/>
    <path d="M17.5 37.2 H30.5"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  pen: { 0: [12.8, 6.3], 5: [45.8, 6.2] },
  parts: { base: null, tag: "base", top: "tag", stub: "tag", mark: null, face: "mark" },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 8, cycles: 1, tone: "none", sfx: "flap", part: "base" },
    { verb: "ring", part: "face", pivot: [35.6, 34.6], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
