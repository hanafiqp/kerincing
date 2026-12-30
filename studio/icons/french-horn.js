// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "french-horn", label: "French horn", group: "Music", story: "Calls across the valley", color: "#F0B53A", accent: "#FF5263",
  body: "metal", size: 1.4,
  glass: { front: ["loop", "bell"], back: ["valve"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="loop">
    <path class="sh" d="M4.4 20 A15.6 15.6 0 1 0 35.6 20 A15.6 15.6 0 1 0 4.4 20 Z M29.6 20 A9.6 9.6 0 1 1 10.4 20 A9.6 9.6 0 1 1 29.6 20 Z" fill="#b68b37" transform="translate(0 1.6)"/>
    <path d="M4.4 20 A15.6 15.6 0 1 0 35.6 20 A15.6 15.6 0 1 0 4.4 20 Z M29.6 20 A9.6 9.6 0 1 1 10.4 20 A9.6 9.6 0 1 1 29.6 20 Z" fill="#F0B53A"/>
    </g>
    <g data-part="bell">
    <path class="sh" d="M29 26 C33 32 38 34 45 34 C44 41 40 45 33 45 C33 38 30 34 24 30.6 Z" fill="#b68b37" transform="translate(0 1.6)"/>
    <path d="M29 26 C33 32 38 34 45 34 C44 41 40 45 33 45 C33 38 30 34 24 30.6 Z" fill="#F0B53A"/>
    </g>
    <g data-part="valve">
    <path class="sh" d="M15.6 20 A4.4 4.4 0 1 0 24.4 20 A4.4 4.4 0 1 0 15.6 20 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M15.6 20 A4.4 4.4 0 1 0 24.4 20 A4.4 4.4 0 1 0 15.6 20 Z" fill="#FF5263"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="loop">
    <path class="gap" d="M4.4 20 A15.6 15.6 0 1 0 35.6 20 A15.6 15.6 0 1 0 4.4 20 Z M29.6 20 A9.6 9.6 0 1 1 10.4 20 A9.6 9.6 0 1 1 29.6 20 Z"/>
    <path d="M4.4 20 A15.6 15.6 0 1 0 35.6 20 A15.6 15.6 0 1 0 4.4 20 Z M29.6 20 A9.6 9.6 0 1 1 10.4 20 A9.6 9.6 0 1 1 29.6 20 Z"/>
    </g>
    <g data-part="bell">
    <path class="gap" d="M29 26 C33 32 38 34 45 34 C44 41 40 45 33 45 C33 38 30 34 24 30.6 Z"/>
    <path d="M29 26 C33 32 38 34 45 34 C44 41 40 45 33 45 C33 38 30 34 24 30.6 Z"/>
    </g>
    <g data-part="valve">
    <path class="gap" d="M15.6 20 A4.4 4.4 0 1 0 24.4 20 A4.4 4.4 0 1 0 15.6 20 Z"/>
    <path d="M15.6 20 A4.4 4.4 0 1 0 24.4 20 A4.4 4.4 0 1 0 15.6 20 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="loop">
    <path class="s" d="M4.4 20 A15.6 15.6 0 1 0 35.6 20 A15.6 15.6 0 1 0 4.4 20 Z M29.6 20 A9.6 9.6 0 1 1 10.4 20 A9.6 9.6 0 1 1 29.6 20 Z"/>
    </g>
    <g data-part="bell">
    <path class="s" d="M29 26 C33 32 38 34 45 34 C44 41 40 45 33 45 C33 38 30 34 24 30.6 Z"/>
    </g>
    <g data-part="valve">
    <path class="s ac" d="M15.6 20 A4.4 4.4 0 1 0 24.4 20 A4.4 4.4 0 1 0 15.6 20 Z"/>
    </g>
    </g>`,
  pen: { 0: [66.8, 5.9, "M32.42 21.63 L32.38 21.92 Q32.21 23.1 31.81 24.23 Q31.41 25.35 30.79 26.37 L30.63 26.63 Q30.02 27.65 29.2 28.52 Q28.39 29.4 27.42 30.09 L27.18 30.27 Q26.21 30.96 25.12 31.45 Q24.04 31.94 22.87 32.21 L22.8 32.23 Q21.71 32.48 20.59 32.54 Q19.48 32.59 18.37 32.44 L18.3 32.43 Q17.11 32.26 15.98 31.88 Q14.85 31.5 13.82 30.9 L13.56 30.75 Q12.53 30.15 11.64 29.35 Q10.75 28.56 10.03 27.61 Q9.31 26.66 8.79 25.59 L8.66 25.32 Q8.14 24.25 7.84 23.09 Q7.55 21.93 7.48 20.74 Q7.41 19.55 7.58 18.37 L7.62 18.08 Q7.79 16.9 8.19 15.77 Q8.59 14.65 9.21 13.63 L9.37 13.37 Q9.98 12.35 10.8 11.48 Q11.61 10.6 12.58 9.91 L12.82 9.73 Q13.79 9.04 14.88 8.55 Q15.96 8.06 17.13 7.79 L17.2 7.77 Q18.29 7.52 19.41 7.46 Q20.52 7.41 21.63 7.56 L21.7 7.57 Q22.89 7.74 24.02 8.12 Q25.15 8.5 26.18 9.1 L26.44 9.25 Q27.47 9.85 28.36 10.65 Q29.25 11.44 29.97 12.39 Q30.69 13.34 31.21 14.41 L31.34 14.68 Q31.86 15.75 32.16 16.91 Q32.45 18.07 32.52 19.26 Q32.59 20.45 32.42 21.63 Z"], 1: [9.2, 5.6] },
  parts: { all: null, loop: "all", bell: "all", valve: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [20, 20], amp: 8, cycles: 2, tone: "none", sfx: "horn" },
  ],
};
