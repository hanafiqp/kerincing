// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "parachute", label: "Parachute", group: "Aircraft", story: "Opens with a jolt", color: "#FF5263", accent: "#7C8DB5",
  body: "cloth", size: 1,
  glass: { front: ["canopy"], back: ["lines", "load"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="canopy">
    <path class="sh" d="M4 21 A20 17.4 0 0 1 44 21 C41 18.6 37 18.6 34 21 C31 18.6 27 18.6 24 21 C21 18.6 17 18.6 14 21 C11 18.6 7 18.6 4 21 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M4 21 A20 17.4 0 0 1 44 21 C41 18.6 37 18.6 34 21 C31 18.6 27 18.6 24 21 C21 18.6 17 18.6 14 21 C11 18.6 7 18.6 4 21 Z" fill="#FF5263"/>
    </g>
    <g data-part="lines">
    <path class="sh" d="M4.8 22.05 A1.6 1.6 0 0 1 7.2 19.95 L21.2 35.95 A1.6 1.6 0 0 1 18.8 38.05 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M4.8 22.05 A1.6 1.6 0 0 1 7.2 19.95 L21.2 35.95 A1.6 1.6 0 0 1 18.8 38.05 Z" fill="#7C8DB5"/>
    <path class="sh" d="M40.8 19.95 A1.6 1.6 0 0 1 43.2 22.05 L29.2 38.05 A1.6 1.6 0 0 1 26.8 35.95 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M40.8 19.95 A1.6 1.6 0 0 1 43.2 22.05 L29.2 38.05 A1.6 1.6 0 0 1 26.8 35.95 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="load">
    <path class="sh" d="M19 32 H29 A2.6 2.6 0 0 1 31.6 34.6 V41.8 A2.6 2.6 0 0 1 29 44.4 H19 A2.6 2.6 0 0 1 16.4 41.8 V34.6 A2.6 2.6 0 0 1 19 32 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M19 32 H29 A2.6 2.6 0 0 1 31.6 34.6 V41.8 A2.6 2.6 0 0 1 29 44.4 H19 A2.6 2.6 0 0 1 16.4 41.8 V34.6 A2.6 2.6 0 0 1 19 32 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="canopy">
    <path class="gap" d="M4 21 A20 17.4 0 0 1 44 21 C41 18.6 37 18.6 34 21 C31 18.6 27 18.6 24 21 C21 18.6 17 18.6 14 21 C11 18.6 7 18.6 4 21 Z"/>
    <path d="M4 21 A20 17.4 0 0 1 44 21 C41 18.6 37 18.6 34 21 C31 18.6 27 18.6 24 21 C21 18.6 17 18.6 14 21 C11 18.6 7 18.6 4 21 Z"/>
    </g>
    <g data-part="lines">
    <path class="gap" d="M4.8 22.05 A1.6 1.6 0 0 1 7.2 19.95 L21.2 35.95 A1.6 1.6 0 0 1 18.8 38.05 Z"/>
    <path d="M4.8 22.05 A1.6 1.6 0 0 1 7.2 19.95 L21.2 35.95 A1.6 1.6 0 0 1 18.8 38.05 Z"/>
    <path class="gap" d="M40.8 19.95 A1.6 1.6 0 0 1 43.2 22.05 L29.2 38.05 A1.6 1.6 0 0 1 26.8 35.95 Z"/>
    <path d="M40.8 19.95 A1.6 1.6 0 0 1 43.2 22.05 L29.2 38.05 A1.6 1.6 0 0 1 26.8 35.95 Z"/>
    </g>
    <g data-part="load">
    <path class="gap" d="M19 32 H29 A2.6 2.6 0 0 1 31.6 34.6 V41.8 A2.6 2.6 0 0 1 29 44.4 H19 A2.6 2.6 0 0 1 16.4 41.8 V34.6 A2.6 2.6 0 0 1 19 32 Z"/>
    <path d="M19 32 H29 A2.6 2.6 0 0 1 31.6 34.6 V41.8 A2.6 2.6 0 0 1 29 44.4 H19 A2.6 2.6 0 0 1 16.4 41.8 V34.6 A2.6 2.6 0 0 1 19 32 Z"/>
    </g>`,
  line: `
    <g data-part="canopy">
    <path class="s" d="M4 21 A20 17.4 0 0 1 44 21 C41 18.6 37 18.6 34 21 C31 18.6 27 18.6 24 21 C21 18.6 17 18.6 14 21 C11 18.6 7 18.6 4 21 Z"/>
    </g>
    <g data-part="lines">
    <path class="s ac" d="M4.8 22.05 A1.6 1.6 0 0 1 7.2 19.95 L21.2 35.95 A1.6 1.6 0 0 1 18.8 38.05 Z"/>
    <path class="s ac" d="M40.8 19.95 A1.6 1.6 0 0 1 43.2 22.05 L29.2 38.05 A1.6 1.6 0 0 1 26.8 35.95 Z"/>
    </g>
    <g data-part="load">
    <path class="s ac" d="M19 32 H29 A2.6 2.6 0 0 1 31.6 34.6 V41.8 A2.6 2.6 0 0 1 29 44.4 H19 A2.6 2.6 0 0 1 16.4 41.8 V34.6 A2.6 2.6 0 0 1 19 32 Z"/>
    </g>`,
  pen: { 0: [40.4, 7.1], 1: "M5.93 20.92 L20.07 37.08", 2: "M42.07 20.92 L27.93 37.08" },
  parts: { canopy: null, lines: null, load: null },
  motion: [
    { verb: "pop", part: "canopy", scale: 1.1, sfx: "rustle" },
    { verb: "ring", part: "load", pivot: [24, 8], amp: 7, cycles: 2, tone: "none", sfx: "none" },
  ],
};
