// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "guest-book-clock", label: "Guest book clock", group: "Desk & paper actions", story: "Page turns, hands tick", color: "#2FB383", accent: "#B98CFF",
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
    <path class="sh" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#B98CFF"/>
    <g data-part="hands">
    <path d="M36.7 34.6 A1.1 1.1 0 0 1 34.5 34.6 L34.5 29.92 A1.1 1.1 0 0 1 36.7 29.92 Z" fill="#fff"/>
    <path d="M35.09 35.57 A1.1 1.1 0 0 1 36.11 33.63 L39.53 35.43 A1.1 1.1 0 0 1 38.51 37.37 Z" fill="#fff"/>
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
    <path class="gap" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <g data-part="hands">
    <path class="ko" d="M36.9 34.6 A1.3 1.3 0 0 1 34.3 34.6 L34.3 29.92 A1.3 1.3 0 0 1 36.9 29.92 Z"/>
    <path class="ko" d="M34.99 35.75 A1.3 1.3 0 0 1 36.21 33.45 L39.63 35.25 A1.3 1.3 0 0 1 38.41 37.55 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 0: [89, 7.4], 1: "M31.75 36.3 L31.75 42.7", 2: [5.6, 6.4] },
  parts: { base: null, leaf: "base", leafBack: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "press", depth: 1.8, sfx: "rustle", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
