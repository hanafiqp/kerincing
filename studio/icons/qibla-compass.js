// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "qibla-compass", label: "Qibla compass", group: "Faith", story: "This way", color: "#2FC274", accent: "#26315C",
  body: "metal", size: 0.3,
  glass: { front: ["kaaba"], back: ["dial"], top: ["needle"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="dial">
    <path class="sh" d="M5 26 A19 19 0 1 0 43 26 A19 19 0 1 0 5 26 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M5 26 A19 19 0 1 0 43 26 A19 19 0 1 0 5 26 Z" fill="#2FC274"/>
    <path d="M10.4 26 A13.6 13.6 0 1 0 37.6 26 A13.6 13.6 0 1 0 10.4 26 Z" fill="#d1f2e0"/>
    </g>
    <g data-part="needle">
    <path class="sh" d="M23.53 16.32 Q24 15 24.47 16.32 L28.53 27.68 Q29 29 27.76 28.35 L25.24 27.05 Q24 26.4 22.76 27.05 L20.24 28.35 Q19 29 19.47 27.68 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M23.53 16.32 Q24 15 24.47 16.32 L28.53 27.68 Q29 29 27.76 28.35 L25.24 27.05 Q24 26.4 22.76 27.05 L20.24 28.35 Q19 29 19.47 27.68 Z" fill="#26315C"/>
    </g>
    <g data-part="kaaba">
    <path class="sh" d="M20.2 2 H27.8 A1.8 1.8 0 0 1 29.6 3.8 V10.2 A1.8 1.8 0 0 1 27.8 12 H20.2 A1.8 1.8 0 0 1 18.4 10.2 V3.8 A1.8 1.8 0 0 1 20.2 2 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M20.2 2 H27.8 A1.8 1.8 0 0 1 29.6 3.8 V10.2 A1.8 1.8 0 0 1 27.8 12 H20.2 A1.8 1.8 0 0 1 18.4 10.2 V3.8 A1.8 1.8 0 0 1 20.2 2 Z" fill="#26315C"/>
    <path d="M19.6 5.6 L28.4 5.6" fill="none" stroke="#FFBE2E" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="dial">
    <path class="gap" d="M5 26 A19 19 0 1 0 43 26 A19 19 0 1 0 5 26 Z"/>
    <path d="M5 26 A19 19 0 1 0 43 26 A19 19 0 1 0 5 26 Z"/>
    <path class="ko" d="M10.4 26 A13.6 13.6 0 1 0 37.6 26 A13.6 13.6 0 1 0 10.4 26 Z"/>
    </g>
    <g data-part="needle">
    <path class="gap" d="M23.53 16.32 Q24 15 24.47 16.32 L28.53 27.68 Q29 29 27.76 28.35 L25.24 27.05 Q24 26.4 22.76 27.05 L20.24 28.35 Q19 29 19.47 27.68 Z"/>
    <path d="M23.53 16.32 Q24 15 24.47 16.32 L28.53 27.68 Q29 29 27.76 28.35 L25.24 27.05 Q24 26.4 22.76 27.05 L20.24 28.35 Q19 29 19.47 27.68 Z"/>
    </g>
    <g data-part="kaaba">
    <path class="gap" d="M20.2 2 H27.8 A1.8 1.8 0 0 1 29.6 3.8 V10.2 A1.8 1.8 0 0 1 27.8 12 H20.2 A1.8 1.8 0 0 1 18.4 10.2 V3.8 A1.8 1.8 0 0 1 20.2 2 Z"/>
    <path d="M20.2 2 H27.8 A1.8 1.8 0 0 1 29.6 3.8 V10.2 A1.8 1.8 0 0 1 27.8 12 H20.2 A1.8 1.8 0 0 1 18.4 10.2 V3.8 A1.8 1.8 0 0 1 20.2 2 Z"/>
    <path class="ko" d="M19.6 5.69 Q19.6 6.79 20.7 6.79 L27.3 6.79 Q28.4 6.79 28.4 5.69 L28.4 5.51 Q28.4 4.41 27.3 4.41 L20.7 4.41 Q19.6 4.41 19.6 5.51 Z"/>
    </g>`,
  line: `
    <g data-part="dial">
    <path class="s" d="M5 26 A19 19 0 1 0 43 26 A19 19 0 1 0 5 26 Z"/>
    <path class="s lt" d="M10.4 26 A13.6 13.6 0 1 0 37.6 26 A13.6 13.6 0 1 0 10.4 26 Z"/>
    </g>
    <g data-part="needle">
    <path class="s ac" d="M23.53 16.32 Q24 15 24.47 16.32 L28.53 27.68 Q29 29 27.76 28.35 L25.24 27.05 Q24 26.4 22.76 27.05 L20.24 28.35 Q19 29 19.47 27.68 Z"/>
    </g>
    <g data-part="kaaba">
    <path class="s ac" d="M20.2 2 H27.8 A1.8 1.8 0 0 1 29.6 3.8 V10.2 A1.8 1.8 0 0 1 27.8 12 H20.2 A1.8 1.8 0 0 1 18.4 10.2 V3.8 A1.8 1.8 0 0 1 20.2 2 Z"/>
    <path d="M19.6 5.6 L28.4 5.6"/>
    </g>`,
  pen: { 0: [67.4, 7.4] },
  parts: { dial: null, needle: null, kaaba: null },
  motion: [
    { verb: "ring", part: "needle", pivot: [24, 26], amp: 16, cycles: 2, tone: "none", sfx: "look" },
  ],
};
