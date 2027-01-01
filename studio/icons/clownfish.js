// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "clownfish", label: "Clownfish", group: "Sea animals", story: "Knows every hiding place", color: "#FF8A3D", accent: "#26315C",
  body: "creature", size: 0.3,
  glass: { front: ["body"], back: ["fins"], top: ["bands", "eye"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="fins">
    <path class="sh" d="M17 13 C21 6 30 6 33 12 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M17 13 C21 6 30 6 33 12 Z" fill="#26315C"/>
    <path class="sh" d="M18 35 C22 42 28 42 30 36 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M18 35 C22 42 28 42 30 36 Z" fill="#26315C"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M3 24 C7 15 15 11 23 11 C30 11 35 16 37.6 21 L45 14 V34 L37.6 27 C35 32 30 37 23 37 C15 37 7 33 3 24 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M3 24 C7 15 15 11 23 11 C30 11 35 16 37.6 21 L45 14 V34 L37.6 27 C35 32 30 37 23 37 C15 37 7 33 3 24 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="bands">
    <path class="sh" d="M15 12.6 C19 11 19 11 20 11 C18 19 18 29 20 37 C17 37 16 36 15 35.4 C13 28 13 20 15 12.6 Z" fill="#c110NaN" transform="translate(0 1.6)"/>
    <path d="M15 12.6 C19 11 19 11 20 11 C18 19 18 29 20 37 C17 37 16 36 15 35.4 C13 28 13 20 15 12.6 Z" fill="#fff"/>
    <path class="sh" d="M30 13.6 C32 15 33 16 34 17 C33 22 33 26 34 31 C33 32 32 33 30 34.4 C28.4 28 28.4 20 30 13.6 Z" fill="#c110NaN" transform="translate(0 1.6)"/>
    <path d="M30 13.6 C32 15 33 16 34 17 C33 22 33 26 34 31 C33 32 32 33 30 34.4 C28.4 28 28.4 20 30 13.6 Z" fill="#fff"/>
    </g>
    <g data-part="eye">
    <circle cx="9.6" cy="22" r="1.9" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="fins">
    <path class="gap" d="M17 13 C21 6 30 6 33 12 Z"/>
    <path d="M17 13 C21 6 30 6 33 12 Z"/>
    <path class="gap" d="M18 35 C22 42 28 42 30 36 Z"/>
    <path d="M18 35 C22 42 28 42 30 36 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M3 24 C7 15 15 11 23 11 C30 11 35 16 37.6 21 L45 14 V34 L37.6 27 C35 32 30 37 23 37 C15 37 7 33 3 24 Z"/>
    <path d="M3 24 C7 15 15 11 23 11 C30 11 35 16 37.6 21 L45 14 V34 L37.6 27 C35 32 30 37 23 37 C15 37 7 33 3 24 Z"/>
    </g>
    <g data-part="bands">
    <path class="gap" d="M15 12.6 C19 11 19 11 20 11 C18 19 18 29 20 37 C17 37 16 36 15 35.4 C13 28 13 20 15 12.6 Z"/>
    <path d="M15 12.6 C19 11 19 11 20 11 C18 19 18 29 20 37 C17 37 16 36 15 35.4 C13 28 13 20 15 12.6 Z"/>
    <path class="gap" d="M30 13.6 C32 15 33 16 34 17 C33 22 33 26 34 31 C33 32 32 33 30 34.4 C28.4 28 28.4 20 30 13.6 Z"/>
    <path d="M30 13.6 C32 15 33 16 34 17 C33 22 33 26 34 31 C33 32 32 33 30 34.4 C28.4 28 28.4 20 30 13.6 Z"/>
    </g>
    <g data-part="eye">
    <circle class="ko" cx="9.6" cy="22" r="1.9"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="fins">
    <path class="s ac" d="M17 13 C21 6 30 6 33 12 Z"/>
    <path class="s ac" d="M18 35 C22 42 28 42 30 36 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M3 24 C7 15 15 11 23 11 C30 11 35 16 37.6 21 L45 14 V34 L37.6 27 C35 32 30 37 23 37 C15 37 7 33 3 24 Z"/>
    </g>
    <g data-part="bands">
    <path class="s ac" d="M15 12.6 C19 11 19 11 20 11 C18 19 18 29 20 37 C17 37 16 36 15 35.4 C13 28 13 20 15 12.6 Z"/>
    <path class="s ac" d="M30 13.6 C32 15 33 16 34 17 C33 22 33 26 34 31 C33 32 32 33 30 34.4 C28.4 28 28.4 20 30 13.6 Z"/>
    </g>
    <g data-part="eye">
    <circle class="dot" cx="9.6" cy="22" r="1.61"/>
    </g>
    </g>`,
  pen: { 0: "M18.03 11.24 L22.33 10.55 Q25.47 10.04 28.64 10.29 L31.81 10.54", 2: [56, 7.4], 3: "M17.19 35.98 L16.6 30.13 Q16 24.28 16.53 18.42 L17.11 12.04", 4: "M31.77 32.95 L31.4 28.55 Q31.03 24.15 31.38 19.74 L31.76 15.05" },
  parts: { all: null, fins: "all", body: "all", bands: "all", eye: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], amp: 8, cycles: 2, tone: "none", sfx: "bubble" },
  ],
};
