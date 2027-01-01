// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "anglerfish", label: "Anglerfish", group: "Sea animals", story: "Follow the nice light", color: "#26315C", accent: "#FFBE2E",
  body: "creature", size: 1,
  glass: { front: ["lamp", "light", "body"], back: [], top: ["teeth", "eye"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="lamp">
    <path class="sh" d="M27.2 14.96 Q28.57 14.69 28.29 13.31 L27.1 7.32 Q26.31 3.4 22.31 3.4 L15.59 3.4 Q11.85 3.4 10.66 6.95 L9.92 9.17 Q9.48 10.49 10.81 10.94 L11.19 11.06 Q12.52 11.51 12.96 10.18 L13.34 9.05 Q14.15 6.6 16.74 6.6 L19.69 6.6 Q23.69 6.6 24.47 10.52 L25.16 13.94 Q25.43 15.31 26.8 15.04 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M27.2 14.96 Q28.57 14.69 28.29 13.31 L27.1 7.32 Q26.31 3.4 22.31 3.4 L15.59 3.4 Q11.85 3.4 10.66 6.95 L9.92 9.17 Q9.48 10.49 10.81 10.94 L11.19 11.06 Q12.52 11.51 12.96 10.18 L13.34 9.05 Q14.15 6.6 16.74 6.6 L19.69 6.6 Q23.69 6.6 24.47 10.52 L25.16 13.94 Q25.43 15.31 26.8 15.04 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="light">
    <path class="sh" d="M6.2 13 A4.2 4.2 0 1 0 14.6 13 A4.2 4.2 0 1 0 6.2 13 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M6.2 13 A4.2 4.2 0 1 0 14.6 13 A4.2 4.2 0 1 0 6.2 13 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M5 27 C8 18 18 14 27 15 C33 15.6 37 19 38.4 23 L45 17 V39 L38 33 C35 39 29 43.6 21 43.6 C12 43.6 7 38 6 33 L20 31 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M5 27 C8 18 18 14 27 15 C33 15.6 37 19 38.4 23 L45 17 V39 L38 33 C35 39 29 43.6 21 43.6 C12 43.6 7 38 6 33 L20 31 Z" fill="#26315C"/>
    </g>
    <g data-part="teeth">
    <path class="sh" d="M8 27 L11 31.6 L13.6 26.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M8 27 L11 31.6 L13.6 26.6 Z" fill="#FFBE2E"/>
    <path class="sh" d="M15 26 L17.6 31 L20 25.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M15 26 L17.6 31 L20 25.6 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="eye">
    <circle cx="25" cy="22.6" r="2.4" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="lamp">
    <path class="gap" d="M27.2 14.96 Q28.57 14.69 28.29 13.31 L27.1 7.32 Q26.31 3.4 22.31 3.4 L15.59 3.4 Q11.85 3.4 10.66 6.95 L9.92 9.17 Q9.48 10.49 10.81 10.94 L11.19 11.06 Q12.52 11.51 12.96 10.18 L13.34 9.05 Q14.15 6.6 16.74 6.6 L19.69 6.6 Q23.69 6.6 24.47 10.52 L25.16 13.94 Q25.43 15.31 26.8 15.04 Z"/>
    <path d="M27.2 14.96 Q28.57 14.69 28.29 13.31 L27.1 7.32 Q26.31 3.4 22.31 3.4 L15.59 3.4 Q11.85 3.4 10.66 6.95 L9.92 9.17 Q9.48 10.49 10.81 10.94 L11.19 11.06 Q12.52 11.51 12.96 10.18 L13.34 9.05 Q14.15 6.6 16.74 6.6 L19.69 6.6 Q23.69 6.6 24.47 10.52 L25.16 13.94 Q25.43 15.31 26.8 15.04 Z"/>
    </g>
    <g data-part="light">
    <path class="gap" d="M6.2 13 A4.2 4.2 0 1 0 14.6 13 A4.2 4.2 0 1 0 6.2 13 Z"/>
    <path d="M6.2 13 A4.2 4.2 0 1 0 14.6 13 A4.2 4.2 0 1 0 6.2 13 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M5 27 C8 18 18 14 27 15 C33 15.6 37 19 38.4 23 L45 17 V39 L38 33 C35 39 29 43.6 21 43.6 C12 43.6 7 38 6 33 L20 31 Z"/>
    <path d="M5 27 C8 18 18 14 27 15 C33 15.6 37 19 38.4 23 L45 17 V39 L38 33 C35 39 29 43.6 21 43.6 C12 43.6 7 38 6 33 L20 31 Z"/>
    </g>
    <g data-part="teeth">
    <path class="gap" d="M8 27 L11 31.6 L13.6 26.6 Z"/>
    <path d="M8 27 L11 31.6 L13.6 26.6 Z"/>
    <path class="gap" d="M15 26 L17.6 31 L20 25.6 Z"/>
    <path d="M15 26 L17.6 31 L20 25.6 Z"/>
    </g>
    <g data-part="eye">
    <circle class="ko" cx="25" cy="22.6" r="2.4"/>
    </g>`,
  line: `
    <g data-part="lamp">
    <path class="s ac" d="M27.2 14.96 Q28.57 14.69 28.29 13.31 L27.1 7.32 Q26.31 3.4 22.31 3.4 L15.59 3.4 Q11.85 3.4 10.66 6.95 L9.92 9.17 Q9.48 10.49 10.81 10.94 L11.19 11.06 Q12.52 11.51 12.96 10.18 L13.34 9.05 Q14.15 6.6 16.74 6.6 L19.69 6.6 Q23.69 6.6 24.47 10.52 L25.16 13.94 Q25.43 15.31 26.8 15.04 Z"/>
    </g>
    <g data-part="light">
    <path class="s ac" d="M6.2 13 A4.2 4.2 0 1 0 14.6 13 A4.2 4.2 0 1 0 6.2 13 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M5 27 C8 18 18 14 27 15 C33 15.6 37 19 38.4 23 L45 17 V39 L38 33 C35 39 29 43.6 21 43.6 C12 43.6 7 38 6 33 L20 31 Z"/>
    </g>
    <g data-part="teeth">
    <path class="s ac" d="M8 27 L11 31.6 L13.6 26.6 Z"/>
    <path class="s ac" d="M15 26 L17.6 31 L20 25.6 Z"/>
    </g>
    <g data-part="eye">
    <circle class="dot" cx="25" cy="22.6" r="2.04"/>
    </g>`,
  pen: { 0: "M27 15 L25.98 9.9 Q25 5 20 5 L16.16 5 Q13 5 12 8 L11 11", 2: [52.4, 7.4] },
  parts: { lamp: null, light: null, body: null, teeth: null, eye: null },
  motion: [
    { verb: "pop", part: "light", scale: 1.3, sfx: "glow" },
  ],
};
