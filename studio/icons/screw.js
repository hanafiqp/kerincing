// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "screw", label: "Screw", group: "Tools", story: "Turns itself in", color: "#7C8DB5",
  body: "metal", size: 0.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="screw">
    <path class="sh" d="M37.18 7.14 C43.48 12.06 45.01 17.57 41.32 22.3 L35.33 17.62 L21.78 34.96 L11.07 40.55 L13.9 28.8 L27.45 11.47 L21.46 6.79 C25.15 2.06 30.87 2.21 37.18 7.14 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M37.18 7.14 C43.48 12.06 45.01 17.57 41.32 22.3 L35.33 17.62 L21.78 34.96 L11.07 40.55 L13.9 28.8 L27.45 11.47 L21.46 6.79 C25.15 2.06 30.87 2.21 37.18 7.14 Z" fill="#7C8DB5"/>
    <path d="M22.08 19.96 L30.85 21.73 M17.77 25.48 L26.54 27.25 M14.14 30.77 L21.75 32.4" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="screw">
    <path class="gap" d="M37.18 7.14 C43.48 12.06 45.01 17.57 41.32 22.3 L35.33 17.62 L21.78 34.96 L11.07 40.55 L13.9 28.8 L27.45 11.47 L21.46 6.79 C25.15 2.06 30.87 2.21 37.18 7.14 Z"/>
    <path d="M37.18 7.14 C43.48 12.06 45.01 17.57 41.32 22.3 L35.33 17.62 L21.78 34.96 L11.07 40.55 L13.9 28.8 L27.45 11.47 L21.46 6.79 C25.15 2.06 30.87 2.21 37.18 7.14 Z"/>
    <path class="ko" d="M22.06 20.06 Q21.8 21.34 23.08 21.6 L29.29 22.85 Q30.57 23.11 30.83 21.84 L30.87 21.63 Q31.12 20.36 29.85 20.1 L23.63 18.84 Q22.36 18.59 22.1 19.86 Z"/>
    <path class="ko" d="M17.75 25.58 Q17.49 26.85 18.77 27.11 L24.98 28.37 Q26.26 28.63 26.52 27.35 L26.56 27.15 Q26.81 25.87 25.54 25.62 L19.32 24.36 Q18.05 24.1 17.79 25.38 Z"/>
    <path class="ko" d="M14.12 30.87 Q13.85 32.14 15.12 32.41 L20.19 33.5 Q21.46 33.77 21.73 32.5 L21.78 32.3 Q22.05 31.02 20.78 30.75 L15.71 29.67 Q14.44 29.39 14.17 30.67 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="screw">
    <path class="s" d="M37.18 7.14 C43.48 12.06 45.01 17.57 41.32 22.3 L35.33 17.62 L21.78 34.96 L11.07 40.55 L13.9 28.8 L27.45 11.47 L21.46 6.79 C25.15 2.06 30.87 2.21 37.18 7.14 Z"/>
    <path d="M22.08 19.96 L30.85 21.73 M17.77 25.48 L26.54 27.25 M14.14 30.77 L21.75 32.4"/>
    </g>
    </g>`,
  pen: { 0: [0.8, 7.4] },
  parts: { all: null, screw: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], style: "rattle", amp: 8, cycles: 3, tone: "none", sfx: "cog" },
  ],
};
