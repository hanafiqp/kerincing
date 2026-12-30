// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "nail", label: "Nail", group: "Tools", story: "Goes in with one hit", color: "#7C8DB5",
  body: "metal", size: 0.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="nail">
    <path class="sh" d="M28.68 1.77 L44.44 14.08 A2 2 38 0 1 44.78 16.89 L43.06 19.09 A2 2 38 0 1 40.25 19.44 L35.53 15.75 L19.76 35.92 L11.07 40.55 L13.46 30.99 L29.22 10.82 L24.49 7.13 A2 2 38 0 1 24.15 4.32 L25.87 2.11 A2 2 38 0 1 28.68 1.77 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M28.68 1.77 L44.44 14.08 A2 2 38 0 1 44.78 16.89 L43.06 19.09 A2 2 38 0 1 40.25 19.44 L35.53 15.75 L19.76 35.92 L11.07 40.55 L13.46 30.99 L29.22 10.82 L24.49 7.13 A2 2 38 0 1 24.15 4.32 L25.87 2.11 A2 2 38 0 1 28.68 1.77 Z" fill="#7C8DB5"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="nail">
    <path class="gap" d="M28.68 1.77 L44.44 14.08 A2 2 38 0 1 44.78 16.89 L43.06 19.09 A2 2 38 0 1 40.25 19.44 L35.53 15.75 L19.76 35.92 L11.07 40.55 L13.46 30.99 L29.22 10.82 L24.49 7.13 A2 2 38 0 1 24.15 4.32 L25.87 2.11 A2 2 38 0 1 28.68 1.77 Z"/>
    <path d="M28.68 1.77 L44.44 14.08 A2 2 38 0 1 44.78 16.89 L43.06 19.09 A2 2 38 0 1 40.25 19.44 L35.53 15.75 L19.76 35.92 L11.07 40.55 L13.46 30.99 L29.22 10.82 L24.49 7.13 A2 2 38 0 1 24.15 4.32 L25.87 2.11 A2 2 38 0 1 28.68 1.77 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="nail">
    <path class="s" d="M28.68 1.77 L44.44 14.08 A2 2 38 0 1 44.78 16.89 L43.06 19.09 A2 2 38 0 1 40.25 19.44 L35.53 15.75 L19.76 35.92 L11.07 40.55 L13.46 30.99 L29.22 10.82 L24.49 7.13 A2 2 38 0 1 24.15 4.32 L25.87 2.11 A2 2 38 0 1 28.68 1.77 Z"/>
    </g>
    </g>`,
  pen: { 0: "M34.47 10.6 L11.93 39.45 M26.06 4.04 L42.87 17.16" },
  parts: { all: null, nail: "all" },
  motion: [
    { verb: "slide", part: "all", by: [-3, 3.8], hold: 20, sfx: "clink" },
  ],
};
