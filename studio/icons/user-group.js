// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "user-group", label: "User group", group: "Users", story: "Three people nod in turn", color: "#12B5CB", accent: "#FFB431",
  body: "creature", size: 1.2,
  glass: { front: ["front", "face1"], back: ["left", "right", "face2", "face3"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="left">
    <path class="sh" d="M3.56 37.6 A1.4 1.4 0 0 1 2.16 36.2 V35.02 A6.5 6.5 0 0 1 8.66 28.53 H14.14 A6.5 6.5 0 0 1 20.64 35.02 V36.2 A1.4 1.4 0 0 1 19.24 37.6 Z" fill="#c18a31" transform="translate(0 1.6)"/>
    <path d="M3.56 37.6 A1.4 1.4 0 0 1 2.16 36.2 V35.02 A6.5 6.5 0 0 1 8.66 28.53 H14.14 A6.5 6.5 0 0 1 20.64 35.02 V36.2 A1.4 1.4 0 0 1 19.24 37.6 Z" fill="#FFB431"/>
    </g>
    <g data-part="face2">
    <path class="sh" d="M6.58 21.36 A4.82 4.82 0 1 0 16.22 21.36 A4.82 4.82 0 1 0 6.58 21.36 Z" fill="#c18a31" transform="translate(0 1.6)"/>
    <path d="M6.58 21.36 A4.82 4.82 0 1 0 16.22 21.36 A4.82 4.82 0 1 0 6.58 21.36 Z" fill="#FFB431"/>
    </g>
    <g data-part="right">
    <path class="sh" d="M28.76 37.6 A1.4 1.4 0 0 1 27.36 36.2 V35.02 A6.5 6.5 0 0 1 33.86 28.53 H39.34 A6.5 6.5 0 0 1 45.84 35.02 V36.2 A1.4 1.4 0 0 1 44.44 37.6 Z" fill="#c18a31" transform="translate(0 1.6)"/>
    <path d="M28.76 37.6 A1.4 1.4 0 0 1 27.36 36.2 V35.02 A6.5 6.5 0 0 1 33.86 28.53 H39.34 A6.5 6.5 0 0 1 45.84 35.02 V36.2 A1.4 1.4 0 0 1 44.44 37.6 Z" fill="#FFB431"/>
    </g>
    <g data-part="face3">
    <path class="sh" d="M31.78 21.36 A4.82 4.82 0 1 0 41.42 21.36 A4.82 4.82 0 1 0 31.78 21.36 Z" fill="#c18a31" transform="translate(0 1.6)"/>
    <path d="M31.78 21.36 A4.82 4.82 0 1 0 41.42 21.36 A4.82 4.82 0 1 0 31.78 21.36 Z" fill="#FFB431"/>
    </g>
    <g data-part="front">
    <path class="sh" d="M12.52 43.6 A2.05 2.05 0 0 1 10.47 41.55 V39.83 A9.51 9.51 0 0 1 19.98 30.32 H28.02 A9.51 9.51 0 0 1 37.53 39.83 V41.55 A2.05 2.05 0 0 1 35.48 43.6 Z" fill="#118ba3" transform="translate(0 1.6)"/>
    <path d="M12.52 43.6 A2.05 2.05 0 0 1 10.47 41.55 V39.83 A9.51 9.51 0 0 1 19.98 30.32 H28.02 A9.51 9.51 0 0 1 37.53 39.83 V41.55 A2.05 2.05 0 0 1 35.48 43.6 Z" fill="#12B5CB"/>
    </g>
    <g data-part="face1">
    <path class="sh" d="M16.95 19.82 A7.05 7.05 0 1 0 31.05 19.82 A7.05 7.05 0 1 0 16.95 19.82 Z" fill="#118ba3" transform="translate(0 1.6)"/>
    <path d="M16.95 19.82 A7.05 7.05 0 1 0 31.05 19.82 A7.05 7.05 0 1 0 16.95 19.82 Z" fill="#12B5CB"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="left">
    <path class="gap" d="M3.56 37.6 A1.4 1.4 0 0 1 2.16 36.2 V35.02 A6.5 6.5 0 0 1 8.66 28.53 H14.14 A6.5 6.5 0 0 1 20.64 35.02 V36.2 A1.4 1.4 0 0 1 19.24 37.6 Z"/>
    <path d="M3.56 37.6 A1.4 1.4 0 0 1 2.16 36.2 V35.02 A6.5 6.5 0 0 1 8.66 28.53 H14.14 A6.5 6.5 0 0 1 20.64 35.02 V36.2 A1.4 1.4 0 0 1 19.24 37.6 Z"/>
    </g>
    <g data-part="face2">
    <path class="gap" d="M6.58 21.36 A4.82 4.82 0 1 0 16.22 21.36 A4.82 4.82 0 1 0 6.58 21.36 Z"/>
    <path d="M6.58 21.36 A4.82 4.82 0 1 0 16.22 21.36 A4.82 4.82 0 1 0 6.58 21.36 Z"/>
    </g>
    <g data-part="right">
    <path class="gap" d="M28.76 37.6 A1.4 1.4 0 0 1 27.36 36.2 V35.02 A6.5 6.5 0 0 1 33.86 28.53 H39.34 A6.5 6.5 0 0 1 45.84 35.02 V36.2 A1.4 1.4 0 0 1 44.44 37.6 Z"/>
    <path d="M28.76 37.6 A1.4 1.4 0 0 1 27.36 36.2 V35.02 A6.5 6.5 0 0 1 33.86 28.53 H39.34 A6.5 6.5 0 0 1 45.84 35.02 V36.2 A1.4 1.4 0 0 1 44.44 37.6 Z"/>
    </g>
    <g data-part="face3">
    <path class="gap" d="M31.78 21.36 A4.82 4.82 0 1 0 41.42 21.36 A4.82 4.82 0 1 0 31.78 21.36 Z"/>
    <path d="M31.78 21.36 A4.82 4.82 0 1 0 41.42 21.36 A4.82 4.82 0 1 0 31.78 21.36 Z"/>
    </g>
    <g data-part="front">
    <path class="gap" d="M12.52 43.6 A2.05 2.05 0 0 1 10.47 41.55 V39.83 A9.51 9.51 0 0 1 19.98 30.32 H28.02 A9.51 9.51 0 0 1 37.53 39.83 V41.55 A2.05 2.05 0 0 1 35.48 43.6 Z"/>
    <path d="M12.52 43.6 A2.05 2.05 0 0 1 10.47 41.55 V39.83 A9.51 9.51 0 0 1 19.98 30.32 H28.02 A9.51 9.51 0 0 1 37.53 39.83 V41.55 A2.05 2.05 0 0 1 35.48 43.6 Z"/>
    </g>
    <g data-part="face1">
    <path class="gap" d="M16.95 19.82 A7.05 7.05 0 1 0 31.05 19.82 A7.05 7.05 0 1 0 16.95 19.82 Z"/>
    <path d="M16.95 19.82 A7.05 7.05 0 1 0 31.05 19.82 A7.05 7.05 0 1 0 16.95 19.82 Z"/>
    </g>`,
  line: `
    <g data-part="left">
    <path class="s ac" d="M3.56 37.6 A1.4 1.4 0 0 1 2.16 36.2 V35.02 A6.5 6.5 0 0 1 8.66 28.53 H14.14 A6.5 6.5 0 0 1 20.64 35.02 V36.2 A1.4 1.4 0 0 1 19.24 37.6 Z"/>
    </g>
    <g data-part="face2">
    <path class="s ac" d="M6.58 21.36 A4.82 4.82 0 1 0 16.22 21.36 A4.82 4.82 0 1 0 6.58 21.36 Z"/>
    </g>
    <g data-part="right">
    <path class="s ac" d="M28.76 37.6 A1.4 1.4 0 0 1 27.36 36.2 V35.02 A6.5 6.5 0 0 1 33.86 28.53 H39.34 A6.5 6.5 0 0 1 45.84 35.02 V36.2 A1.4 1.4 0 0 1 44.44 37.6 Z"/>
    </g>
    <g data-part="face3">
    <path class="s ac" d="M31.78 21.36 A4.82 4.82 0 1 0 41.42 21.36 A4.82 4.82 0 1 0 31.78 21.36 Z"/>
    </g>
    <g data-part="front">
    <path class="s" d="M12.52 43.6 A2.05 2.05 0 0 1 10.47 41.55 V39.83 A9.51 9.51 0 0 1 19.98 30.32 H28.02 A9.51 9.51 0 0 1 37.53 39.83 V41.55 A2.05 2.05 0 0 1 35.48 43.6 Z"/>
    </g>
    <g data-part="face1">
    <path class="s" d="M16.95 19.82 A7.05 7.05 0 1 0 31.05 19.82 A7.05 7.05 0 1 0 16.95 19.82 Z"/>
    </g>`,
  pen: { 4: [49.4, 6.2], 5: [29.6, 6.2] },
  parts: { left: null, face2: null, right: null, face3: null, front: null, face1: null },
  motion: [
    { verb: "ring", part: "face2", pivot: [11.4, 28], amp: 10, cycles: 1, tone: "none", sfx: "beep" },
    { verb: "ring", part: "face1", pivot: [24, 29], amp: 10, cycles: 1, tone: "none", delay: 130, sfx: "beep" },
    { verb: "ring", part: "face3", pivot: [36.6, 28], amp: 10, cycles: 1, tone: "none", delay: 260, sfx: "beep" },
  ],
};
