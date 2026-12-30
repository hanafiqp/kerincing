// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "wine-barrel", label: "Wine barrel", group: "Drinks", story: "Rolls across the cellar", color: "#A8683A", accent: "#7C8DB5",
  body: "wood", size: 6,
  glass: { front: ["barrel"], back: ["hoops"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="barrel">
    <path class="sh" d="M11 5 H37 C43 16 43 32 37 43 H11 C5 32 5 16 11 5 Z" fill="#805237" transform="translate(0 1.6)"/>
    <path d="M11 5 H37 C43 16 43 32 37 43 H11 C5 32 5 16 11 5 Z" fill="#A8683A"/>
    <path d="M18 6.4 L16 24 L18 41.6 M30 6.4 L32 24 L30 41.6" fill="none" stroke="#805237" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="hoops">
    <path class="sh" d="M6.8 12 H41.2 A1.4 1.4 0 0 1 42.6 13.4 V15.6 A1.4 1.4 0 0 1 41.2 17 H6.8 A1.4 1.4 0 0 1 5.4 15.6 V13.4 A1.4 1.4 0 0 1 6.8 12 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M6.8 12 H41.2 A1.4 1.4 0 0 1 42.6 13.4 V15.6 A1.4 1.4 0 0 1 41.2 17 H6.8 A1.4 1.4 0 0 1 5.4 15.6 V13.4 A1.4 1.4 0 0 1 6.8 12 Z" fill="#7C8DB5"/>
    <path class="sh" d="M6.8 31 H41.2 A1.4 1.4 0 0 1 42.6 32.4 V34.6 A1.4 1.4 0 0 1 41.2 36 H6.8 A1.4 1.4 0 0 1 5.4 34.6 V32.4 A1.4 1.4 0 0 1 6.8 31 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M6.8 31 H41.2 A1.4 1.4 0 0 1 42.6 32.4 V34.6 A1.4 1.4 0 0 1 41.2 36 H6.8 A1.4 1.4 0 0 1 5.4 34.6 V32.4 A1.4 1.4 0 0 1 6.8 31 Z" fill="#7C8DB5"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="barrel">
    <path class="gap" d="M11 5 H37 C43 16 43 32 37 43 H11 C5 32 5 16 11 5 Z"/>
    <path d="M11 5 H37 C43 16 43 32 37 43 H11 C5 32 5 16 11 5 Z"/>
    <path class="ko" d="M17.9 6.39 Q16.6 6.24 16.46 7.53 L14.68 23.21 Q14.59 24 14.68 24.79 L16.46 40.47 Q16.6 41.76 17.9 41.61 L18.1 41.59 Q19.4 41.44 19.25 40.15 L17.5 24.79 Q17.41 24 17.5 23.21 L19.25 7.85 Q19.4 6.56 18.1 6.41 Z"/>
    <path class="ko" d="M29.9 6.41 Q28.6 6.56 28.75 7.85 L30.5 23.21 Q30.59 24 30.5 24.79 L28.75 40.15 Q28.6 41.44 29.9 41.59 L30.1 41.61 Q31.4 41.76 31.54 40.47 L33.32 24.79 Q33.41 24 33.32 23.21 L31.54 7.53 Q31.4 6.24 30.1 6.39 Z"/>
    </g>
    <g data-part="hoops">
    <path class="gap" d="M6.8 12 H41.2 A1.4 1.4 0 0 1 42.6 13.4 V15.6 A1.4 1.4 0 0 1 41.2 17 H6.8 A1.4 1.4 0 0 1 5.4 15.6 V13.4 A1.4 1.4 0 0 1 6.8 12 Z"/>
    <path d="M6.8 12 H41.2 A1.4 1.4 0 0 1 42.6 13.4 V15.6 A1.4 1.4 0 0 1 41.2 17 H6.8 A1.4 1.4 0 0 1 5.4 15.6 V13.4 A1.4 1.4 0 0 1 6.8 12 Z"/>
    <path class="gap" d="M6.8 31 H41.2 A1.4 1.4 0 0 1 42.6 32.4 V34.6 A1.4 1.4 0 0 1 41.2 36 H6.8 A1.4 1.4 0 0 1 5.4 34.6 V32.4 A1.4 1.4 0 0 1 6.8 31 Z"/>
    <path d="M6.8 31 H41.2 A1.4 1.4 0 0 1 42.6 32.4 V34.6 A1.4 1.4 0 0 1 41.2 36 H6.8 A1.4 1.4 0 0 1 5.4 34.6 V32.4 A1.4 1.4 0 0 1 6.8 31 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="barrel">
    <path class="s" d="M11 5 H37 C43 16 43 32 37 43 H11 C5 32 5 16 11 5 Z"/>
    <path d="M18 6.4 L16 24 L18 41.6 M30 6.4 L32 24 L30 41.6"/>
    </g>
    <g data-part="hoops">
    <path class="s ac" d="M6.8 12 H41.2 A1.4 1.4 0 0 1 42.6 13.4 V15.6 A1.4 1.4 0 0 1 41.2 17 H6.8 A1.4 1.4 0 0 1 5.4 15.6 V13.4 A1.4 1.4 0 0 1 6.8 12 Z"/>
    <path class="s ac" d="M6.8 31 H41.2 A1.4 1.4 0 0 1 42.6 32.4 V34.6 A1.4 1.4 0 0 1 41.2 36 H6.8 A1.4 1.4 0 0 1 5.4 34.6 V32.4 A1.4 1.4 0 0 1 6.8 31 Z"/>
    </g>
    </g>`,
  pen: { 0: [42.2, 7.4], 2: "M6.7 14.5 L41.3 14.5", 3: "M6.7 33.5 L41.3 33.5" },
  parts: { all: null, barrel: "all", hoops: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 43], amp: 7, cycles: 2, tone: "none", sfx: "boot" },
  ],
};
