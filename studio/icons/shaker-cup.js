// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "shaker-cup", label: "Shaker cup", group: "Drinks", story: "Shakes the protein", color: "#8B5CF6", accent: "#26315C",
  body: "plastic", size: 0.5,
  glass: { front: ["cup"], back: ["lid"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="lid">
    <path class="sh" d="M9 14 L12 8 H36 L39 14 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M9 14 L12 8 H36 L39 14 Z" fill="#26315C"/>
    <path class="sh" d="M28 2.6 H32 A2 2 0 0 1 34 4.6 V6.6 A2 2 0 0 1 32 8.6 H28 A2 2 0 0 1 26 6.6 V4.6 A2 2 0 0 1 28 2.6 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M28 2.6 H32 A2 2 0 0 1 34 4.6 V6.6 A2 2 0 0 1 32 8.6 H28 A2 2 0 0 1 26 6.6 V4.6 A2 2 0 0 1 28 2.6 Z" fill="#26315C"/>
    </g>
    <g data-part="cup">
    <path class="sh" d="M10 16 H38 L35 41 A3.6 3.6 0 0 1 31.4 44.4 H16.6 A3.6 3.6 0 0 1 13 41 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M10 16 H38 L35 41 A3.6 3.6 0 0 1 31.4 44.4 H16.6 A3.6 3.6 0 0 1 13 41 Z" fill="#8B5CF6"/>
    <path d="M27 24.4 L33.4 24.4 M27 31 L32.6 31 M27 37.6 L31.8 37.6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="lid">
    <path class="gap" d="M9 14 L12 8 H36 L39 14 Z"/>
    <path d="M9 14 L12 8 H36 L39 14 Z"/>
    <path class="gap" d="M28 2.6 H32 A2 2 0 0 1 34 4.6 V6.6 A2 2 0 0 1 32 8.6 H28 A2 2 0 0 1 26 6.6 V4.6 A2 2 0 0 1 28 2.6 Z"/>
    <path d="M28 2.6 H32 A2 2 0 0 1 34 4.6 V6.6 A2 2 0 0 1 32 8.6 H28 A2 2 0 0 1 26 6.6 V4.6 A2 2 0 0 1 28 2.6 Z"/>
    </g>
    <g data-part="cup">
    <path class="gap" d="M10 16 H38 L35 41 A3.6 3.6 0 0 1 31.4 44.4 H16.6 A3.6 3.6 0 0 1 13 41 Z"/>
    <path d="M10 16 H38 L35 41 A3.6 3.6 0 0 1 31.4 44.4 H16.6 A3.6 3.6 0 0 1 13 41 Z"/>
    <path class="ko" d="M27 24.52 Q27 26.02 28.5 26.02 L31.9 26.02 Q33.4 26.02 33.4 24.52 L33.4 24.28 Q33.4 22.78 31.9 22.78 L28.5 22.78 Q27 22.78 27 24.28 Z"/>
    <path class="ko" d="M27 31.12 Q27 32.62 28.5 32.62 L31.1 32.62 Q32.6 32.62 32.6 31.12 L32.6 30.88 Q32.6 29.38 31.1 29.38 L28.5 29.38 Q27 29.38 27 30.88 Z"/>
    <path class="ko" d="M27 37.72 Q27 39.22 28.5 39.22 L30.3 39.22 Q31.8 39.22 31.8 37.72 L31.8 37.48 Q31.8 35.98 30.3 35.98 L28.5 35.98 Q27 35.98 27 37.48 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="lid">
    <path class="s ac" d="M9 14 L12 8 H36 L39 14 Z"/>
    <path class="s ac" d="M28 2.6 H32 A2 2 0 0 1 34 4.6 V6.6 A2 2 0 0 1 32 8.6 H28 A2 2 0 0 1 26 6.6 V4.6 A2 2 0 0 1 28 2.6 Z"/>
    </g>
    <g data-part="cup">
    <path class="s" d="M10 16 H38 L35 41 A3.6 3.6 0 0 1 31.4 44.4 H16.6 A3.6 3.6 0 0 1 13 41 Z"/>
    <path d="M27 24.4 L33.4 24.4 M27 31 L32.6 31 M27 37.6 L31.8 37.6"/>
    </g>
    </g>`,
  pen: { 0: "M37.7 11 L10.3 11", 1: "M27.3 5.6 L32.7 5.6", 2: [29.6, 7.2] },
  parts: { all: null, lid: "all", cup: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], style: "rattle", amp: 10, cycles: 5, tone: "none", sfx: "shaker" },
  ],
};
