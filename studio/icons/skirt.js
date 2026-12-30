// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "skirt", label: "Skirt", group: "Clothing", story: "Twirls", color: "#FF5C93", accent: "#8B5CF6",
  body: "cloth", size: 0.3,
  glass: { front: ["skirt"], back: ["band"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="band">
    <path class="sh" d="M15 5 H33 A2 2 0 0 1 35 7 V10.4 A2 2 0 0 1 33 12.4 H15 A2 2 0 0 1 13 10.4 V7 A2 2 0 0 1 15 5 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M15 5 H33 A2 2 0 0 1 35 7 V10.4 A2 2 0 0 1 33 12.4 H15 A2 2 0 0 1 13 10.4 V7 A2 2 0 0 1 15 5 Z" fill="#8B5CF6"/>
    </g>
    <g data-part="skirt">
    <path class="sh" d="M14 13 H34 L44.4 40 C38 44 32 41 28 43 C24 45 16 41 12 43 C8 44 5 42 3.6 40 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M14 13 H34 L44.4 40 C38 44 32 41 28 43 C24 45 16 41 12 43 C8 44 5 42 3.6 40 Z" fill="#FF5C93"/>
    <path d="M20 18 L15.4 36 M28 18 L32.6 36" fill="none" stroke="#c14979" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="band">
    <path class="gap" d="M15 5 H33 A2 2 0 0 1 35 7 V10.4 A2 2 0 0 1 33 12.4 H15 A2 2 0 0 1 13 10.4 V7 A2 2 0 0 1 15 5 Z"/>
    <path d="M15 5 H33 A2 2 0 0 1 35 7 V10.4 A2 2 0 0 1 33 12.4 H15 A2 2 0 0 1 13 10.4 V7 A2 2 0 0 1 15 5 Z"/>
    </g>
    <g data-part="skirt">
    <path class="gap" d="M14 13 H34 L44.4 40 C38 44 32 41 28 43 C24 45 16 41 12 43 C8 44 5 42 3.6 40 Z"/>
    <path d="M14 13 H34 L44.4 40 C38 44 32 41 28 43 C24 45 16 41 12 43 C8 44 5 42 3.6 40 Z"/>
    <path class="ko" d="M19.9 17.97 Q18.64 17.65 18.32 18.91 L14.36 34.39 Q14.04 35.65 15.3 35.97 L15.5 36.03 Q16.76 36.35 17.08 35.09 L21.04 19.61 Q21.36 18.35 20.1 18.03 Z"/>
    <path class="ko" d="M27.9 18.03 Q26.64 18.35 26.96 19.61 L30.92 35.09 Q31.24 36.35 32.5 36.03 L32.7 35.97 Q33.96 35.65 33.64 34.39 L29.68 18.91 Q29.36 17.65 28.1 17.97 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="band">
    <path class="s ac" d="M15 5 H33 A2 2 0 0 1 35 7 V10.4 A2 2 0 0 1 33 12.4 H15 A2 2 0 0 1 13 10.4 V7 A2 2 0 0 1 15 5 Z"/>
    </g>
    <g data-part="skirt">
    <path class="s" d="M14 13 H34 L44.4 40 C38 44 32 41 28 43 C24 45 16 41 12 43 C8 44 5 42 3.6 40 Z"/>
    <path d="M20 18 L15.4 36 M28 18 L32.6 36"/>
    </g>
    </g>`,
  pen: { 0: "M14.3 8.7 L33.7 8.7", 1: [25.4, 7.4] },
  parts: { all: null, band: "all", skirt: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 8], amp: 13, cycles: 3, tone: "none", sfx: "rustle" },
  ],
};
