// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "code-review", label: "Code review", group: "Developer", story: "Looks over the lines", color: "#16B8C4", accent: "#FF8A3D",
  body: "glass", size: 0.3,
  glass: { front: ["page"], back: ["lens"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M8.6 5 H32.6 A5 5 0 0 1 37.6 10 V34 A5 5 0 0 1 32.6 39 H8.6 A5 5 0 0 1 3.6 34 V10 A5 5 0 0 1 8.6 5 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M8.6 5 H32.6 A5 5 0 0 1 37.6 10 V34 A5 5 0 0 1 32.6 39 H8.6 A5 5 0 0 1 3.6 34 V10 A5 5 0 0 1 8.6 5 Z" fill="#16B8C4"/>
    <path d="M14 14 L9.4 19 L14 24 M23 14 L27.6 19 L23 24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="lens">
    <path class="sh" d="M37.23 40.77 A2.5 2.5 0 0 1 40.77 37.23 L45.77 42.23 A2.5 2.5 0 0 1 42.23 45.77 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M37.23 40.77 A2.5 2.5 0 0 1 40.77 37.23 L45.77 42.23 A2.5 2.5 0 0 1 42.23 45.77 Z" fill="#FF8A3D"/>
    <path class="sh" d="M23.4 32.4 A9.6 9.6 0 1 0 42.6 32.4 A9.6 9.6 0 1 0 23.4 32.4 Z M33 27.8 A4.6 4.6 0 1 1 33 37 A4.6 4.6 0 1 1 33 27.8 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M23.4 32.4 A9.6 9.6 0 1 0 42.6 32.4 A9.6 9.6 0 1 0 23.4 32.4 Z M33 27.8 A4.6 4.6 0 1 1 33 37 A4.6 4.6 0 1 1 33 27.8 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="page">
    <path class="gap" d="M8.6 5 H32.6 A5 5 0 0 1 37.6 10 V34 A5 5 0 0 1 32.6 39 H8.6 A5 5 0 0 1 3.6 34 V10 A5 5 0 0 1 8.6 5 Z"/>
    <path d="M8.6 5 H32.6 A5 5 0 0 1 37.6 10 V34 A5 5 0 0 1 32.6 39 H8.6 A5 5 0 0 1 3.6 34 V10 A5 5 0 0 1 8.6 5 Z"/>
    <path class="ko" d="M13.9 13.91 Q12.65 12.76 11.5 14.01 L7.45 18.41 Q6.91 19 7.45 19.59 L11.5 23.99 Q12.65 25.24 13.9 24.09 L14.1 23.91 Q15.35 22.76 14.2 21.51 L12.44 19.59 Q11.89 19 12.44 18.41 L14.2 16.49 Q15.35 15.24 14.1 14.09 Z"/>
    <path class="ko" d="M22.9 14.09 Q21.65 15.24 22.8 16.49 L24.56 18.41 Q25.11 19 24.56 19.59 L22.8 21.51 Q21.65 22.76 22.9 23.91 L23.1 24.09 Q24.35 25.24 25.5 23.99 L29.55 19.59 Q30.09 19 29.55 18.41 L25.5 14.01 Q24.35 12.76 23.1 13.91 Z"/>
    </g>
    <g data-part="lens">
    <path class="gap" d="M37.23 40.77 A2.5 2.5 0 0 1 40.77 37.23 L45.77 42.23 A2.5 2.5 0 0 1 42.23 45.77 Z"/>
    <path d="M37.23 40.77 A2.5 2.5 0 0 1 40.77 37.23 L45.77 42.23 A2.5 2.5 0 0 1 42.23 45.77 Z"/>
    <path class="gap" d="M23.4 32.4 A9.6 9.6 0 1 0 42.6 32.4 A9.6 9.6 0 1 0 23.4 32.4 Z M33 27.8 A4.6 4.6 0 1 1 33 37 A4.6 4.6 0 1 1 33 27.8 Z"/>
    <path d="M23.4 32.4 A9.6 9.6 0 1 0 42.6 32.4 A9.6 9.6 0 1 0 23.4 32.4 Z M33 27.8 A4.6 4.6 0 1 1 33 37 A4.6 4.6 0 1 1 33 27.8 Z"/>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M8.6 5 H32.6 A5 5 0 0 1 37.6 10 V34 A5 5 0 0 1 32.6 39 H8.6 A5 5 0 0 1 3.6 34 V10 A5 5 0 0 1 8.6 5 Z"/>
    <path d="M14 14 L9.4 19 L14 24 M23 14 L27.6 19 L23 24"/>
    </g>
    <g data-part="lens">
    <path class="s ac" d="M37.23 40.77 A2.5 2.5 0 0 1 40.77 37.23 L45.77 42.23 A2.5 2.5 0 0 1 42.23 45.77 Z"/>
    <path class="s ac" d="M23.4 32.4 A9.6 9.6 0 1 0 42.6 32.4 A9.6 9.6 0 1 0 23.4 32.4 Z M33 27.8 A4.6 4.6 0 1 1 33 37 A4.6 4.6 0 1 1 33 27.8 Z"/>
    </g>`,
  parts: { page: null, lens: null },
  motion: [
    { verb: "ring", part: "lens", pivot: [33, 33], amp: 10, cycles: 2, tone: "none", sfx: "query" },
  ],
};
