// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "open-book", label: "Open book", group: "School & office", story: "Pages flutter", color: "#4A90FF", accent: "#FF8A3D",
  body: "paper", size: 0.5,
  glass: { front: ["pages"], back: ["cover"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cover">
    <path class="sh" d="M3.4 12 H44.6 V41 A2 2 0 0 1 42.6 43 H5.4 A2 2 0 0 1 3.4 41 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M3.4 12 H44.6 V41 A2 2 0 0 1 42.6 43 H5.4 A2 2 0 0 1 3.4 41 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="pages">
    <path class="sh" d="M23 11 C18 6 11 6 6 8 V38 C11 36 18 36 23 40 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M23 11 C18 6 11 6 6 8 V38 C11 36 18 36 23 40 Z" fill="#4A90FF"/>
    <path class="sh" d="M25 11 C30 6 37 6 42 8 V38 C37 36 30 36 25 40 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M25 11 C30 6 37 6 42 8 V38 C37 36 30 36 25 40 Z" fill="#4A90FF"/>
    <path d="M11 16 L18 17 M11 24 L18 25 M30 17 L37 16 M30 25 L37 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cover">
    <path class="gap" d="M3.4 12 H44.6 V41 A2 2 0 0 1 42.6 43 H5.4 A2 2 0 0 1 3.4 41 Z"/>
    <path d="M3.4 12 H44.6 V41 A2 2 0 0 1 42.6 43 H5.4 A2 2 0 0 1 3.4 41 Z"/>
    </g>
    <g data-part="pages">
    <path class="gap" d="M23 11 C18 6 11 6 6 8 V38 C11 36 18 36 23 40 Z"/>
    <path d="M23 11 C18 6 11 6 6 8 V38 C11 36 18 36 23 40 Z"/>
    <path class="gap" d="M25 11 C30 6 37 6 42 8 V38 C37 36 30 36 25 40 Z"/>
    <path d="M25 11 C30 6 37 6 42 8 V38 C37 36 30 36 25 40 Z"/>
    <path class="ko" d="M10.99 16.1 Q10.8 17.39 12.09 17.57 L16.51 18.21 Q17.8 18.39 17.99 17.1 L18.01 16.9 Q18.2 15.61 16.91 15.43 L12.49 14.79 Q11.2 14.61 11.01 15.9 Z"/>
    <path class="ko" d="M10.99 24.1 Q10.8 25.39 12.09 25.57 L16.51 26.21 Q17.8 26.39 17.99 25.1 L18.01 24.9 Q18.2 23.61 16.91 23.43 L12.49 22.79 Q11.2 22.61 11.01 23.9 Z"/>
    <path class="ko" d="M30.01 17.1 Q30.2 18.39 31.49 18.21 L35.91 17.57 Q37.2 17.39 37.01 16.1 L36.99 15.9 Q36.8 14.61 35.51 14.79 L31.09 15.43 Q29.8 15.61 29.99 16.9 Z"/>
    <path class="ko" d="M30.01 25.1 Q30.2 26.39 31.49 26.21 L35.91 25.57 Q37.2 25.39 37.01 24.1 L36.99 23.9 Q36.8 22.61 35.51 22.79 L31.09 23.43 Q29.8 23.61 29.99 24.9 Z"/>
    </g>`,
  line: `
    <g data-part="cover">
    <path class="s ac" d="M3.4 12 H44.6 V41 A2 2 0 0 1 42.6 43 H5.4 A2 2 0 0 1 3.4 41 Z"/>
    </g>
    <g data-part="pages">
    <path class="s" d="M23 11 C18 6 11 6 6 8 V38 C11 36 18 36 23 40 Z"/>
    <path class="s" d="M25 11 C30 6 37 6 42 8 V38 C37 36 30 36 25 40 Z"/>
    <path d="M11 16 L18 17 M11 24 L18 25 M30 17 L37 16 M30 25 L37 24"/>
    </g>`,
  pen: { 0: [75.2, 7.4], 1: [6.8, 6.8] },
  parts: { cover: null, pages: null },
  motion: [
    { verb: "slide", part: "pages", by: [0, -3], hold: 50, sfx: "rustle" },
  ],
};
