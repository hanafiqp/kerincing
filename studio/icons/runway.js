// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "runway", label: "Runway", group: "Aircraft", story: "Cleared for takeoff", color: "#7C8DB5", accent: "#FFBE2E",
  body: "stone", size: 4,
  glass: { front: ["strip"], back: ["lamps", "plane"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="strip">
    <path class="sh" d="M15.79 23.3 Q17 21 19.6 21 L28.4 21 Q31 21 32.21 23.3 L42.39 42.7 Q43.6 45 41 45 L7 45 Q4.4 45 5.61 42.7 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M15.79 23.3 Q17 21 19.6 21 L28.4 21 Q31 21 32.21 23.3 L42.39 42.7 Q43.6 45 41 45 L7 45 Q4.4 45 5.61 42.7 Z" fill="#7C8DB5"/>
    <path d="M24 27 L24 30 M24 36.4 L24 41" fill="none" stroke="#fff" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="lamps">
    <path class="sh" d="M5.7 28 A2.7 2.7 0 1 0 11.1 28 A2.7 2.7 0 1 0 5.7 28 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M5.7 28 A2.7 2.7 0 1 0 11.1 28 A2.7 2.7 0 1 0 5.7 28 Z" fill="#FFBE2E"/>
    <path class="sh" d="M36.9 28 A2.7 2.7 0 1 0 42.3 28 A2.7 2.7 0 1 0 36.9 28 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M36.9 28 A2.7 2.7 0 1 0 42.3 28 A2.7 2.7 0 1 0 36.9 28 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="plane">
    <path class="sh" d="M21 4.4 A3 3 0 0 1 27 4.4 L27 15 A3 3 0 0 1 21 15 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M21 4.4 A3 3 0 0 1 27 4.4 L27 15 A3 3 0 0 1 21 15 Z" fill="#FFBE2E"/>
    <path class="sh" d="M22.64 8.35 Q24 8 25.36 8.35 L40.84 12.3 Q42 12.6 42 13.8 L42 13.8 Q42 15 40.8 14.91 L25.4 13.71 Q24 13.6 22.6 13.71 L7.2 14.91 Q6 15 6 13.8 L6 13.8 Q6 12.6 7.16 12.3 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M22.64 8.35 Q24 8 25.36 8.35 L40.84 12.3 Q42 12.6 42 13.8 L42 13.8 Q42 15 40.8 14.91 L25.4 13.71 Q24 13.6 22.6 13.71 L7.2 14.91 Q6 15 6 13.8 L6 13.8 Q6 12.6 7.16 12.3 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="strip">
    <path class="gap" d="M15.79 23.3 Q17 21 19.6 21 L28.4 21 Q31 21 32.21 23.3 L42.39 42.7 Q43.6 45 41 45 L7 45 Q4.4 45 5.61 42.7 Z"/>
    <path d="M15.79 23.3 Q17 21 19.6 21 L28.4 21 Q31 21 32.21 23.3 L42.39 42.7 Q43.6 45 41 45 L7 45 Q4.4 45 5.61 42.7 Z"/>
    <path class="ko" d="M23.45 27 Q21.95 27 21.95 28.5 L21.95 28.5 Q21.95 30 23.45 30 L24.55 30 Q26.05 30 26.05 28.5 L26.05 28.5 Q26.05 27 24.55 27 Z"/>
    <path class="ko" d="M23.85 36.4 Q21.95 36.4 21.95 38.3 L21.95 39.1 Q21.95 41 23.85 41 L24.15 41 Q26.05 41 26.05 39.1 L26.05 38.3 Q26.05 36.4 24.15 36.4 Z"/>
    </g>
    <g data-part="lamps">
    <path class="gap" d="M5.7 28 A2.7 2.7 0 1 0 11.1 28 A2.7 2.7 0 1 0 5.7 28 Z"/>
    <path d="M5.7 28 A2.7 2.7 0 1 0 11.1 28 A2.7 2.7 0 1 0 5.7 28 Z"/>
    <path class="gap" d="M36.9 28 A2.7 2.7 0 1 0 42.3 28 A2.7 2.7 0 1 0 36.9 28 Z"/>
    <path d="M36.9 28 A2.7 2.7 0 1 0 42.3 28 A2.7 2.7 0 1 0 36.9 28 Z"/>
    </g>
    <g data-part="plane">
    <path class="gap" d="M21 4.4 A3 3 0 0 1 27 4.4 L27 15 A3 3 0 0 1 21 15 Z"/>
    <path d="M21 4.4 A3 3 0 0 1 27 4.4 L27 15 A3 3 0 0 1 21 15 Z"/>
    <path class="gap" d="M22.64 8.35 Q24 8 25.36 8.35 L40.84 12.3 Q42 12.6 42 13.8 L42 13.8 Q42 15 40.8 14.91 L25.4 13.71 Q24 13.6 22.6 13.71 L7.2 14.91 Q6 15 6 13.8 L6 13.8 Q6 12.6 7.16 12.3 Z"/>
    <path d="M22.64 8.35 Q24 8 25.36 8.35 L40.84 12.3 Q42 12.6 42 13.8 L42 13.8 Q42 15 40.8 14.91 L25.4 13.71 Q24 13.6 22.6 13.71 L7.2 14.91 Q6 15 6 13.8 L6 13.8 Q6 12.6 7.16 12.3 Z"/>
    </g>`,
  line: `
    <g data-part="strip">
    <path class="s" d="M15.79 23.3 Q17 21 19.6 21 L28.4 21 Q31 21 32.21 23.3 L42.39 42.7 Q43.6 45 41 45 L7 45 Q4.4 45 5.61 42.7 Z"/>
    <path d="M24 27 L24 30 M24 36.4 L24 41"/>
    </g>
    <g data-part="lamps">
    <path class="s ac" d="M5.7 28 A2.7 2.7 0 1 0 11.1 28 A2.7 2.7 0 1 0 5.7 28 Z"/>
    <path class="s ac" d="M36.9 28 A2.7 2.7 0 1 0 42.3 28 A2.7 2.7 0 1 0 36.9 28 Z"/>
    </g>
    <g data-part="plane">
    <path class="s ac" d="M21 4.4 A3 3 0 0 1 27 4.4 L27 15 A3 3 0 0 1 21 15 Z"/>
    <path class="s ac" d="M22.64 8.35 Q24 8 25.36 8.35 L40.84 12.3 Q42 12.6 42 13.8 L42 13.8 Q42 15 40.8 14.91 L25.4 13.71 Q24 13.6 22.6 13.71 L7.2 14.91 Q6 15 6 13.8 L6 13.8 Q6 12.6 7.16 12.3 Z"/>
    </g>`,
  pen: { 0: [6.2, 7.2], 4: "M24 2.9 L24 16.5", 5: "M7.25 13.53 L24 10.91 L40.75 13.53" },
  parts: { strip: null, lamps: null, plane: null },
  motion: [
    { verb: "slide", part: "plane", by: [0, -3], hold: 50, sfx: "aircraft" },
    { verb: "pop", part: "lamps", scale: 1.2, sfx: "none" },
  ],
};
