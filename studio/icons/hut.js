// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hut", label: "Hut", group: "Buildings", story: "Straw roof rustles", color: "#C98A3A", accent: "#FFBE2E",
  body: "wood", size: 2,
  glass: { front: ["body"], back: ["top"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="body">
    <path class="sh" d="M11 23 H37 A2 2 0 0 1 39 25 V42 A2 2 0 0 1 37 44 H11 A2 2 0 0 1 9 42 V25 A2 2 0 0 1 11 23 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M11 23 H37 A2 2 0 0 1 39 25 V42 A2 2 0 0 1 37 44 H11 A2 2 0 0 1 9 42 V25 A2 2 0 0 1 11 23 Z" fill="#C98A3A"/>
    <path d="M19 44 V34.4 A5 5 0 0 1 29 34.4 V44 Z" fill="#f3e5d4"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M22 4 A3 3 0 0 1 26 4 C32 11 39 17 45 21 A2 2 0 0 1 44 25 H4 A2 2 0 0 1 3 21 C9 17 16 11 22 4 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M22 4 A3 3 0 0 1 26 4 C32 11 39 17 45 21 A2 2 0 0 1 44 25 H4 A2 2 0 0 1 3 21 C9 17 16 11 22 4 Z" fill="#FFBE2E"/>
    <path d="M18 14 L14 22 M24 13 L24 22 M30 14 L34 22" fill="none" stroke="#c1922f" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="body">
    <path class="gap" d="M11 23 H37 A2 2 0 0 1 39 25 V42 A2 2 0 0 1 37 44 H11 A2 2 0 0 1 9 42 V25 A2 2 0 0 1 11 23 Z"/>
    <path d="M11 23 H37 A2 2 0 0 1 39 25 V42 A2 2 0 0 1 37 44 H11 A2 2 0 0 1 9 42 V25 A2 2 0 0 1 11 23 Z"/>
    <path class="ko" d="M19 44 V34.4 A5 5 0 0 1 29 34.4 V44 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M22 4 A3 3 0 0 1 26 4 C32 11 39 17 45 21 A2 2 0 0 1 44 25 H4 A2 2 0 0 1 3 21 C9 17 16 11 22 4 Z"/>
    <path d="M22 4 A3 3 0 0 1 26 4 C32 11 39 17 45 21 A2 2 0 0 1 44 25 H4 A2 2 0 0 1 3 21 C9 17 16 11 22 4 Z"/>
    <path class="ko" d="M17.91 13.95 Q16.74 13.37 16.16 14.53 L13.33 20.21 Q12.74 21.37 13.91 21.95 L14.09 22.05 Q15.26 22.63 15.84 21.47 L18.67 15.79 Q19.26 14.63 18.09 14.05 Z"/>
    <path class="ko" d="M23.9 13 Q22.6 13 22.6 14.3 L22.6 20.7 Q22.6 22 23.9 22 L24.1 22 Q25.4 22 25.4 20.7 L25.4 14.3 Q25.4 13 24.1 13 Z"/>
    <path class="ko" d="M29.91 14.05 Q28.74 14.63 29.33 15.79 L32.16 21.47 Q32.74 22.63 33.91 22.05 L34.09 21.95 Q35.26 21.37 34.67 20.21 L31.84 14.53 Q31.26 13.37 30.09 13.95 Z"/>
    </g>`,
  line: `
    <g data-part="body">
    <path class="s" d="M11 23 H37 A2 2 0 0 1 39 25 V42 A2 2 0 0 1 37 44 H11 A2 2 0 0 1 9 42 V25 A2 2 0 0 1 11 23 Z"/>
    <path class="s lt" d="M19 44 V34.4 A5 5 0 0 1 29 34.4 V44 Z"/>
    </g>
    <g data-part="top">
    <path class="s ac" d="M22 4 A3 3 0 0 1 26 4 C32 11 39 17 45 21 A2 2 0 0 1 44 25 H4 A2 2 0 0 1 3 21 C9 17 16 11 22 4 Z"/>
    <path d="M18 14 L14 22 M24 13 L24 22 M30 14 L34 22"/>
    </g>`,
  pen: { 0: [36.8, 6.9], 2: [10.4, 7.4] },
  parts: { body: null, top: null },
  motion: [
    { verb: "ring", part: "top", pivot: [24, 24], style: "rattle", amp: 4, cycles: 3, tone: "none", sfx: "rustle" },
  ],
};
