// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "recorder", label: "Recorder", group: "Music", story: "First song at school", color: "#16B8C4", accent: "#FF8A3D",
  body: "plastic", size: 0.3,
  glass: { front: ["tube"], back: ["mouth"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="mouth">
    <path class="sh" d="M38.85 7.17 L40.83 9.15 A2.6 2.6 45 0 1 40.83 12.83 L37.44 16.22 A2.6 2.6 45 0 1 33.76 16.22 L31.78 14.24 A2.6 2.6 45 0 1 31.78 10.56 L35.17 7.17 A2.6 2.6 45 0 1 38.85 7.17 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M38.85 7.17 L40.83 9.15 A2.6 2.6 45 0 1 40.83 12.83 L37.44 16.22 A2.6 2.6 45 0 1 33.76 16.22 L31.78 14.24 A2.6 2.6 45 0 1 31.78 10.56 L35.17 7.17 A2.6 2.6 45 0 1 38.85 7.17 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="tube">
    <path class="sh" d="M29.66 11.27 L36.73 18.34 L16.22 38.85 L14.1 43.8 L4.2 33.9 L9.15 31.78 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M29.66 11.27 L36.73 18.34 L16.22 38.85 L14.1 43.8 L4.2 33.9 L9.15 31.78 Z" fill="#16B8C4"/>
    <circle cx="28.24" cy="19.76" r="1.9" fill="#fff"/>
    <circle cx="23.29" cy="24.71" r="1.9" fill="#fff"/>
    <circle cx="18.34" cy="29.66" r="1.9" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="mouth">
    <path class="gap" d="M38.85 7.17 L40.83 9.15 A2.6 2.6 45 0 1 40.83 12.83 L37.44 16.22 A2.6 2.6 45 0 1 33.76 16.22 L31.78 14.24 A2.6 2.6 45 0 1 31.78 10.56 L35.17 7.17 A2.6 2.6 45 0 1 38.85 7.17 Z"/>
    <path d="M38.85 7.17 L40.83 9.15 A2.6 2.6 45 0 1 40.83 12.83 L37.44 16.22 A2.6 2.6 45 0 1 33.76 16.22 L31.78 14.24 A2.6 2.6 45 0 1 31.78 10.56 L35.17 7.17 A2.6 2.6 45 0 1 38.85 7.17 Z"/>
    </g>
    <g data-part="tube">
    <path class="gap" d="M29.66 11.27 L36.73 18.34 L16.22 38.85 L14.1 43.8 L4.2 33.9 L9.15 31.78 Z"/>
    <path d="M29.66 11.27 L36.73 18.34 L16.22 38.85 L14.1 43.8 L4.2 33.9 L9.15 31.78 Z"/>
    <circle class="ko" cx="28.24" cy="19.76" r="1.9"/>
    <circle class="ko" cx="23.29" cy="24.71" r="1.9"/>
    <circle class="ko" cx="18.34" cy="29.66" r="1.9"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="mouth">
    <path class="s ac" d="M38.85 7.17 L40.83 9.15 A2.6 2.6 45 0 1 40.83 12.83 L37.44 16.22 A2.6 2.6 45 0 1 33.76 16.22 L31.78 14.24 A2.6 2.6 45 0 1 31.78 10.56 L35.17 7.17 A2.6 2.6 45 0 1 38.85 7.17 Z"/>
    </g>
    <g data-part="tube">
    <path class="s" d="M29.66 11.27 L36.73 18.34 L16.22 38.85 L14.1 43.8 L4.2 33.9 L9.15 31.78 Z"/>
    <circle class="dot" cx="28.24" cy="19.76" r="1.61"/>
    <circle class="dot" cx="23.29" cy="24.71" r="1.61"/>
    <circle class="dot" cx="18.34" cy="29.66" r="1.61"/>
    </g>
    </g>`,
  pen: { 1: [15.2, 6.6] },
  parts: { all: null, mouth: "all", tube: "all" },
  motion: [
    { verb: "slide", part: "all", by: [2, -2], hold: 50, sfx: "flute" },
  ],
};
