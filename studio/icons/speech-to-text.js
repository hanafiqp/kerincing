// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "speech-to-text", label: "Speech to text", group: "AI & data", story: "You talk, it types", color: "#8B5CF6", accent: "#FF8A3D",
  body: "ui", size: 0.5,
  glass: { front: ["mic"], back: ["words"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="mic">
    <path class="sh" d="M13 4 H14 A6 6 0 0 1 20 10 V20 A6 6 0 0 1 14 26 H13 A6 6 0 0 1 7 20 V10 A6 6 0 0 1 13 4 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M13 4 H14 A6 6 0 0 1 20 10 V20 A6 6 0 0 1 14 26 H13 A6 6 0 0 1 7 20 V10 A6 6 0 0 1 13 4 Z" fill="#8B5CF6"/>
    <path class="sh" d="M3.4 20 Q1.7 20 1.7 21.7 L1.7 26.95 Q1.7 33.9 8.65 33.9 L18.35 33.9 Q25.3 33.9 25.3 26.95 L25.3 21.7 Q25.3 20 23.6 20 L23.2 20 Q21.5 20 21.5 21.7 L21.5 25.05 Q21.5 30.1 16.45 30.1 L10.55 30.1 Q5.5 30.1 5.5 25.05 L5.5 21.7 Q5.5 20 3.8 20 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M3.4 20 Q1.7 20 1.7 21.7 L1.7 26.95 Q1.7 33.9 8.65 33.9 L18.35 33.9 Q25.3 33.9 25.3 26.95 L25.3 21.7 Q25.3 20 23.6 20 L23.2 20 Q21.5 20 21.5 21.7 L21.5 25.05 Q21.5 30.1 16.45 30.1 L10.55 30.1 Q5.5 30.1 5.5 25.05 L5.5 21.7 Q5.5 20 3.8 20 Z" fill="#8B5CF6"/>
    <path class="sh" d="M11.5 32 A2 2 0 0 1 15.5 32 L15.5 43 A2 2 0 0 1 11.5 43 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M11.5 32 A2 2 0 0 1 15.5 32 L15.5 43 A2 2 0 0 1 11.5 43 Z" fill="#8B5CF6"/>
    </g>
    <g data-part="words">
    <path class="sh" d="M31 13.2 A2.2 2.2 0 0 1 31 8.8 L43 8.8 A2.2 2.2 0 0 1 43 13.2 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M31 13.2 A2.2 2.2 0 0 1 31 8.8 L43 8.8 A2.2 2.2 0 0 1 43 13.2 Z" fill="#FF8A3D"/>
    <path class="sh" d="M31 23.2 A2.2 2.2 0 0 1 31 18.8 L41 18.8 A2.2 2.2 0 0 1 41 23.2 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M31 23.2 A2.2 2.2 0 0 1 31 18.8 L41 18.8 A2.2 2.2 0 0 1 41 23.2 Z" fill="#FF8A3D"/>
    <path class="sh" d="M31 33.2 A2.2 2.2 0 0 1 31 28.8 L43 28.8 A2.2 2.2 0 0 1 43 33.2 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M31 33.2 A2.2 2.2 0 0 1 31 28.8 L43 28.8 A2.2 2.2 0 0 1 43 33.2 Z" fill="#FF8A3D"/>
    <path class="sh" d="M25 43.2 A2.2 2.2 0 0 1 25 38.8 L37 38.8 A2.2 2.2 0 0 1 37 43.2 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M25 43.2 A2.2 2.2 0 0 1 25 38.8 L37 38.8 A2.2 2.2 0 0 1 37 43.2 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="mic">
    <path class="gap" d="M13 4 H14 A6 6 0 0 1 20 10 V20 A6 6 0 0 1 14 26 H13 A6 6 0 0 1 7 20 V10 A6 6 0 0 1 13 4 Z"/>
    <path d="M13 4 H14 A6 6 0 0 1 20 10 V20 A6 6 0 0 1 14 26 H13 A6 6 0 0 1 7 20 V10 A6 6 0 0 1 13 4 Z"/>
    <path class="gap" d="M3.4 20 Q1.7 20 1.7 21.7 L1.7 26.95 Q1.7 33.9 8.65 33.9 L18.35 33.9 Q25.3 33.9 25.3 26.95 L25.3 21.7 Q25.3 20 23.6 20 L23.2 20 Q21.5 20 21.5 21.7 L21.5 25.05 Q21.5 30.1 16.45 30.1 L10.55 30.1 Q5.5 30.1 5.5 25.05 L5.5 21.7 Q5.5 20 3.8 20 Z"/>
    <path d="M3.4 20 Q1.7 20 1.7 21.7 L1.7 26.95 Q1.7 33.9 8.65 33.9 L18.35 33.9 Q25.3 33.9 25.3 26.95 L25.3 21.7 Q25.3 20 23.6 20 L23.2 20 Q21.5 20 21.5 21.7 L21.5 25.05 Q21.5 30.1 16.45 30.1 L10.55 30.1 Q5.5 30.1 5.5 25.05 L5.5 21.7 Q5.5 20 3.8 20 Z"/>
    <path class="gap" d="M11.5 32 A2 2 0 0 1 15.5 32 L15.5 43 A2 2 0 0 1 11.5 43 Z"/>
    <path d="M11.5 32 A2 2 0 0 1 15.5 32 L15.5 43 A2 2 0 0 1 11.5 43 Z"/>
    </g>
    <g data-part="words">
    <path class="gap" d="M31 13.2 A2.2 2.2 0 0 1 31 8.8 L43 8.8 A2.2 2.2 0 0 1 43 13.2 Z"/>
    <path d="M31 13.2 A2.2 2.2 0 0 1 31 8.8 L43 8.8 A2.2 2.2 0 0 1 43 13.2 Z"/>
    <path class="gap" d="M31 23.2 A2.2 2.2 0 0 1 31 18.8 L41 18.8 A2.2 2.2 0 0 1 41 23.2 Z"/>
    <path d="M31 23.2 A2.2 2.2 0 0 1 31 18.8 L41 18.8 A2.2 2.2 0 0 1 41 23.2 Z"/>
    <path class="gap" d="M31 33.2 A2.2 2.2 0 0 1 31 28.8 L43 28.8 A2.2 2.2 0 0 1 43 33.2 Z"/>
    <path d="M31 33.2 A2.2 2.2 0 0 1 31 28.8 L43 28.8 A2.2 2.2 0 0 1 43 33.2 Z"/>
    <path class="gap" d="M25 43.2 A2.2 2.2 0 0 1 25 38.8 L37 38.8 A2.2 2.2 0 0 1 37 43.2 Z"/>
    <path d="M25 43.2 A2.2 2.2 0 0 1 25 38.8 L37 38.8 A2.2 2.2 0 0 1 37 43.2 Z"/>
    </g>`,
  line: `
    <g data-part="mic">
    <path class="s" d="M13 4 H14 A6 6 0 0 1 20 10 V20 A6 6 0 0 1 14 26 H13 A6 6 0 0 1 7 20 V10 A6 6 0 0 1 13 4 Z"/>
    <path class="s" d="M3.4 20 Q1.7 20 1.7 21.7 L1.7 26.95 Q1.7 33.9 8.65 33.9 L18.35 33.9 Q25.3 33.9 25.3 26.95 L25.3 21.7 Q25.3 20 23.6 20 L23.2 20 Q21.5 20 21.5 21.7 L21.5 25.05 Q21.5 30.1 16.45 30.1 L10.55 30.1 Q5.5 30.1 5.5 25.05 L5.5 21.7 Q5.5 20 3.8 20 Z"/>
    <path class="s" d="M11.5 32 A2 2 0 0 1 15.5 32 L15.5 43 A2 2 0 0 1 11.5 43 Z"/>
    </g>
    <g data-part="words">
    <path class="s ac" d="M31 13.2 A2.2 2.2 0 0 1 31 8.8 L43 8.8 A2.2 2.2 0 0 1 43 13.2 Z"/>
    <path class="s ac" d="M31 23.2 A2.2 2.2 0 0 1 31 18.8 L41 18.8 A2.2 2.2 0 0 1 41 23.2 Z"/>
    <path class="s ac" d="M31 33.2 A2.2 2.2 0 0 1 31 28.8 L43 28.8 A2.2 2.2 0 0 1 43 33.2 Z"/>
    <path class="s ac" d="M25 43.2 A2.2 2.2 0 0 1 25 38.8 L37 38.8 A2.2 2.2 0 0 1 37 43.2 Z"/>
    </g>`,
  pen: { 0: [8, 6.2], 1: "M3.6 20 L3.6 26 Q3.6 32 9.6 32 L17.4 32 Q23.4 32 23.4 26 L23.4 20", 2: "M13.5 31.5 L13.5 43.5", 3: "M30.3 11 L43.7 11", 4: "M30.3 21 L41.7 21", 5: "M30.3 31 L43.7 31", 6: "M24.3 41 L37.7 41" },
  parts: { mic: null, words: null },
  motion: [
    { verb: "press", part: "mic", depth: 1.8, sfx: "typing" },
    { verb: "slide", part: "words", by: [2, 0], hold: 50, sfx: "none", delay: 110 },
  ],
};
