// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "lychee", label: "Lychee", group: "Fruit basket", story: "Pop it out", color: "#FF5C93", accent: "#2FC274",
  body: "plant", size: 0.1,
  glass: { front: ["fruit"], back: ["leaf"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="leaf">
    <path class="sh" d="M24 12 C20.36 13.26 15.39 9.94 14.39 3.94 C20.48 3.88 24.6 8.2 24 12 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M24 12 C20.36 13.26 15.39 9.94 14.39 3.94 C20.48 3.88 24.6 8.2 24 12 Z" fill="#2FC274"/>
    <path class="sh" d="M24 12 C23.4 8.2 27.52 3.88 33.61 3.94 C32.61 9.94 27.64 13.26 24 12 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M24 12 C23.4 8.2 27.52 3.88 33.61 3.94 C32.61 9.94 27.64 13.26 24 12 Z" fill="#2FC274"/>
    </g>
    <g data-part="fruit">
    <path class="sh" d="M7.4 28 A16.6 16.6 0 1 0 40.6 28 A16.6 16.6 0 1 0 7.4 28 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M7.4 28 A16.6 16.6 0 1 0 40.6 28 A16.6 16.6 0 1 0 7.4 28 Z" fill="#FF5C93"/>
    <circle cx="18" cy="22" r="1.7" fill="#fff"/>
    <circle cx="26" cy="20" r="1.7" fill="#fff"/>
    <circle cx="32" cy="26" r="1.7" fill="#fff"/>
    <circle cx="22" cy="29" r="1.7" fill="#fff"/>
    <circle cx="16" cy="31" r="1.7" fill="#fff"/>
    <circle cx="29" cy="34" r="1.7" fill="#fff"/>
    <circle cx="21" cy="37" r="1.7" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="leaf">
    <path class="gap" d="M24 12 C20.36 13.26 15.39 9.94 14.39 3.94 C20.48 3.88 24.6 8.2 24 12 Z"/>
    <path d="M24 12 C20.36 13.26 15.39 9.94 14.39 3.94 C20.48 3.88 24.6 8.2 24 12 Z"/>
    <path class="gap" d="M24 12 C23.4 8.2 27.52 3.88 33.61 3.94 C32.61 9.94 27.64 13.26 24 12 Z"/>
    <path d="M24 12 C23.4 8.2 27.52 3.88 33.61 3.94 C32.61 9.94 27.64 13.26 24 12 Z"/>
    </g>
    <g data-part="fruit">
    <path class="gap" d="M7.4 28 A16.6 16.6 0 1 0 40.6 28 A16.6 16.6 0 1 0 7.4 28 Z"/>
    <path d="M7.4 28 A16.6 16.6 0 1 0 40.6 28 A16.6 16.6 0 1 0 7.4 28 Z"/>
    <circle class="ko" cx="18" cy="22" r="1.7"/>
    <circle class="ko" cx="26" cy="20" r="1.7"/>
    <circle class="ko" cx="32" cy="26" r="1.7"/>
    <circle class="ko" cx="22" cy="29" r="1.7"/>
    <circle class="ko" cx="16" cy="31" r="1.7"/>
    <circle class="ko" cx="29" cy="34" r="1.7"/>
    <circle class="ko" cx="21" cy="37" r="1.7"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="leaf">
    <path class="s ac" d="M24 12 C20.36 13.26 15.39 9.94 14.39 3.94 C20.48 3.88 24.6 8.2 24 12 Z"/>
    <path class="s ac" d="M24 12 C23.4 8.2 27.52 3.88 33.61 3.94 C32.61 9.94 27.64 13.26 24 12 Z"/>
    </g>
    <g data-part="fruit">
    <path class="s" d="M7.4 28 A16.6 16.6 0 1 0 40.6 28 A16.6 16.6 0 1 0 7.4 28 Z"/>
    <circle class="dot" cx="18" cy="22" r="1.44"/>
    <circle class="dot" cx="26" cy="20" r="1.44"/>
    <circle class="dot" cx="32" cy="26" r="1.44"/>
    <circle class="dot" cx="22" cy="29" r="1.44"/>
    <circle class="dot" cx="16" cy="31" r="1.44"/>
    <circle class="dot" cx="29" cy="34" r="1.44"/>
    <circle class="dot" cx="21" cy="37" r="1.44"/>
    </g>
    </g>`,
  pen: { 0: "M23.3 9.98 L22 9.55 Q20.7 9.12 19.66 8.24 L15.46 4.69", 1: "M26.11 11.66 L26.76 10.46 Q27.41 9.25 28.46 8.38 L32.68 4.86", 2: [58.4, 7.2] },
  parts: { all: null, leaf: "all", fruit: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, -4], hold: 50, sfx: "pop" },
  ],
};
