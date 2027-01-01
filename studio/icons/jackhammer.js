// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "jackhammer", label: "Jackhammer", group: "Outdoors & workshop", story: "Good morning, neighbours", color: "#FFBE2E", accent: "#26315C",
  body: "metal", size: 2,
  glass: { front: ["body"], back: ["handle", "bit", "chips"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="handle">
    <path class="sh" d="M11 9.7 A2.7 2.7 0 0 1 11 4.3 L37 4.3 A2.7 2.7 0 0 1 37 9.7 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M11 9.7 A2.7 2.7 0 0 1 11 4.3 L37 4.3 A2.7 2.7 0 0 1 37 9.7 Z" fill="#26315C"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M17 10 H31 V27 L28 32 H20 L17 27 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M17 10 H31 V27 L28 32 H20 L17 27 Z" fill="#FFBE2E"/>
    <path d="M24 15 L24 22" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="bit">
    <path class="sh" d="M21 32 H27 V38 L24 45 L21 38 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M21 32 H27 V38 L24 45 L21 38 Z" fill="#A3B1CC"/>
    </g>
    <g data-part="chips">
    <path class="sh" d="M14.44 38.92 A1.8 1.8 0 0 1 11.56 41.08 L8.56 37.08 A1.8 1.8 0 0 1 11.44 34.92 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M14.44 38.92 A1.8 1.8 0 0 1 11.56 41.08 L8.56 37.08 A1.8 1.8 0 0 1 11.44 34.92 Z" fill="#7C8DB5"/>
    <path class="sh" d="M36.44 41.08 A1.8 1.8 0 0 1 33.56 38.92 L36.56 34.92 A1.8 1.8 0 0 1 39.44 37.08 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M36.44 41.08 A1.8 1.8 0 0 1 33.56 38.92 L36.56 34.92 A1.8 1.8 0 0 1 39.44 37.08 Z" fill="#7C8DB5"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="handle">
    <path class="gap" d="M11 9.7 A2.7 2.7 0 0 1 11 4.3 L37 4.3 A2.7 2.7 0 0 1 37 9.7 Z"/>
    <path d="M11 9.7 A2.7 2.7 0 0 1 11 4.3 L37 4.3 A2.7 2.7 0 0 1 37 9.7 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M17 10 H31 V27 L28 32 H20 L17 27 Z"/>
    <path d="M17 10 H31 V27 L28 32 H20 L17 27 Z"/>
    <path class="ko" d="M23.87 15 Q22.27 15 22.27 16.6 L22.27 20.4 Q22.27 22 23.87 22 L24.13 22 Q25.73 22 25.73 20.4 L25.73 16.6 Q25.73 15 24.13 15 Z"/>
    </g>
    <g data-part="bit">
    <path class="gap" d="M21 32 H27 V38 L24 45 L21 38 Z"/>
    <path d="M21 32 H27 V38 L24 45 L21 38 Z"/>
    </g>
    <g data-part="chips">
    <path class="gap" d="M14.44 38.92 A1.8 1.8 0 0 1 11.56 41.08 L8.56 37.08 A1.8 1.8 0 0 1 11.44 34.92 Z"/>
    <path d="M14.44 38.92 A1.8 1.8 0 0 1 11.56 41.08 L8.56 37.08 A1.8 1.8 0 0 1 11.44 34.92 Z"/>
    <path class="gap" d="M36.44 41.08 A1.8 1.8 0 0 1 33.56 38.92 L36.56 34.92 A1.8 1.8 0 0 1 39.44 37.08 Z"/>
    <path d="M36.44 41.08 A1.8 1.8 0 0 1 33.56 38.92 L36.56 34.92 A1.8 1.8 0 0 1 39.44 37.08 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="handle">
    <path class="s ac" d="M11 9.7 A2.7 2.7 0 0 1 11 4.3 L37 4.3 A2.7 2.7 0 0 1 37 9.7 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M17 10 H31 V27 L28 32 H20 L17 27 Z"/>
    <path d="M24 15 L24 22"/>
    </g>
    <g data-part="bit">
    <path class="s ac" d="M21 32 H27 V38 L24 45 L21 38 Z"/>
    </g>
    <g data-part="chips">
    <path class="s ac" d="M14.44 38.92 A1.8 1.8 0 0 1 11.56 41.08 L8.56 37.08 A1.8 1.8 0 0 1 11.44 34.92 Z"/>
    <path class="s ac" d="M36.44 41.08 A1.8 1.8 0 0 1 33.56 38.92 L36.56 34.92 A1.8 1.8 0 0 1 39.44 37.08 Z"/>
    </g>
    </g>`,
  pen: { 0: "M9.8 7 L38.2 7", 1: [18.8, 6.2], 3: "M24 33.3 L24 43.7", 4: "M13.18 40.24 L9.82 35.76", 5: "M34.82 40.24 L38.18 35.76" },
  parts: { all: null, handle: "all", body: "all", bit: "all", chips: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 45], style: "rattle", amp: 4, cycles: 5, tone: "none", sfx: "engine" },
  ],
};
