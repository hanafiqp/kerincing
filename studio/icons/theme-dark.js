// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "theme-dark", label: "Theme dark", group: "UI parts", story: "Easy on the eyes", color: "#26315C", accent: "#FFBE2E",
  body: "ui", size: 0.5,
  glass: { front: ["screen", "foot"], back: [], top: ["moon"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="screen">
    <path class="sh" d="M8.4 4 H39.6 A5.4 5.4 0 0 1 45 9.4 V29.6 A5.4 5.4 0 0 1 39.6 35 H8.4 A5.4 5.4 0 0 1 3 29.6 V9.4 A5.4 5.4 0 0 1 8.4 4 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M8.4 4 H39.6 A5.4 5.4 0 0 1 45 9.4 V29.6 A5.4 5.4 0 0 1 39.6 35 H8.4 A5.4 5.4 0 0 1 3 29.6 V9.4 A5.4 5.4 0 0 1 8.4 4 Z" fill="#26315C"/>
    </g>
    <g data-part="moon">
    <path class="sh" d="M24.8 10.600000000000001 A9 9 0 1 0 32 22.66 A7.38 7.38 0 0 1 24.8 10.600000000000001 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M24.8 10.600000000000001 A9 9 0 1 0 32 22.66 A7.38 7.38 0 0 1 24.8 10.600000000000001 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="foot">
    <path class="sh" d="M16.6 39 H31.4 A2.6 2.6 0 0 1 34 41.6 V42 A2.6 2.6 0 0 1 31.4 44.6 H16.6 A2.6 2.6 0 0 1 14 42 V41.6 A2.6 2.6 0 0 1 16.6 39 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M16.6 39 H31.4 A2.6 2.6 0 0 1 34 41.6 V42 A2.6 2.6 0 0 1 31.4 44.6 H16.6 A2.6 2.6 0 0 1 14 42 V41.6 A2.6 2.6 0 0 1 16.6 39 Z" fill="#7C8DB5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="screen">
    <path class="gap" d="M8.4 4 H39.6 A5.4 5.4 0 0 1 45 9.4 V29.6 A5.4 5.4 0 0 1 39.6 35 H8.4 A5.4 5.4 0 0 1 3 29.6 V9.4 A5.4 5.4 0 0 1 8.4 4 Z"/>
    <path d="M8.4 4 H39.6 A5.4 5.4 0 0 1 45 9.4 V29.6 A5.4 5.4 0 0 1 39.6 35 H8.4 A5.4 5.4 0 0 1 3 29.6 V9.4 A5.4 5.4 0 0 1 8.4 4 Z"/>
    </g>
    <g data-part="moon">
    <path class="gap" d="M24.8 10.600000000000001 A9 9 0 1 0 32 22.66 A7.38 7.38 0 0 1 24.8 10.600000000000001 Z"/>
    <path d="M24.8 10.600000000000001 A9 9 0 1 0 32 22.66 A7.38 7.38 0 0 1 24.8 10.600000000000001 Z"/>
    </g>
    <g data-part="foot">
    <path class="gap" d="M16.6 39 H31.4 A2.6 2.6 0 0 1 34 41.6 V42 A2.6 2.6 0 0 1 31.4 44.6 H16.6 A2.6 2.6 0 0 1 14 42 V41.6 A2.6 2.6 0 0 1 16.6 39 Z"/>
    <path d="M16.6 39 H31.4 A2.6 2.6 0 0 1 34 41.6 V42 A2.6 2.6 0 0 1 31.4 44.6 H16.6 A2.6 2.6 0 0 1 14 42 V41.6 A2.6 2.6 0 0 1 16.6 39 Z"/>
    </g>`,
  line: `
    <g data-part="screen">
    <path class="s" d="M8.4 4 H39.6 A5.4 5.4 0 0 1 45 9.4 V29.6 A5.4 5.4 0 0 1 39.6 35 H8.4 A5.4 5.4 0 0 1 3 29.6 V9.4 A5.4 5.4 0 0 1 8.4 4 Z"/>
    </g>
    <g data-part="moon">
    <path class="s ac" d="M24.8 10.600000000000001 A9 9 0 1 0 32 22.66 A7.38 7.38 0 0 1 24.8 10.600000000000001 Z"/>
    </g>
    <g data-part="foot">
    <path class="s ac" d="M16.6 39 H31.4 A2.6 2.6 0 0 1 34 41.6 V42 A2.6 2.6 0 0 1 31.4 44.6 H16.6 A2.6 2.6 0 0 1 14 42 V41.6 A2.6 2.6 0 0 1 16.6 39 Z"/>
    </g>`,
  pen: { 0: [41, 7.4], 2: "M32.7 41.8 L15.3 41.8" },
  parts: { screen: null, moon: null, foot: null },
  motion: [
    { verb: "ring", part: "moon", pivot: [24, 19], amp: 12, cycles: 2, tone: "none", sfx: "off" },
  ],
};
