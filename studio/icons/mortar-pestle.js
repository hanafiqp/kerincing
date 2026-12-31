// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mortar-pestle", label: "Mortar pestle", group: "Kitchen things", story: "Ground by hand", color: "#A3B1CC", accent: "#FF8A3D",
  body: "stone", size: 1.2,
  glass: { front: ["bowl"], back: ["pestle"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="pestle">
    <path class="sh" d="M31.19 3.67 L36.16 7.02 A3 3 34 0 1 36.97 11.19 L23.63 26.32 L18 22.51 L27.03 4.48 A3 3 34 0 1 31.19 3.67 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M31.19 3.67 L36.16 7.02 A3 3 34 0 1 36.97 11.19 L23.63 26.32 L18 22.51 L27.03 4.48 A3 3 34 0 1 31.19 3.67 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="bowl">
    <path class="sh" d="M5 20 H43 C43 32 37 38 31 39.4 V44.4 H17 V39.4 C11 38 5 32 5 20 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M5 20 H43 C43 32 37 38 31 39.4 V44.4 H17 V39.4 C11 38 5 32 5 20 Z" fill="#A3B1CC"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="pestle">
    <path class="gap" d="M31.19 3.67 L36.16 7.02 A3 3 34 0 1 36.97 11.19 L23.63 26.32 L18 22.51 L27.03 4.48 A3 3 34 0 1 31.19 3.67 Z"/>
    <path d="M31.19 3.67 L36.16 7.02 A3 3 34 0 1 36.97 11.19 L23.63 26.32 L18 22.51 L27.03 4.48 A3 3 34 0 1 31.19 3.67 Z"/>
    </g>
    <g data-part="bowl">
    <path class="gap" d="M5 20 H43 C43 32 37 38 31 39.4 V44.4 H17 V39.4 C11 38 5 32 5 20 Z"/>
    <path d="M5 20 H43 C43 32 37 38 31 39.4 V44.4 H17 V39.4 C11 38 5 32 5 20 Z"/>
    </g>`,
  line: `
    <g data-part="pestle">
    <path class="s ac" d="M31.19 3.67 L36.16 7.02 A3 3 34 0 1 36.97 11.19 L23.63 26.32 L18 22.51 L27.03 4.48 A3 3 34 0 1 31.19 3.67 Z"/>
    </g>
    <g data-part="bowl">
    <path class="s" d="M5 20 H43 C43 32 37 38 31 39.4 V44.4 H17 V39.4 C11 38 5 32 5 20 Z"/>
    </g>`,
  pen: { 0: [1.4, 6.2], 1: [39.8, 7.4] },
  parts: { pestle: null, bowl: null },
  motion: [
    { verb: "ring", part: "pestle", pivot: [24, 28], amp: 10, cycles: 2, tone: "none", sfx: "crunch" },
  ],
};
