// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "water-well", label: "Water well", group: "Buildings", story: "The bucket comes up", color: "#A9B6CE", accent: "#FF8A3D",
  body: "stone", size: 4,
  glass: { front: ["body", "bucket"], back: ["top"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bucket">
    <path class="sh" d="M21.4 18 H26.6 A1.8 1.8 0 0 1 28.4 19.8 V25.2 A1.8 1.8 0 0 1 26.6 27 H21.4 A1.8 1.8 0 0 1 19.6 25.2 V19.8 A1.8 1.8 0 0 1 21.4 18 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M21.4 18 H26.6 A1.8 1.8 0 0 1 28.4 19.8 V25.2 A1.8 1.8 0 0 1 26.6 27 H21.4 A1.8 1.8 0 0 1 19.6 25.2 V19.8 A1.8 1.8 0 0 1 21.4 18 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M10.6 30 H37.4 A2.6 2.6 0 0 1 40 32.6 V41.8 A2.6 2.6 0 0 1 37.4 44.4 H10.6 A2.6 2.6 0 0 1 8 41.8 V32.6 A2.6 2.6 0 0 1 10.6 30 Z" fill="#818ca5" transform="translate(0 1.6)"/>
    <path d="M10.6 30 H37.4 A2.6 2.6 0 0 1 40 32.6 V41.8 A2.6 2.6 0 0 1 37.4 44.4 H10.6 A2.6 2.6 0 0 1 8 41.8 V32.6 A2.6 2.6 0 0 1 10.6 30 Z" fill="#A9B6CE"/>
    <path d="M9 37 L39 37 M18 31 L18 36 M30 31 L30 36 M24 38 L24 43" fill="none" stroke="#26315C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M21.77 4.34 Q24 3 26.23 4.34 L42.46 14.07 Q44 15 42.2 15 L5.8 15 Q4 15 5.54 14.07 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M21.77 4.34 Q24 3 26.23 4.34 L42.46 14.07 Q44 15 42.2 15 L5.8 15 Q4 15 5.54 14.07 Z" fill="#C98A3A"/>
    <path class="sh" d="M10 14 A2 2 0 0 1 14 14 L14 30 A2 2 0 0 1 10 30 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M10 14 A2 2 0 0 1 14 14 L14 30 A2 2 0 0 1 10 30 Z" fill="#C98A3A"/>
    <path class="sh" d="M34 14 A2 2 0 0 1 38 14 L38 30 A2 2 0 0 1 34 30 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M34 14 A2 2 0 0 1 38 14 L38 30 A2 2 0 0 1 34 30 Z" fill="#C98A3A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bucket">
    <path class="gap" d="M21.4 18 H26.6 A1.8 1.8 0 0 1 28.4 19.8 V25.2 A1.8 1.8 0 0 1 26.6 27 H21.4 A1.8 1.8 0 0 1 19.6 25.2 V19.8 A1.8 1.8 0 0 1 21.4 18 Z"/>
    <path d="M21.4 18 H26.6 A1.8 1.8 0 0 1 28.4 19.8 V25.2 A1.8 1.8 0 0 1 26.6 27 H21.4 A1.8 1.8 0 0 1 19.6 25.2 V19.8 A1.8 1.8 0 0 1 21.4 18 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M10.6 30 H37.4 A2.6 2.6 0 0 1 40 32.6 V41.8 A2.6 2.6 0 0 1 37.4 44.4 H10.6 A2.6 2.6 0 0 1 8 41.8 V32.6 A2.6 2.6 0 0 1 10.6 30 Z"/>
    <path d="M10.6 30 H37.4 A2.6 2.6 0 0 1 40 32.6 V41.8 A2.6 2.6 0 0 1 37.4 44.4 H10.6 A2.6 2.6 0 0 1 8 41.8 V32.6 A2.6 2.6 0 0 1 10.6 30 Z"/>
    <path class="ko" d="M9 37.1 Q9 38.4 10.3 38.4 L37.7 38.4 Q39 38.4 39 37.1 L39 36.9 Q39 35.6 37.7 35.6 L10.3 35.6 Q9 35.6 9 36.9 Z"/>
    <path class="ko" d="M17.9 31 Q16.6 31 16.6 32.3 L16.6 34.7 Q16.6 36 17.9 36 L18.1 36 Q19.4 36 19.4 34.7 L19.4 32.3 Q19.4 31 18.1 31 Z"/>
    <path class="ko" d="M29.9 31 Q28.6 31 28.6 32.3 L28.6 34.7 Q28.6 36 29.9 36 L30.1 36 Q31.4 36 31.4 34.7 L31.4 32.3 Q31.4 31 30.1 31 Z"/>
    <path class="ko" d="M23.9 38 Q22.6 38 22.6 39.3 L22.6 41.7 Q22.6 43 23.9 43 L24.1 43 Q25.4 43 25.4 41.7 L25.4 39.3 Q25.4 38 24.1 38 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M21.77 4.34 Q24 3 26.23 4.34 L42.46 14.07 Q44 15 42.2 15 L5.8 15 Q4 15 5.54 14.07 Z"/>
    <path d="M21.77 4.34 Q24 3 26.23 4.34 L42.46 14.07 Q44 15 42.2 15 L5.8 15 Q4 15 5.54 14.07 Z"/>
    <path class="gap" d="M10 14 A2 2 0 0 1 14 14 L14 30 A2 2 0 0 1 10 30 Z"/>
    <path d="M10 14 A2 2 0 0 1 14 14 L14 30 A2 2 0 0 1 10 30 Z"/>
    <path class="gap" d="M34 14 A2 2 0 0 1 38 14 L38 30 A2 2 0 0 1 34 30 Z"/>
    <path d="M34 14 A2 2 0 0 1 38 14 L38 30 A2 2 0 0 1 34 30 Z"/>
    </g>`,
  line: `
    <g data-part="bucket">
    <path class="s ac" d="M21.4 18 H26.6 A1.8 1.8 0 0 1 28.4 19.8 V25.2 A1.8 1.8 0 0 1 26.6 27 H21.4 A1.8 1.8 0 0 1 19.6 25.2 V19.8 A1.8 1.8 0 0 1 21.4 18 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M10.6 30 H37.4 A2.6 2.6 0 0 1 40 32.6 V41.8 A2.6 2.6 0 0 1 37.4 44.4 H10.6 A2.6 2.6 0 0 1 8 41.8 V32.6 A2.6 2.6 0 0 1 10.6 30 Z"/>
    <path d="M9 37 L39 37 M18 31 L18 36 M30 31 L30 36 M24 38 L24 43"/>
    </g>
    <g data-part="top">
    <path class="s ac" d="M21.77 4.34 Q24 3 26.23 4.34 L42.46 14.07 Q44 15 42.2 15 L5.8 15 Q4 15 5.54 14.07 Z"/>
    <path class="s ac" d="M10 14 A2 2 0 0 1 14 14 L14 30 A2 2 0 0 1 10 30 Z"/>
    <path class="s ac" d="M34 14 A2 2 0 0 1 38 14 L38 30 A2 2 0 0 1 34 30 Z"/>
    </g>`,
  pen: { 1: [44.6, 6.4], 3: [8, 6.2], 4: "M12 13.5 L12 30.5", 5: "M36 13.5 L36 30.5" },
  parts: { bucket: null, body: null, top: null },
  motion: [
    { verb: "slide", part: "bucket", by: [0, -4], hold: 160, sfx: "water" },
  ],
};
