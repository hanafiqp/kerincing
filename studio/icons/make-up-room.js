// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "make-up-room", label: "Make up room", group: "Hotel desk", story: "Yes, please clean", color: "#2FC274", accent: "#FFBE2E",
  body: "paper", size: 0.6,
  glass: { front: ["broom"], back: ["hanger"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="hanger">
    <path class="sh" d="M24 2.6 A11 11 0 0 1 35 13.6 V39 A6 6 0 0 1 29 45 H15 A6 6 0 0 1 9 39 V13.6 A11 11 0 0 1 20 2.6 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M24 2.6 A11 11 0 0 1 35 13.6 V39 A6 6 0 0 1 29 45 H15 A6 6 0 0 1 9 39 V13.6 A11 11 0 0 1 20 2.6 Z" fill="#2FC274"/>
    <path d="M16.4 13 A5.6 5.6 0 1 0 27.6 13 A5.6 5.6 0 1 0 16.4 13 Z" fill="#d1f2e0"/>
    </g>
    <g data-part="broom">
    <path class="sh" d="M31.68 18.92 A1.7 1.7 0 0 1 34.32 21.08 L25.32 32.08 A1.7 1.7 0 0 1 22.68 29.92 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M31.68 18.92 A1.7 1.7 0 0 1 34.32 21.08 L25.32 32.08 A1.7 1.7 0 0 1 22.68 29.92 Z" fill="#FFBE2E"/>
    <path class="sh" d="M16 33 L23 28 L29 34.4 L23 42 C19 41 16.4 38 16 33 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M16 33 L23 28 L29 34.4 L23 42 C19 41 16.4 38 16 33 Z" fill="#FFBE2E"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="hanger">
    <path class="gap" d="M24 2.6 A11 11 0 0 1 35 13.6 V39 A6 6 0 0 1 29 45 H15 A6 6 0 0 1 9 39 V13.6 A11 11 0 0 1 20 2.6 Z"/>
    <path d="M24 2.6 A11 11 0 0 1 35 13.6 V39 A6 6 0 0 1 29 45 H15 A6 6 0 0 1 9 39 V13.6 A11 11 0 0 1 20 2.6 Z"/>
    <path class="ko" d="M16.4 13 A5.6 5.6 0 1 0 27.6 13 A5.6 5.6 0 1 0 16.4 13 Z"/>
    </g>
    <g data-part="broom">
    <path class="gap" d="M31.68 18.92 A1.7 1.7 0 0 1 34.32 21.08 L25.32 32.08 A1.7 1.7 0 0 1 22.68 29.92 Z"/>
    <path d="M31.68 18.92 A1.7 1.7 0 0 1 34.32 21.08 L25.32 32.08 A1.7 1.7 0 0 1 22.68 29.92 Z"/>
    <path class="gap" d="M16 33 L23 28 L29 34.4 L23 42 C19 41 16.4 38 16 33 Z"/>
    <path d="M16 33 L23 28 L29 34.4 L23 42 C19 41 16.4 38 16 33 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="hanger">
    <path class="s" d="M24 2.6 A11 11 0 0 1 35 13.6 V39 A6 6 0 0 1 29 45 H15 A6 6 0 0 1 9 39 V13.6 A11 11 0 0 1 20 2.6 Z"/>
    <path class="s lt" d="M16.4 13 A5.6 5.6 0 1 0 27.6 13 A5.6 5.6 0 1 0 16.4 13 Z"/>
    </g>
    <g data-part="broom">
    <path class="s ac" d="M31.68 18.92 A1.7 1.7 0 0 1 34.32 21.08 L25.32 32.08 A1.7 1.7 0 0 1 22.68 29.92 Z"/>
    <path class="s ac" d="M16 33 L23 28 L29 34.4 L23 42 C19 41 16.4 38 16 33 Z"/>
    </g>
    </g>`,
  pen: { 0: [9.2, 7.4], 2: "M33.13 19.85 L23.87 31.15" },
  parts: { all: null, hanger: "all", broom: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [22, 13], amp: 9, cycles: 2, tone: "none", sfx: "rustle" },
  ],
};
