// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bamboo", label: "Bamboo", group: "Plants", story: "Clacks in the wind", color: "#5DB84A", accent: "#2F8F4A",
  body: "wood", size: 0.6,
  glass: { front: ["canes"], back: ["leaf"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="canes">
    <path class="sh" d="M13 3 H16.4 A3 3 0 0 1 19.4 6 V42 A3 3 0 0 1 16.4 45 H13 A3 3 0 0 1 10 42 V6 A3 3 0 0 1 13 3 Z" fill="#498d43" transform="translate(0 1.6)"/>
    <path d="M13 3 H16.4 A3 3 0 0 1 19.4 6 V42 A3 3 0 0 1 16.4 45 H13 A3 3 0 0 1 10 42 V6 A3 3 0 0 1 13 3 Z" fill="#5DB84A"/>
    <path class="sh" d="M31 3 H34.4 A3 3 0 0 1 37.4 6 V42 A3 3 0 0 1 34.4 45 H31 A3 3 0 0 1 28 42 V6 A3 3 0 0 1 31 3 Z" fill="#498d43" transform="translate(0 1.6)"/>
    <path d="M31 3 H34.4 A3 3 0 0 1 37.4 6 V42 A3 3 0 0 1 34.4 45 H31 A3 3 0 0 1 28 42 V6 A3 3 0 0 1 31 3 Z" fill="#5DB84A"/>
    <path d="M10.4 16 L19 16 M10.4 31 L19 31 M28.4 21 L37 21 M28.4 35 L37 35" fill="none" stroke="#498d43" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="leaf">
    <path class="sh" d="M20 14 C22 7 27 6 31 8 C30 14 26 17 20 14 Z" fill="#276f43" transform="translate(0 1.6)"/>
    <path d="M20 14 C22 7 27 6 31 8 C30 14 26 17 20 14 Z" fill="#2F8F4A"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="canes">
    <path class="gap" d="M13 3 H16.4 A3 3 0 0 1 19.4 6 V42 A3 3 0 0 1 16.4 45 H13 A3 3 0 0 1 10 42 V6 A3 3 0 0 1 13 3 Z"/>
    <path d="M13 3 H16.4 A3 3 0 0 1 19.4 6 V42 A3 3 0 0 1 16.4 45 H13 A3 3 0 0 1 10 42 V6 A3 3 0 0 1 13 3 Z"/>
    <path class="gap" d="M31 3 H34.4 A3 3 0 0 1 37.4 6 V42 A3 3 0 0 1 34.4 45 H31 A3 3 0 0 1 28 42 V6 A3 3 0 0 1 31 3 Z"/>
    <path d="M31 3 H34.4 A3 3 0 0 1 37.4 6 V42 A3 3 0 0 1 34.4 45 H31 A3 3 0 0 1 28 42 V6 A3 3 0 0 1 31 3 Z"/>
    <path class="ko" d="M10.4 16.12 Q10.4 17.62 11.9 17.62 L17.5 17.62 Q19 17.62 19 16.12 L19 15.88 Q19 14.38 17.5 14.38 L11.9 14.38 Q10.4 14.38 10.4 15.88 Z"/>
    <path class="ko" d="M10.4 31.12 Q10.4 32.62 11.9 32.62 L17.5 32.62 Q19 32.62 19 31.12 L19 30.88 Q19 29.38 17.5 29.38 L11.9 29.38 Q10.4 29.38 10.4 30.88 Z"/>
    <path class="ko" d="M28.4 21.12 Q28.4 22.62 29.9 22.62 L35.5 22.62 Q37 22.62 37 21.12 L37 20.88 Q37 19.38 35.5 19.38 L29.9 19.38 Q28.4 19.38 28.4 20.88 Z"/>
    <path class="ko" d="M28.4 35.12 Q28.4 36.62 29.9 36.62 L35.5 36.62 Q37 36.62 37 35.12 L37 34.88 Q37 33.38 35.5 33.38 L29.9 33.38 Q28.4 33.38 28.4 34.88 Z"/>
    </g>
    <g data-part="leaf">
    <path class="gap" d="M20 14 C22 7 27 6 31 8 C30 14 26 17 20 14 Z"/>
    <path d="M20 14 C22 7 27 6 31 8 C30 14 26 17 20 14 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="canes">
    <path class="s" d="M13 3 H16.4 A3 3 0 0 1 19.4 6 V42 A3 3 0 0 1 16.4 45 H13 A3 3 0 0 1 10 42 V6 A3 3 0 0 1 13 3 Z"/>
    <path class="s" d="M31 3 H34.4 A3 3 0 0 1 37.4 6 V42 A3 3 0 0 1 34.4 45 H31 A3 3 0 0 1 28 42 V6 A3 3 0 0 1 31 3 Z"/>
    <path d="M10.4 16 L19 16 M10.4 31 L19 31 M28.4 21 L37 21 M28.4 35 L37 35"/>
    </g>
    <g data-part="leaf">
    <path class="s ac" d="M20 14 C22 7 27 6 31 8 C30 14 26 17 20 14 Z"/>
    </g>
    </g>`,
  pen: { 0: [5.6, 6.9], 1: [8.6, 6.9], 3: "M22.08 14.44 L24.89 12.05 Q26.24 10.9 28.01 10.85 L29.78 10.8" },
  parts: { all: null, canes: "all", leaf: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 44], style: "rattle", amp: 5, cycles: 3, tone: "none", sfx: "chop" },
  ],
};
