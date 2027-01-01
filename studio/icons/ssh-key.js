// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ssh-key", label: "SSH key", group: "API & keys", story: "Let me into the shell", color: "#8B5CF6", accent: "#FFBE2E",
  body: "ui", size: 0.5,
  glass: { front: ["bow", "line"], back: ["shaft"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="shaft">
    <path class="sh" d="M24 22.8 A2.8 2.8 0 0 1 24 17.2 L44 17.2 A2.8 2.8 0 0 1 44 22.8 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M24 22.8 A2.8 2.8 0 0 1 24 17.2 L44 17.2 A2.8 2.8 0 0 1 44 22.8 Z" fill="#FFBE2E"/>
    <path class="sh" d="M39.9 21 A2.5 2.5 0 0 1 44.9 21 L44.9 29 A2.5 2.5 0 0 1 39.9 29 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M39.9 21 A2.5 2.5 0 0 1 44.9 21 L44.9 29 A2.5 2.5 0 0 1 39.9 29 Z" fill="#FFBE2E"/>
    <path class="sh" d="M31.5 21 A2.5 2.5 0 0 1 36.5 21 L36.5 27 A2.5 2.5 0 0 1 31.5 27 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M31.5 21 A2.5 2.5 0 0 1 36.5 21 L36.5 27 A2.5 2.5 0 0 1 31.5 27 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="bow">
    <path class="sh" d="M9 8 H22 A6 6 0 0 1 28 14 V26 A6 6 0 0 1 22 32 H9 A6 6 0 0 1 3 26 V14 A6 6 0 0 1 9 8 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M9 8 H22 A6 6 0 0 1 28 14 V26 A6 6 0 0 1 22 32 H9 A6 6 0 0 1 3 26 V14 A6 6 0 0 1 9 8 Z" fill="#8B5CF6"/>
    <path d="M9.4 14.6 L14.4 20 L9.4 25.4 M17.4 25.4 L21.6 25.4" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="line">
    <path class="sh" d="M5 42.9 A2.3 2.3 0 0 1 5 38.3 L31 38.3 A2.3 2.3 0 0 1 31 42.9 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M5 42.9 A2.3 2.3 0 0 1 5 38.3 L31 38.3 A2.3 2.3 0 0 1 31 42.9 Z" fill="#7C8DB5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="shaft">
    <path class="gap" d="M24 22.8 A2.8 2.8 0 0 1 24 17.2 L44 17.2 A2.8 2.8 0 0 1 44 22.8 Z"/>
    <path d="M24 22.8 A2.8 2.8 0 0 1 24 17.2 L44 17.2 A2.8 2.8 0 0 1 44 22.8 Z"/>
    <path class="gap" d="M39.9 21 A2.5 2.5 0 0 1 44.9 21 L44.9 29 A2.5 2.5 0 0 1 39.9 29 Z"/>
    <path d="M39.9 21 A2.5 2.5 0 0 1 44.9 21 L44.9 29 A2.5 2.5 0 0 1 39.9 29 Z"/>
    <path class="gap" d="M31.5 21 A2.5 2.5 0 0 1 36.5 21 L36.5 27 A2.5 2.5 0 0 1 31.5 27 Z"/>
    <path d="M31.5 21 A2.5 2.5 0 0 1 36.5 21 L36.5 27 A2.5 2.5 0 0 1 31.5 27 Z"/>
    </g>
    <g data-part="bow">
    <path class="gap" d="M9 8 H22 A6 6 0 0 1 28 14 V26 A6 6 0 0 1 22 32 H9 A6 6 0 0 1 3 26 V14 A6 6 0 0 1 9 8 Z"/>
    <path d="M9 8 H22 A6 6 0 0 1 28 14 V26 A6 6 0 0 1 22 32 H9 A6 6 0 0 1 3 26 V14 A6 6 0 0 1 9 8 Z"/>
    <path class="ko" d="M9.3 14.69 Q8.05 15.85 9.21 17.09 L11.35 19.41 Q11.9 20 11.35 20.59 L9.21 22.91 Q8.05 24.15 9.3 25.31 L9.5 25.49 Q10.75 26.65 11.9 25.4 L16.36 20.59 Q16.9 20 16.36 19.41 L11.9 14.6 Q10.75 13.35 9.5 14.51 Z"/>
    <path class="ko" d="M17.4 25.54 Q17.4 27.24 19.1 27.24 L19.9 27.24 Q21.6 27.24 21.6 25.54 L21.6 25.26 Q21.6 23.56 19.9 23.56 L19.1 23.56 Q17.4 23.56 17.4 25.26 Z"/>
    </g>
    <g data-part="line">
    <path class="gap" d="M5 42.9 A2.3 2.3 0 0 1 5 38.3 L31 38.3 A2.3 2.3 0 0 1 31 42.9 Z"/>
    <path d="M5 42.9 A2.3 2.3 0 0 1 5 38.3 L31 38.3 A2.3 2.3 0 0 1 31 42.9 Z"/>
    </g>`,
  line: `
    <g data-part="shaft">
    <path class="s ac" d="M24 22.8 A2.8 2.8 0 0 1 24 17.2 L44 17.2 A2.8 2.8 0 0 1 44 22.8 Z"/>
    <path class="s ac" d="M39.9 21 A2.5 2.5 0 0 1 44.9 21 L44.9 29 A2.5 2.5 0 0 1 39.9 29 Z"/>
    <path class="s ac" d="M31.5 21 A2.5 2.5 0 0 1 36.5 21 L36.5 27 A2.5 2.5 0 0 1 31.5 27 Z"/>
    </g>
    <g data-part="bow">
    <path class="s" d="M9 8 H22 A6 6 0 0 1 28 14 V26 A6 6 0 0 1 22 32 H9 A6 6 0 0 1 3 26 V14 A6 6 0 0 1 9 8 Z"/>
    <path d="M9.4 14.6 L14.4 20 L9.4 25.4 M17.4 25.4 L21.6 25.4"/>
    </g>
    <g data-part="line">
    <path class="s ac" d="M5 42.9 A2.3 2.3 0 0 1 5 38.3 L31 38.3 A2.3 2.3 0 0 1 31 42.9 Z"/>
    </g>`,
  pen: { 0: "M22.7 20 L45.3 20", 1: "M42.4 20 L42.4 30", 2: "M34 20 L34 28", 3: [5, 6.4], 5: "M4.2 40.6 L31.8 40.6" },
  parts: { shaft: null, bow: null, line: null },
  motion: [
    { verb: "slide", part: "shaft", by: [2.4, 0], hold: 50, sfx: "key" },
  ],
};
