// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "guest-book-user", label: "Guest book user", group: "Desk & paper actions", story: "Page turns, face nods", color: "#2FB383", accent: "#FFC83D",
  body: "paper", size: 0.8,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M7 12 H41 A3 3 0 0 1 44 15 V38 A3 3 0 0 1 41 41 H7 A3 3 0 0 1 4 38 V15 A3 3 0 0 1 7 12 Z" fill="#1F855F" transform="translate(0 2)"/>
    <path d="M7 12 H41 A3 3 0 0 1 44 15 V38 A3 3 0 0 1 41 41 H7 A3 3 0 0 1 4 38 V15 A3 3 0 0 1 7 12 Z" fill="#2FB383"/>
    <path d="M30 35 H33.5 V44 L31.75 42.4 L30 44 Z" fill="#F2B53A"/>
    <path d="M24 11 C20 8.5 12 8.5 7 10 V37 C12 35.5 20 35.5 24 38 Z" fill="#FFFDF7"/>
    <rect class="dt" x="10" y="15" width="12" height="2" rx="1" fill="#C9BFAE"/>
    <rect class="dt" x="10" y="20" width="9" height="2" rx="1" fill="#C9BFAE"/>
    <rect class="dt" x="10" y="25" width="12" height="2" rx="1" fill="#C9BFAE"/>
    <rect class="dt" x="10" y="30" width="9" height="2" rx="1" fill="#C9BFAE"/>
    <path d="M24 11 C28 8.5 36 8.5 41 10 V37 C36 35.5 28 35.5 24 38 Z" fill="#FFFDF7"/>
    <rect class="dt" x="27" y="15" width="12" height="2" rx="1" fill="#C9BFAE"/>
    <rect class="dt" x="27" y="20" width="9" height="2" rx="1" fill="#C9BFAE"/>
    <g data-part="leaf">
    <path d="M24 11 C28 8.5 36 8.5 41 10 V37 C36 35.5 28 35.5 24 38 Z" fill="#FFFDF7"/>
    <rect class="dt" x="27" y="15" width="12" height="2" rx="1" fill="#C9BFAE"/>
    <rect class="dt" x="27" y="20" width="9" height="2" rx="1" fill="#C9BFAE"/>
    <rect class="dt" x="27" y="25" width="12" height="2" rx="1" fill="#C9BFAE"/>
    <rect class="dt" x="27" y="30" width="9" height="2" rx="1" fill="#C9BFAE"/>
    </g>
    <path class="dt" d="M24 11.5 V37.5" stroke="#E3DCCB" stroke-width="1.6"/>
    <path data-part="leafBack" d="M24 11 C28 8.5 36 8.5 41 10 V37 C36 35.5 28 35.5 24 38 Z" fill="#E3DCCB" opacity="0"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#FFC83D"/>
    <g data-part="face">
    <path class="sh" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#FFC83D"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M7 12 H41 A3 3 0 0 1 44 15 V38 A3 3 0 0 1 41 41 H7 A3 3 0 0 1 4 38 V15 A3 3 0 0 1 7 12 Z"/>
    <path class="gap" d="M30 35 H33.5 V44 L31.75 42.4 L30 44 Z"/>
    <path d="M30 35 H33.5 V44 L31.75 42.4 L30 44 Z"/>
    <path class="ko" d="M24 11 C20 8.5 12 8.5 7 10 V37 C12 35.5 20 35.5 24 38 Z"/>
    <path class="ko" d="M24 11 C28 8.5 36 8.5 41 10 V37 C36 35.5 28 35.5 24 38 Z"/>
    <rect class="dt" x="10" y="15" width="12" height="2" rx="1"/>
    <rect class="dt" x="10" y="20" width="9" height="2" rx="1"/>
    <rect class="dt" x="10" y="25" width="12" height="2" rx="1"/>
    <rect class="dt" x="10" y="30" width="9" height="2" rx="1"/>
    <g data-part="leaf">
    <path class="ko" d="M24 11 C28 8.5 36 8.5 41 10 V37 C36 35.5 28 35.5 24 38 Z"/>
    <rect class="dt" x="27" y="15" width="12" height="2" rx="1"/>
    <rect class="dt" x="27" y="20" width="9" height="2" rx="1"/>
    <rect class="dt" x="27" y="25" width="12" height="2" rx="1"/>
    <rect class="dt" x="27" y="30" width="9" height="2" rx="1"/>
    </g>
    <rect x="23.2" y="11" width="1.6" height="27" rx=".8"/>
    <g data-part="leafBack" opacity="0">
    <path class="gap" d="M24 11 C28 8.5 36 8.5 41 10 V37 C36 35.5 28 35.5 24 38 Z"/>
    <path d="M24 11 C28 8.5 36 8.5 41 10 V37 C36 35.5 28 35.5 24 38 Z"/>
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
    <path class="s" d="M7 12 H41 A3 3 0 0 1 44 15 V38 A3 3 0 0 1 41 41 H7 A3 3 0 0 1 4 38 V15 A3 3 0 0 1 7 12 Z"/>
    <path class="s" d="M30 35 H33.5 V44 L31.75 42.4 L30 44 Z"/>
    <path class="s lt" d="M24 11 C20 8.5 12 8.5 7 10 V37 C12 35.5 20 35.5 24 38 Z"/>
    <path class="dt" d="M10.5 16 H21 M10.5 21 H19"/>
    <path class="s lt" d="M24 11 C28 8.5 36 8.5 41 10 V37 C36 35.5 28 35.5 24 38 Z"/>
    <g data-part="leaf">
    <path class="s lt" d="M24 11 C28 8.5 36 8.5 41 10 V37 C36 35.5 28 35.5 24 38 Z"/>
    <path class="dt" d="M27.5 16 H38 M27.5 21 H36"/>
    </g>
    <path data-part="leafBack" class="s lt" d="M24 11 C28 8.5 36 8.5 41 10 V37 C36 35.5 28 35.5 24 38 Z" opacity="0"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  pen: { 0: [89, 7.4], 1: "M31.75 36.3 L31.75 42.7", 2: [5.6, 6.4] },
  parts: { base: null, leaf: "base", leafBack: "base", mark: null, face: "mark" },
  motion: [
    { verb: "press", depth: 1.8, sfx: "rustle", part: "base" },
    { verb: "ring", part: "face", pivot: [35.6, 34.6], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
