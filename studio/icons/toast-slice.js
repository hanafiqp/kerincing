// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "toast-slice", label: "Toast slice", group: "Snacks & sweets", story: "Butter melts in", color: "#D98E3F", accent: "#FFBE2E",
  body: "food", size: 0.2,
  glass: { front: ["bread"], back: [], top: ["butter"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="bread">
    <path class="sh" d="M12 5 H36 C44 5 46 15 40 19 V39 A4.6 4.6 0 0 1 35.4 43.6 H12.6 A4.6 4.6 0 0 1 8 39 V19 C2 15 4 5 12 5 Z" fill="#a56e3b" transform="translate(0 1.6)"/>
    <path d="M12 5 H36 C44 5 46 15 40 19 V39 A4.6 4.6 0 0 1 35.4 43.6 H12.6 A4.6 4.6 0 0 1 8 39 V19 C2 15 4 5 12 5 Z" fill="#D98E3F"/>
    <path d="M15 36 L23 36" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="butter">
    <path class="sh" d="M20.71 13.33 L29.38 14.86 A2.6 2.6 10 0 1 31.48 17.87 L30.13 25.55 A2.6 2.6 10 0 1 27.12 27.66 L18.45 26.13 A2.6 2.6 10 0 1 16.34 23.12 L17.7 15.44 A2.6 2.6 10 0 1 20.71 13.33 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M20.71 13.33 L29.38 14.86 A2.6 2.6 10 0 1 31.48 17.87 L30.13 25.55 A2.6 2.6 10 0 1 27.12 27.66 L18.45 26.13 A2.6 2.6 10 0 1 16.34 23.12 L17.7 15.44 A2.6 2.6 10 0 1 20.71 13.33 Z" fill="#FFBE2E"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="bread">
    <path class="gap" d="M12 5 H36 C44 5 46 15 40 19 V39 A4.6 4.6 0 0 1 35.4 43.6 H12.6 A4.6 4.6 0 0 1 8 39 V19 C2 15 4 5 12 5 Z"/>
    <path d="M12 5 H36 C44 5 46 15 40 19 V39 A4.6 4.6 0 0 1 35.4 43.6 H12.6 A4.6 4.6 0 0 1 8 39 V19 C2 15 4 5 12 5 Z"/>
    <path class="ko" d="M15 36.14 Q15 37.84 16.7 37.84 L21.3 37.84 Q23 37.84 23 36.14 L23 35.86 Q23 34.16 21.3 34.16 L16.7 34.16 Q15 34.16 15 35.86 Z"/>
    </g>
    <g data-part="butter">
    <path class="gap" d="M20.71 13.33 L29.38 14.86 A2.6 2.6 10 0 1 31.48 17.87 L30.13 25.55 A2.6 2.6 10 0 1 27.12 27.66 L18.45 26.13 A2.6 2.6 10 0 1 16.34 23.12 L17.7 15.44 A2.6 2.6 10 0 1 20.71 13.33 Z"/>
    <path d="M20.71 13.33 L29.38 14.86 A2.6 2.6 10 0 1 31.48 17.87 L30.13 25.55 A2.6 2.6 10 0 1 27.12 27.66 L18.45 26.13 A2.6 2.6 10 0 1 16.34 23.12 L17.7 15.44 A2.6 2.6 10 0 1 20.71 13.33 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="bread">
    <path class="s" d="M12 5 H36 C44 5 46 15 40 19 V39 A4.6 4.6 0 0 1 35.4 43.6 H12.6 A4.6 4.6 0 0 1 8 39 V19 C2 15 4 5 12 5 Z"/>
    <path d="M15 36 L23 36"/>
    </g>
    <g data-part="butter">
    <path class="s ac" d="M20.71 13.33 L29.38 14.86 A2.6 2.6 10 0 1 31.48 17.87 L30.13 25.55 A2.6 2.6 10 0 1 27.12 27.66 L18.45 26.13 A2.6 2.6 10 0 1 16.34 23.12 L17.7 15.44 A2.6 2.6 10 0 1 20.71 13.33 Z"/>
    </g>
    </g>`,
  pen: { 0: [45.2, 7.4] },
  parts: { all: null, bread: "all", butter: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2.4, sfx: "crunch" },
  ],
};
