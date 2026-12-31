// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "walrus", label: "Walrus", group: "More animals", story: "Slides off the ice", color: "#7C8DB5", accent: "#FFBE2E",
  body: "creature", size: 0.9,
  glass: { front: ["face"], back: ["tusks"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="tusks">
    <path class="sh" d="M15 27 H20 L18.6 43 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M15 27 H20 L18.6 43 Z" fill="#FFBE2E"/>
    <path class="sh" d="M28 27 H33 L29.4 43 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M28 27 H33 L29.4 43 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="face">
    <path class="sh" d="M24 5 C35 5 41 13 41 22 C41 30 36 33 31 33 C28 33 26 32 24 30 C22 32 20 33 17 33 C12 33 7 30 7 22 C7 13 13 5 24 5 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M24 5 C35 5 41 13 41 22 C41 30 36 33 31 33 C28 33 26 32 24 30 C22 32 20 33 17 33 C12 33 7 30 7 22 C7 13 13 5 24 5 Z" fill="#7C8DB5"/>
    <path d="M13 26 L15 25 M33 25 L35 26" fill="none" stroke="#26315C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="16" cy="16" r="2" fill="#26315C"/>
    <circle cx="32" cy="16" r="2" fill="#26315C"/>
    <circle cx="24" cy="22" r="2.6" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="tusks">
    <path class="gap" d="M15 27 H20 L18.6 43 Z"/>
    <path d="M15 27 H20 L18.6 43 Z"/>
    <path class="gap" d="M28 27 H33 L29.4 43 Z"/>
    <path d="M28 27 H33 L29.4 43 Z"/>
    </g>
    <g data-part="face">
    <path class="gap" d="M24 5 C35 5 41 13 41 22 C41 30 36 33 31 33 C28 33 26 32 24 30 C22 32 20 33 17 33 C12 33 7 30 7 22 C7 13 13 5 24 5 Z"/>
    <path d="M24 5 C35 5 41 13 41 22 C41 30 36 33 31 33 C28 33 26 32 24 30 C22 32 20 33 17 33 C12 33 7 30 7 22 C7 13 13 5 24 5 Z"/>
    <path class="ko" d="M13.13 26.26 Q13.63 27.26 14.63 26.76 L14.63 26.76 Q15.63 26.26 15.13 25.26 L14.87 24.74 Q14.37 23.74 13.37 24.24 L13.37 24.24 Q12.37 24.74 12.87 25.74 Z"/>
    <path class="ko" d="M32.87 25.26 Q32.37 26.26 33.37 26.76 L33.37 26.76 Q34.37 27.26 34.87 26.26 L35.13 25.74 Q35.63 24.74 34.63 24.24 L34.63 24.24 Q33.63 23.74 33.13 24.74 Z"/>
    <circle class="ko" cx="16" cy="16" r="2"/>
    <circle class="ko" cx="32" cy="16" r="2"/>
    <circle class="ko" cx="24" cy="22" r="2.6"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="tusks">
    <path class="s ac" d="M15 27 H20 L18.6 43 Z"/>
    <path class="s ac" d="M28 27 H33 L29.4 43 Z"/>
    </g>
    <g data-part="face">
    <path class="s" d="M24 5 C35 5 41 13 41 22 C41 30 36 33 31 33 C28 33 26 32 24 30 C22 32 20 33 17 33 C12 33 7 30 7 22 C7 13 13 5 24 5 Z"/>
    <path d="M13 26 L15 25 M33 25 L35 26"/>
    <circle class="dot" cx="16" cy="16" r="1.7"/>
    <circle class="dot" cx="32" cy="16" r="1.7"/>
    <circle class="dot" cx="24" cy="22" r="2.21"/>
    </g>
    </g>`,
  pen: { 2: [12.2, 7.2] },
  parts: { all: null, tusks: "all", face: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], style: "rattle", amp: 5, cycles: 3, tone: "none", sfx: "water" },
  ],
};
