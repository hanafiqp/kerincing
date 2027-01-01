// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "latency", label: "Latency", group: "Running & uptime", story: "There and back again", color: "#FF8A3D", accent: "#4A90FF",
  body: "ui", size: 0.5,
  glass: { front: ["dial"], back: ["ends", "way"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="dial">
    <path class="sh" d="M11 17 A13 13 0 1 0 37 17 A13 13 0 1 0 11 17 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M11 17 A13 13 0 1 0 37 17 A13 13 0 1 0 11 17 Z" fill="#FF8A3D"/>
    <path class="sh" d="M22.4 .9 H25.6 A1.4 1.4 0 0 1 27 2.3 V4.5 A1.4 1.4 0 0 1 25.6 5.9 H22.4 A1.4 1.4 0 0 1 21 4.5 V2.3 A1.4 1.4 0 0 1 22.4 .9 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M22.4 .9 H25.6 A1.4 1.4 0 0 1 27 2.3 V4.5 A1.4 1.4 0 0 1 25.6 5.9 H22.4 A1.4 1.4 0 0 1 21 4.5 V2.3 A1.4 1.4 0 0 1 22.4 .9 Z" fill="#FF8A3D"/>
    <path d="M24 17 L24 10.4 M24 17 L28.6 19.6" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="ends">
    <path class="sh" d="M2 39 A4.6 4.6 0 1 0 11.2 39 A4.6 4.6 0 1 0 2 39 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M2 39 A4.6 4.6 0 1 0 11.2 39 A4.6 4.6 0 1 0 2 39 Z" fill="#4A90FF"/>
    <path class="sh" d="M36.8 39 A4.6 4.6 0 1 0 46 39 A4.6 4.6 0 1 0 36.8 39 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M36.8 39 A4.6 4.6 0 1 0 46 39 A4.6 4.6 0 1 0 36.8 39 Z" fill="#4A90FF"/>
    </g>
    <g data-part="way">
    <path class="sh" d="M15 40.9 A1.9 1.9 0 0 1 15 37.1 L18 37.1 A1.9 1.9 0 0 1 18 40.9 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M15 40.9 A1.9 1.9 0 0 1 15 37.1 L18 37.1 A1.9 1.9 0 0 1 18 40.9 Z" fill="#7C8DB5"/>
    <path class="sh" d="M22.6 40.9 A1.9 1.9 0 0 1 22.6 37.1 L25.4 37.1 A1.9 1.9 0 0 1 25.4 40.9 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M22.6 40.9 A1.9 1.9 0 0 1 22.6 37.1 L25.4 37.1 A1.9 1.9 0 0 1 25.4 40.9 Z" fill="#7C8DB5"/>
    <path class="sh" d="M30 40.9 A1.9 1.9 0 0 1 30 37.1 L33 37.1 A1.9 1.9 0 0 1 33 40.9 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M30 40.9 A1.9 1.9 0 0 1 30 37.1 L33 37.1 A1.9 1.9 0 0 1 33 40.9 Z" fill="#7C8DB5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="dial">
    <path class="gap" d="M11 17 A13 13 0 1 0 37 17 A13 13 0 1 0 11 17 Z"/>
    <path d="M11 17 A13 13 0 1 0 37 17 A13 13 0 1 0 11 17 Z"/>
    <path class="gap" d="M22.4 .9 H25.6 A1.4 1.4 0 0 1 27 2.3 V4.5 A1.4 1.4 0 0 1 25.6 5.9 H22.4 A1.4 1.4 0 0 1 21 4.5 V2.3 A1.4 1.4 0 0 1 22.4 .9 Z"/>
    <path d="M22.4 .9 H25.6 A1.4 1.4 0 0 1 27 2.3 V4.5 A1.4 1.4 0 0 1 25.6 5.9 H22.4 A1.4 1.4 0 0 1 21 4.5 V2.3 A1.4 1.4 0 0 1 22.4 .9 Z"/>
    <path class="ko" d="M24.14 17 Q25.84 17 25.84 15.3 L25.84 12.1 Q25.84 10.4 24.14 10.4 L23.86 10.4 Q22.16 10.4 22.16 12.1 L22.16 15.3 Q22.16 17 23.86 17 Z"/>
    <path class="ko" d="M23.93 17.12 Q23.1 18.6 24.58 19.43 L26.22 20.36 Q27.7 21.2 28.53 19.72 L28.67 19.48 Q29.5 18 28.02 17.17 L26.38 16.24 Q24.9 15.4 24.07 16.88 Z"/>
    </g>
    <g data-part="ends">
    <path class="gap" d="M2 39 A4.6 4.6 0 1 0 11.2 39 A4.6 4.6 0 1 0 2 39 Z"/>
    <path d="M2 39 A4.6 4.6 0 1 0 11.2 39 A4.6 4.6 0 1 0 2 39 Z"/>
    <path class="gap" d="M36.8 39 A4.6 4.6 0 1 0 46 39 A4.6 4.6 0 1 0 36.8 39 Z"/>
    <path d="M36.8 39 A4.6 4.6 0 1 0 46 39 A4.6 4.6 0 1 0 36.8 39 Z"/>
    </g>
    <g data-part="way">
    <path class="gap" d="M15 40.9 A1.9 1.9 0 0 1 15 37.1 L18 37.1 A1.9 1.9 0 0 1 18 40.9 Z"/>
    <path d="M15 40.9 A1.9 1.9 0 0 1 15 37.1 L18 37.1 A1.9 1.9 0 0 1 18 40.9 Z"/>
    <path class="gap" d="M22.6 40.9 A1.9 1.9 0 0 1 22.6 37.1 L25.4 37.1 A1.9 1.9 0 0 1 25.4 40.9 Z"/>
    <path d="M22.6 40.9 A1.9 1.9 0 0 1 22.6 37.1 L25.4 37.1 A1.9 1.9 0 0 1 25.4 40.9 Z"/>
    <path class="gap" d="M30 40.9 A1.9 1.9 0 0 1 30 37.1 L33 37.1 A1.9 1.9 0 0 1 33 40.9 Z"/>
    <path d="M30 40.9 A1.9 1.9 0 0 1 30 37.1 L33 37.1 A1.9 1.9 0 0 1 33 40.9 Z"/>
    </g>`,
  line: `
    <g data-part="dial">
    <path class="s" d="M11 17 A13 13 0 1 0 37 17 A13 13 0 1 0 11 17 Z"/>
    <path class="s" d="M22.4 .9 H25.6 A1.4 1.4 0 0 1 27 2.3 V4.5 A1.4 1.4 0 0 1 25.6 5.9 H22.4 A1.4 1.4 0 0 1 21 4.5 V2.3 A1.4 1.4 0 0 1 22.4 .9 Z"/>
    <path d="M24 17 L24 10.4 M24 17 L28.6 19.6"/>
    </g>
    <g data-part="ends">
    <path class="s ac" d="M2 39 A4.6 4.6 0 1 0 11.2 39 A4.6 4.6 0 1 0 2 39 Z"/>
    <path class="s ac" d="M36.8 39 A4.6 4.6 0 1 0 46 39 A4.6 4.6 0 1 0 36.8 39 Z"/>
    </g>
    <g data-part="way">
    <path class="s ac" d="M15 40.9 A1.9 1.9 0 0 1 15 37.1 L18 37.1 A1.9 1.9 0 0 1 18 40.9 Z"/>
    <path class="s ac" d="M22.6 40.9 A1.9 1.9 0 0 1 22.6 37.1 L25.4 37.1 A1.9 1.9 0 0 1 25.4 40.9 Z"/>
    <path class="s ac" d="M30 40.9 A1.9 1.9 0 0 1 30 37.1 L33 37.1 A1.9 1.9 0 0 1 33 40.9 Z"/>
    </g>`,
  pen: { 0: [44.6, 6.2], 5: "M14.6 39 L18.4 39", 6: "M22.2 39 L25.8 39", 7: "M29.6 39 L33.4 39" },
  parts: { dial: null, ends: null, way: null },
  motion: [
    { verb: "pop", part: "way", scale: 1.14, sfx: "dots" },
    { verb: "press", part: "dial", depth: 1.4, sfx: "none" },
  ],
};
