// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "succulent", label: "Succulent", group: "Plants", story: "Happy to be forgotten", color: "#2FC274", accent: "#FF8A3D",
  body: "plant", size: 0.4,
  glass: { front: ["pot"], back: ["leaves"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="leaves">
    <path class="sh" d="M24 26 C13.76 25.76 4.57 18.05 8.68 13.14 C12.79 8.24 21.99 15.96 24 26 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M24 26 C13.76 25.76 4.57 18.05 8.68 13.14 C12.79 8.24 21.99 15.96 24 26 Z" fill="#2FC274"/>
    <path class="sh" d="M24 26 C26.01 15.96 35.21 8.24 39.32 13.14 C43.43 18.05 34.24 25.76 24 26 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M24 26 C26.01 15.96 35.21 8.24 39.32 13.14 C43.43 18.05 34.24 25.76 24 26 Z" fill="#2FC274"/>
    <path class="sh" d="M24 26 C17.2 16.96 17.2 3.4 24 3.4 C30.8 3.4 30.8 16.96 24 26 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M24 26 C17.2 16.96 17.2 3.4 24 3.4 C30.8 3.4 30.8 16.96 24 26 Z" fill="#2FC274"/>
    <path class="sh" d="M24 26 C17.31 30.51 8.39 29.26 9.15 23.91 C9.9 18.56 18.81 19.82 24 26 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M24 26 C17.31 30.51 8.39 29.26 9.15 23.91 C9.9 18.56 18.81 19.82 24 26 Z" fill="#2FC274"/>
    <path class="sh" d="M24 26 C29.19 19.82 38.1 18.56 38.85 23.91 C39.61 29.26 30.69 30.51 24 26 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M24 26 C29.19 19.82 38.1 18.56 38.85 23.91 C39.61 29.26 30.69 30.51 24 26 Z" fill="#2FC274"/>
    </g>
    <g data-part="pot">
    <path class="sh" d="M11 28 H37 L34 42 A3 3 0 0 1 31 44.6 H17 A3 3 0 0 1 14 42 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M11 28 H37 L34 42 A3 3 0 0 1 31 44.6 H17 A3 3 0 0 1 14 42 Z" fill="#FF8A3D"/>
    <path class="sh" d="M11 25 H37 A3 3 0 0 1 40 28 V29 A3 3 0 0 1 37 32 H11 A3 3 0 0 1 8 29 V28 A3 3 0 0 1 11 25 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M11 25 H37 A3 3 0 0 1 40 28 V29 A3 3 0 0 1 37 32 H11 A3 3 0 0 1 8 29 V28 A3 3 0 0 1 11 25 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="leaves">
    <path class="gap" d="M24 26 C13.76 25.76 4.57 18.05 8.68 13.14 C12.79 8.24 21.99 15.96 24 26 Z"/>
    <path d="M24 26 C13.76 25.76 4.57 18.05 8.68 13.14 C12.79 8.24 21.99 15.96 24 26 Z"/>
    <path class="gap" d="M24 26 C26.01 15.96 35.21 8.24 39.32 13.14 C43.43 18.05 34.24 25.76 24 26 Z"/>
    <path d="M24 26 C26.01 15.96 35.21 8.24 39.32 13.14 C43.43 18.05 34.24 25.76 24 26 Z"/>
    <path class="gap" d="M24 26 C17.2 16.96 17.2 3.4 24 3.4 C30.8 3.4 30.8 16.96 24 26 Z"/>
    <path d="M24 26 C17.2 16.96 17.2 3.4 24 3.4 C30.8 3.4 30.8 16.96 24 26 Z"/>
    <path class="gap" d="M24 26 C17.31 30.51 8.39 29.26 9.15 23.91 C9.9 18.56 18.81 19.82 24 26 Z"/>
    <path d="M24 26 C17.31 30.51 8.39 29.26 9.15 23.91 C9.9 18.56 18.81 19.82 24 26 Z"/>
    <path class="gap" d="M24 26 C29.19 19.82 38.1 18.56 38.85 23.91 C39.61 29.26 30.69 30.51 24 26 Z"/>
    <path d="M24 26 C29.19 19.82 38.1 18.56 38.85 23.91 C39.61 29.26 30.69 30.51 24 26 Z"/>
    </g>
    <g data-part="pot">
    <path class="gap" d="M11 28 H37 L34 42 A3 3 0 0 1 31 44.6 H17 A3 3 0 0 1 14 42 Z"/>
    <path d="M11 28 H37 L34 42 A3 3 0 0 1 31 44.6 H17 A3 3 0 0 1 14 42 Z"/>
    <path class="gap" d="M11 25 H37 A3 3 0 0 1 40 28 V29 A3 3 0 0 1 37 32 H11 A3 3 0 0 1 8 29 V28 A3 3 0 0 1 11 25 Z"/>
    <path d="M11 25 H37 A3 3 0 0 1 40 28 V29 A3 3 0 0 1 37 32 H11 A3 3 0 0 1 8 29 V28 A3 3 0 0 1 11 25 Z"/>
    </g>`,
  line: `
    <g data-part="leaves">
    <path class="s" d="M24 26 C13.76 25.76 4.57 18.05 8.68 13.14 C12.79 8.24 21.99 15.96 24 26 Z"/>
    <path class="s" d="M24 26 C26.01 15.96 35.21 8.24 39.32 13.14 C43.43 18.05 34.24 25.76 24 26 Z"/>
    <path class="s" d="M24 26 C17.2 16.96 17.2 3.4 24 3.4 C30.8 3.4 30.8 16.96 24 26 Z"/>
    <path class="s" d="M24 26 C17.31 30.51 8.39 29.26 9.15 23.91 C9.9 18.56 18.81 19.82 24 26 Z"/>
    <path class="s" d="M24 26 C29.19 19.82 38.1 18.56 38.85 23.91 C39.61 29.26 30.69 30.51 24 26 Z"/>
    </g>
    <g data-part="pot">
    <path class="s ac" d="M11 28 H37 L34 42 A3 3 0 0 1 31 44.6 H17 A3 3 0 0 1 14 42 Z"/>
    <path class="s ac" d="M11 25 H37 A3 3 0 0 1 40 28 V29 A3 3 0 0 1 37 32 H11 A3 3 0 0 1 8 29 V28 A3 3 0 0 1 11 25 Z"/>
    </g>`,
  pen: { 2: [28.4, 6.2], 5: [32.6, 6.2], 6: "M38.7 28.5 L9.3 28.5" },
  parts: { leaves: null, pot: null },
  motion: [
    { verb: "pop", part: "leaves", scale: 1.06, sfx: "rustle", origin: "50% 100%" },
  ],
};
