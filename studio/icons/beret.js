// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "beret", label: "Beret", group: "Jewelry & extras", story: "Tilted just so", color: "#FF5263", accent: "#26315C",
  body: "cloth", size: 0.2,
  glass: { front: ["hat"], back: ["stem", "band"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="stem">
    <path class="sh" d="M23.82 4.69 A2.2 2.2 0 0 1 28.18 5.31 L27.18 12.31 A2.2 2.2 0 0 1 22.82 11.69 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M23.82 4.69 A2.2 2.2 0 0 1 28.18 5.31 L27.18 12.31 A2.2 2.2 0 0 1 22.82 11.69 Z" fill="#26315C"/>
    </g>
    <g data-part="band">
    <path class="sh" d="M12 31 H33 A3 3 0 0 1 36 34 V36 A3 3 0 0 1 33 39 H12 A3 3 0 0 1 9 36 V34 A3 3 0 0 1 12 31 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M12 31 H33 A3 3 0 0 1 36 34 V36 A3 3 0 0 1 33 39 H12 A3 3 0 0 1 9 36 V34 A3 3 0 0 1 12 31 Z" fill="#26315C"/>
    </g>
    <g data-part="hat">
    <path class="sh" d="M8 33 C1 26 4 13 20 10 C35 7 47 15 45 24 C44 30 39 33 35 33 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M8 33 C1 26 4 13 20 10 C35 7 47 15 45 24 C44 30 39 33 35 33 Z" fill="#FF5263"/>
    <path d="M10.44 20.64 L10.96 19.1 L11.66 17.64 L12.54 16.28 L13.58 15.04 L14.77 13.94 L16.08 12.99 L17.51 12.22" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="stem">
    <path class="gap" d="M23.82 4.69 A2.2 2.2 0 0 1 28.18 5.31 L27.18 12.31 A2.2 2.2 0 0 1 22.82 11.69 Z"/>
    <path d="M23.82 4.69 A2.2 2.2 0 0 1 28.18 5.31 L27.18 12.31 A2.2 2.2 0 0 1 22.82 11.69 Z"/>
    </g>
    <g data-part="band">
    <path class="gap" d="M12 31 H33 A3 3 0 0 1 36 34 V36 A3 3 0 0 1 33 39 H12 A3 3 0 0 1 9 36 V34 A3 3 0 0 1 12 31 Z"/>
    <path d="M12 31 H33 A3 3 0 0 1 36 34 V36 A3 3 0 0 1 33 39 H12 A3 3 0 0 1 9 36 V34 A3 3 0 0 1 12 31 Z"/>
    </g>
    <g data-part="hat">
    <path class="gap" d="M8 33 C1 26 4 13 20 10 C35 7 47 15 45 24 C44 30 39 33 35 33 Z"/>
    <path d="M8 33 C1 26 4 13 20 10 C35 7 47 15 45 24 C44 30 39 33 35 33 Z"/>
    <path class="ko" d="M11.26 20.91 Q11.98 21.15 12.22 20.43 L12.24 20.38 Q12.46 19.71 12.77 19.07 L12.77 19.07 Q13.08 18.43 13.46 17.84 L13.46 17.84 Q13.85 17.24 14.3 16.7 L14.3 16.7 Q14.76 16.16 15.28 15.68 L15.28 15.68 Q15.8 15.19 16.37 14.78 L16.37 14.78 Q16.95 14.37 17.57 14.03 L17.61 14 Q18.28 13.64 17.92 12.97 L17.14 11.55 Q16.73 10.8 15.98 11.21 L15.92 11.24 Q15.22 11.62 14.57 12.09 L14.39 12.21 Q13.74 12.68 13.15 13.23 L12.99 13.38 Q12.41 13.92 11.89 14.53 L11.75 14.7 Q11.23 15.32 10.8 15.99 L10.68 16.17 Q10.25 16.85 9.9 17.57 L9.8 17.77 Q9.46 18.49 9.2 19.25 L9.18 19.3 Q8.91 20.12 9.72 20.39 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="stem">
    <path class="s ac" d="M23.82 4.69 A2.2 2.2 0 0 1 28.18 5.31 L27.18 12.31 A2.2 2.2 0 0 1 22.82 11.69 Z"/>
    </g>
    <g data-part="band">
    <path class="s ac" d="M12 31 H33 A3 3 0 0 1 36 34 V36 A3 3 0 0 1 33 39 H12 A3 3 0 0 1 9 36 V34 A3 3 0 0 1 12 31 Z"/>
    </g>
    <g data-part="hat">
    <path class="s" d="M8 33 C1 26 4 13 20 10 C35 7 47 15 45 24 C44 30 39 33 35 33 Z"/>
    <path d="M10.44 20.64 L10.96 19.1 L11.66 17.64 L12.54 16.28 L13.58 15.04 L14.77 13.94 L16.08 12.99 L17.51 12.22"/>
    </g>
    </g>`,
  pen: { 0: "M26.1 4.31 L24.9 12.69", 2: [51.2, 7.4] },
  parts: { all: null, stem: "all", band: "all", hat: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [22, 38], amp: 8, cycles: 2, tone: "none", sfx: "rustle" },
  ],
};
