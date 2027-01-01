// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "guest-book-x", label: "Guest book x", group: "Desk & paper actions", story: "Page turns, x shakes no", color: "#2FB383", accent: "#FF5263",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FF5263"/>
    <path d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z" fill="#fff"/>
    <path d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z"/>
    <path class="ko" d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M32.7 31.7 L38.5 37.5 M38.5 31.7 L32.7 37.5"/>
    </g>`,
  pen: { 0: [89, 7.4], 1: "M31.75 36.3 L31.75 42.7", 2: [5.6, 6.4] },
  parts: { base: null, leaf: "base", leafBack: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.8, sfx: "rustle", part: "base" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
