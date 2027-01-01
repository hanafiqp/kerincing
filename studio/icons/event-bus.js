// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "event-bus", label: "Event bus", group: "API & keys", story: "Everybody gets on here", color: "#4A90FF", accent: "#FF8A3D",
  body: "ui", size: 0.5,
  glass: { front: ["bus", "stops"], back: ["stems"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="stems">
    <path class="sh" d="M8 11 A2 2 0 0 1 12 11 L12 24 A2 2 0 0 1 8 24 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M8 11 A2 2 0 0 1 12 11 L12 24 A2 2 0 0 1 8 24 Z" fill="#7C8DB5"/>
    <path class="sh" d="M22 11 A2 2 0 0 1 26 11 L26 24 A2 2 0 0 1 22 24 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M22 11 A2 2 0 0 1 26 11 L26 24 A2 2 0 0 1 22 24 Z" fill="#7C8DB5"/>
    <path class="sh" d="M36 11 A2 2 0 0 1 40 11 L40 24 A2 2 0 0 1 36 24 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M36 11 A2 2 0 0 1 40 11 L40 24 A2 2 0 0 1 36 24 Z" fill="#7C8DB5"/>
    <path class="sh" d="M15 24 A2 2 0 0 1 19 24 L19 38 A2 2 0 0 1 15 38 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M15 24 A2 2 0 0 1 19 24 L19 38 A2 2 0 0 1 15 38 Z" fill="#7C8DB5"/>
    <path class="sh" d="M29 24 A2 2 0 0 1 33 24 L33 38 A2 2 0 0 1 29 38 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M29 24 A2 2 0 0 1 33 24 L33 38 A2 2 0 0 1 29 38 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="bus">
    <path class="sh" d="M4.6 27.7 A3.7 3.7 0 0 1 4.6 20.3 L43.4 20.3 A3.7 3.7 0 0 1 43.4 27.7 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M4.6 27.7 A3.7 3.7 0 0 1 4.6 20.3 L43.4 20.3 A3.7 3.7 0 0 1 43.4 27.7 Z" fill="#4A90FF"/>
    </g>
    <g data-part="stops">
    <path class="sh" d="M5 9 A5 5 0 1 0 15 9 A5 5 0 1 0 5 9 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M5 9 A5 5 0 1 0 15 9 A5 5 0 1 0 5 9 Z" fill="#FF8A3D"/>
    <path class="sh" d="M19 9 A5 5 0 1 0 29 9 A5 5 0 1 0 19 9 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M19 9 A5 5 0 1 0 29 9 A5 5 0 1 0 19 9 Z" fill="#FF8A3D"/>
    <path class="sh" d="M33 9 A5 5 0 1 0 43 9 A5 5 0 1 0 33 9 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M33 9 A5 5 0 1 0 43 9 A5 5 0 1 0 33 9 Z" fill="#FF8A3D"/>
    <path class="sh" d="M12 39 A5 5 0 1 0 22 39 A5 5 0 1 0 12 39 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M12 39 A5 5 0 1 0 22 39 A5 5 0 1 0 12 39 Z" fill="#FF8A3D"/>
    <path class="sh" d="M26 39 A5 5 0 1 0 36 39 A5 5 0 1 0 26 39 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M26 39 A5 5 0 1 0 36 39 A5 5 0 1 0 26 39 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="stems">
    <path class="gap" d="M8 11 A2 2 0 0 1 12 11 L12 24 A2 2 0 0 1 8 24 Z"/>
    <path d="M8 11 A2 2 0 0 1 12 11 L12 24 A2 2 0 0 1 8 24 Z"/>
    <path class="gap" d="M22 11 A2 2 0 0 1 26 11 L26 24 A2 2 0 0 1 22 24 Z"/>
    <path d="M22 11 A2 2 0 0 1 26 11 L26 24 A2 2 0 0 1 22 24 Z"/>
    <path class="gap" d="M36 11 A2 2 0 0 1 40 11 L40 24 A2 2 0 0 1 36 24 Z"/>
    <path d="M36 11 A2 2 0 0 1 40 11 L40 24 A2 2 0 0 1 36 24 Z"/>
    <path class="gap" d="M15 24 A2 2 0 0 1 19 24 L19 38 A2 2 0 0 1 15 38 Z"/>
    <path d="M15 24 A2 2 0 0 1 19 24 L19 38 A2 2 0 0 1 15 38 Z"/>
    <path class="gap" d="M29 24 A2 2 0 0 1 33 24 L33 38 A2 2 0 0 1 29 38 Z"/>
    <path d="M29 24 A2 2 0 0 1 33 24 L33 38 A2 2 0 0 1 29 38 Z"/>
    </g>
    <g data-part="bus">
    <path class="gap" d="M4.6 27.7 A3.7 3.7 0 0 1 4.6 20.3 L43.4 20.3 A3.7 3.7 0 0 1 43.4 27.7 Z"/>
    <path d="M4.6 27.7 A3.7 3.7 0 0 1 4.6 20.3 L43.4 20.3 A3.7 3.7 0 0 1 43.4 27.7 Z"/>
    </g>
    <g data-part="stops">
    <path class="gap" d="M5 9 A5 5 0 1 0 15 9 A5 5 0 1 0 5 9 Z"/>
    <path d="M5 9 A5 5 0 1 0 15 9 A5 5 0 1 0 5 9 Z"/>
    <path class="gap" d="M19 9 A5 5 0 1 0 29 9 A5 5 0 1 0 19 9 Z"/>
    <path d="M19 9 A5 5 0 1 0 29 9 A5 5 0 1 0 19 9 Z"/>
    <path class="gap" d="M33 9 A5 5 0 1 0 43 9 A5 5 0 1 0 33 9 Z"/>
    <path d="M33 9 A5 5 0 1 0 43 9 A5 5 0 1 0 33 9 Z"/>
    <path class="gap" d="M12 39 A5 5 0 1 0 22 39 A5 5 0 1 0 12 39 Z"/>
    <path d="M12 39 A5 5 0 1 0 22 39 A5 5 0 1 0 12 39 Z"/>
    <path class="gap" d="M26 39 A5 5 0 1 0 36 39 A5 5 0 1 0 26 39 Z"/>
    <path d="M26 39 A5 5 0 1 0 36 39 A5 5 0 1 0 26 39 Z"/>
    </g>`,
  line: `
    <g data-part="stems">
    <path class="s ac" d="M8 11 A2 2 0 0 1 12 11 L12 24 A2 2 0 0 1 8 24 Z"/>
    <path class="s ac" d="M22 11 A2 2 0 0 1 26 11 L26 24 A2 2 0 0 1 22 24 Z"/>
    <path class="s ac" d="M36 11 A2 2 0 0 1 40 11 L40 24 A2 2 0 0 1 36 24 Z"/>
    <path class="s ac" d="M15 24 A2 2 0 0 1 19 24 L19 38 A2 2 0 0 1 15 38 Z"/>
    <path class="s ac" d="M29 24 A2 2 0 0 1 33 24 L33 38 A2 2 0 0 1 29 38 Z"/>
    </g>
    <g data-part="bus">
    <path class="s" d="M4.6 27.7 A3.7 3.7 0 0 1 4.6 20.3 L43.4 20.3 A3.7 3.7 0 0 1 43.4 27.7 Z"/>
    </g>
    <g data-part="stops">
    <path class="s ac" d="M5 9 A5 5 0 1 0 15 9 A5 5 0 1 0 5 9 Z"/>
    <path class="s ac" d="M19 9 A5 5 0 1 0 29 9 A5 5 0 1 0 19 9 Z"/>
    <path class="s ac" d="M33 9 A5 5 0 1 0 43 9 A5 5 0 1 0 33 9 Z"/>
    <path class="s ac" d="M12 39 A5 5 0 1 0 22 39 A5 5 0 1 0 12 39 Z"/>
    <path class="s ac" d="M26 39 A5 5 0 1 0 36 39 A5 5 0 1 0 26 39 Z"/>
    </g>`,
  pen: { 0: "M10 10.5 L10 24.5", 1: "M24 10.5 L24 24.5", 2: "M38 10.5 L38 24.5", 3: "M17 23.5 L17 38.5", 4: "M31 23.5 L31 38.5", 5: "M2.4 24 L45.6 24" },
  parts: { stems: null, bus: null, stops: null },
  motion: [
    { verb: "press", part: "bus", depth: 1.6, sfx: "dots" },
    { verb: "pop", part: "stops", scale: 1.14, sfx: "none", delay: 110 },
  ],
};
