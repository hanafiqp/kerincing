// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bathroom-sign", label: "Bathroom sign", group: "Beds & views", story: "Second door on the left", color: "#16B8C4", accent: "#FF8A3D",
  body: "ui", size: 2,
  glass: { front: ["plate"], back: [], top: ["pair", "wall"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="plate">
    <path class="sh" d="M10 3 H38 A7 7 0 0 1 45 10 V38 A7 7 0 0 1 38 45 H10 A7 7 0 0 1 3 38 V10 A7 7 0 0 1 10 3 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M10 3 H38 A7 7 0 0 1 45 10 V38 A7 7 0 0 1 38 45 H10 A7 7 0 0 1 3 38 V10 A7 7 0 0 1 10 3 Z" fill="#16B8C4"/>
    </g>
    <g data-part="pair">
    <path class="sh" d="M11.7 12.6 A3.9 3.9 0 1 0 19.5 12.6 A3.9 3.9 0 1 0 11.7 12.6 Z" fill="#c110NaN" transform="translate(0 1.6)"/>
    <path d="M11.7 12.6 A3.9 3.9 0 1 0 19.5 12.6 A3.9 3.9 0 1 0 11.7 12.6 Z" fill="#fff"/>
    <path class="sh" d="M28.5 12.6 A3.9 3.9 0 1 0 36.3 12.6 A3.9 3.9 0 1 0 28.5 12.6 Z" fill="#c110NaN" transform="translate(0 1.6)"/>
    <path d="M28.5 12.6 A3.9 3.9 0 1 0 36.3 12.6 A3.9 3.9 0 1 0 28.5 12.6 Z" fill="#fff"/>
    <path class="sh" d="M10.75 21.4 Q10.6 19 13 19 L18.2 19 Q20.6 19 20.45 21.4 L19.55 35.6 Q19.4 38 17 38 L14.2 38 Q11.8 38 11.65 35.6 Z" fill="#c110NaN" transform="translate(0 1.6)"/>
    <path d="M10.75 21.4 Q10.6 19 13 19 L18.2 19 Q20.6 19 20.45 21.4 L19.55 35.6 Q19.4 38 17 38 L14.2 38 Q11.8 38 11.65 35.6 Z" fill="#fff"/>
    <path class="sh" d="M31.62 19.62 Q32.4 18 33.18 19.62 L38.82 31.38 Q39.6 33 37.8 33 L36.4 33 Q34.6 33 34.6 34.8 L34.6 36.2 Q34.6 38 32.8 38 L32 38 Q30.2 38 30.2 36.2 L30.2 34.8 Q30.2 33 28.4 33 L27 33 Q25.2 33 25.98 31.38 Z" fill="#c110NaN" transform="translate(0 1.6)"/>
    <path d="M31.62 19.62 Q32.4 18 33.18 19.62 L38.82 31.38 Q39.6 33 37.8 33 L36.4 33 Q34.6 33 34.6 34.8 L34.6 36.2 Q34.6 38 32.8 38 L32 38 Q30.2 38 30.2 36.2 L30.2 34.8 Q30.2 33 28.4 33 L27 33 Q25.2 33 25.98 31.38 Z" fill="#fff"/>
    </g>
    <g data-part="wall">
    <path d="M24 10 L24 38" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="plate">
    <path class="gap" d="M10 3 H38 A7 7 0 0 1 45 10 V38 A7 7 0 0 1 38 45 H10 A7 7 0 0 1 3 38 V10 A7 7 0 0 1 10 3 Z"/>
    <path d="M10 3 H38 A7 7 0 0 1 45 10 V38 A7 7 0 0 1 38 45 H10 A7 7 0 0 1 3 38 V10 A7 7 0 0 1 10 3 Z"/>
    </g>
    <g data-part="pair">
    <path class="gap" d="M11.7 12.6 A3.9 3.9 0 1 0 19.5 12.6 A3.9 3.9 0 1 0 11.7 12.6 Z"/>
    <path d="M11.7 12.6 A3.9 3.9 0 1 0 19.5 12.6 A3.9 3.9 0 1 0 11.7 12.6 Z"/>
    <path class="gap" d="M28.5 12.6 A3.9 3.9 0 1 0 36.3 12.6 A3.9 3.9 0 1 0 28.5 12.6 Z"/>
    <path d="M28.5 12.6 A3.9 3.9 0 1 0 36.3 12.6 A3.9 3.9 0 1 0 28.5 12.6 Z"/>
    <path class="gap" d="M10.75 21.4 Q10.6 19 13 19 L18.2 19 Q20.6 19 20.45 21.4 L19.55 35.6 Q19.4 38 17 38 L14.2 38 Q11.8 38 11.65 35.6 Z"/>
    <path d="M10.75 21.4 Q10.6 19 13 19 L18.2 19 Q20.6 19 20.45 21.4 L19.55 35.6 Q19.4 38 17 38 L14.2 38 Q11.8 38 11.65 35.6 Z"/>
    <path class="gap" d="M31.62 19.62 Q32.4 18 33.18 19.62 L38.82 31.38 Q39.6 33 37.8 33 L36.4 33 Q34.6 33 34.6 34.8 L34.6 36.2 Q34.6 38 32.8 38 L32 38 Q30.2 38 30.2 36.2 L30.2 34.8 Q30.2 33 28.4 33 L27 33 Q25.2 33 25.98 31.38 Z"/>
    <path d="M31.62 19.62 Q32.4 18 33.18 19.62 L38.82 31.38 Q39.6 33 37.8 33 L36.4 33 Q34.6 33 34.6 34.8 L34.6 36.2 Q34.6 38 32.8 38 L32 38 Q30.2 38 30.2 36.2 L30.2 34.8 Q30.2 33 28.4 33 L27 33 Q25.2 33 25.98 31.38 Z"/>
    </g>
    <g data-part="wall">
    <path class="ko" d="M23.9 10 Q22.6 10 22.6 11.3 L22.6 36.7 Q22.6 38 23.9 38 L24.1 38 Q25.4 38 25.4 36.7 L25.4 11.3 Q25.4 10 24.1 10 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="plate">
    <path class="s" d="M10 3 H38 A7 7 0 0 1 45 10 V38 A7 7 0 0 1 38 45 H10 A7 7 0 0 1 3 38 V10 A7 7 0 0 1 10 3 Z"/>
    </g>
    <g data-part="pair">
    <path class="s ac" d="M11.7 12.6 A3.9 3.9 0 1 0 19.5 12.6 A3.9 3.9 0 1 0 11.7 12.6 Z"/>
    <path class="s ac" d="M28.5 12.6 A3.9 3.9 0 1 0 36.3 12.6 A3.9 3.9 0 1 0 28.5 12.6 Z"/>
    <path class="s ac" d="M10.75 21.4 Q10.6 19 13 19 L18.2 19 Q20.6 19 20.45 21.4 L19.55 35.6 Q19.4 38 17 38 L14.2 38 Q11.8 38 11.65 35.6 Z"/>
    <path class="s ac" d="M31.62 19.62 Q32.4 18 33.18 19.62 L38.82 31.38 Q39.6 33 37.8 33 L36.4 33 Q34.6 33 34.6 34.8 L34.6 36.2 Q34.6 38 32.8 38 L32 38 Q30.2 38 30.2 36.2 L30.2 34.8 Q30.2 33 28.4 33 L27 33 Q25.2 33 25.98 31.38 Z"/>
    </g>
    <g data-part="wall">
    <path d="M24 10 L24 38"/>
    </g>
    </g>`,
  pen: { 0: [40.4, 7.4] },
  parts: { all: null, plate: "all", pair: "all", wall: "all" },
  motion: [
    { verb: "press", part: "all", depth: 1.6, sfx: "touch" },
  ],
};
