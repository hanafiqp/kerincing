// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "moka-pot", label: "Moka pot", group: "Kitchen things", story: "Gurgles on the stove", color: "#7C8DB5", accent: "#FF8A3D",
  body: "metal", size: 0.8,
  glass: { front: ["base"], back: ["top", "handle"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="top">
    <path class="sh" d="M13 5 H33 L36 22 H12 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M13 5 H33 L36 22 H12 Z" fill="#FF8A3D"/>
    <path class="sh" d="M20.8 4.4 A2.6 2.6 0 1 0 26 4.4 A2.6 2.6 0 1 0 20.8 4.4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M20.8 4.4 A2.6 2.6 0 1 0 26 4.4 A2.6 2.6 0 1 0 20.8 4.4 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="handle">
    <path class="sh" d="M34 10.3 Q34 12.3 36 12.3 L37.15 12.3 Q40.15 12.3 39.53 15.23 L38.17 21.56 Q37.75 23.52 39.71 23.94 L40.29 24.06 Q42.25 24.48 42.67 22.53 L45.22 10.63 Q45.85 7.7 42.85 7.7 L36 7.7 Q34 7.7 34 9.7 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M34 10.3 Q34 12.3 36 12.3 L37.15 12.3 Q40.15 12.3 39.53 15.23 L38.17 21.56 Q37.75 23.52 39.71 23.94 L40.29 24.06 Q42.25 24.48 42.67 22.53 L45.22 10.63 Q45.85 7.7 42.85 7.7 L36 7.7 Q34 7.7 34 9.7 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="base">
    <path class="sh" d="M13 24 H35 L38 41 A3 3 0 0 1 35 44.4 H13 A3 3 0 0 1 10 41 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M13 24 H35 L38 41 A3 3 0 0 1 35 44.4 H13 A3 3 0 0 1 10 41 Z" fill="#7C8DB5"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="top">
    <path class="gap" d="M13 5 H33 L36 22 H12 Z"/>
    <path d="M13 5 H33 L36 22 H12 Z"/>
    <path class="gap" d="M20.8 4.4 A2.6 2.6 0 1 0 26 4.4 A2.6 2.6 0 1 0 20.8 4.4 Z"/>
    <path d="M20.8 4.4 A2.6 2.6 0 1 0 26 4.4 A2.6 2.6 0 1 0 20.8 4.4 Z"/>
    </g>
    <g data-part="handle">
    <path class="gap" d="M34 10.3 Q34 12.3 36 12.3 L37.15 12.3 Q40.15 12.3 39.53 15.23 L38.17 21.56 Q37.75 23.52 39.71 23.94 L40.29 24.06 Q42.25 24.48 42.67 22.53 L45.22 10.63 Q45.85 7.7 42.85 7.7 L36 7.7 Q34 7.7 34 9.7 Z"/>
    <path d="M34 10.3 Q34 12.3 36 12.3 L37.15 12.3 Q40.15 12.3 39.53 15.23 L38.17 21.56 Q37.75 23.52 39.71 23.94 L40.29 24.06 Q42.25 24.48 42.67 22.53 L45.22 10.63 Q45.85 7.7 42.85 7.7 L36 7.7 Q34 7.7 34 9.7 Z"/>
    </g>
    <g data-part="base">
    <path class="gap" d="M13 24 H35 L38 41 A3 3 0 0 1 35 44.4 H13 A3 3 0 0 1 10 41 Z"/>
    <path d="M13 24 H35 L38 41 A3 3 0 0 1 35 44.4 H13 A3 3 0 0 1 10 41 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="top">
    <path class="s ac" d="M13 5 H33 L36 22 H12 Z"/>
    <path class="s ac" d="M20.8 4.4 A2.6 2.6 0 1 0 26 4.4 A2.6 2.6 0 1 0 20.8 4.4 Z"/>
    </g>
    <g data-part="handle">
    <path class="s ac" d="M34 10.3 Q34 12.3 36 12.3 L37.15 12.3 Q40.15 12.3 39.53 15.23 L38.17 21.56 Q37.75 23.52 39.71 23.94 L40.29 24.06 Q42.25 24.48 42.67 22.53 L45.22 10.63 Q45.85 7.7 42.85 7.7 L36 7.7 Q34 7.7 34 9.7 Z"/>
    </g>
    <g data-part="base">
    <path class="s" d="M13 24 H35 L38 41 A3 3 0 0 1 35 44.4 H13 A3 3 0 0 1 10 41 Z"/>
    </g>
    </g>`,
  pen: { 0: [69.8, 6.2], 2: "M34 10 L39 10 Q43 10 42.16 13.91 L40 24", 3: [27.2, 6.4] },
  parts: { all: null, top: "all", handle: "all", base: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 44], style: "rattle", amp: 4, cycles: 3, tone: "none", sfx: "bubble" },
  ],
};
