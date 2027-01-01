// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "gavel-x", label: "Gavel x", group: "Money states", story: "Gavel falls, x shakes no", color: "#C98A3A", accent: "#FF5263", accent2: "#8A5636",
  body: "wood", size: 0.6,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="base0">
    <path class="sh" d="M6.6 37 H27.4 A2.6 2.6 0 0 1 30 39.6 V41.8 A2.6 2.6 0 0 1 27.4 44.4 H6.6 A2.6 2.6 0 0 1 4 41.8 V39.6 A2.6 2.6 0 0 1 6.6 37 Z" fill="#6a4534" transform="translate(0 1.6)"/>
    <path d="M6.6 37 H27.4 A2.6 2.6 0 0 1 30 39.6 V41.8 A2.6 2.6 0 0 1 27.4 44.4 H6.6 A2.6 2.6 0 0 1 4 41.8 V39.6 A2.6 2.6 0 0 1 6.6 37 Z" fill="#8A5636"/>
    </g>
    <g data-part="gavel">
    <path class="sh" d="M9.96 15.66 L25.28 2.8 A3 3 -40 0 1 29.51 3.17 L34.01 8.53 A3 3 -40 0 1 33.64 12.76 L18.32 25.62 A3 3 -40 0 1 14.09 25.25 L9.59 19.88 A3 3 -40 0 1 9.96 15.66 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M9.96 15.66 L25.28 2.8 A3 3 -40 0 1 29.51 3.17 L34.01 8.53 A3 3 -40 0 1 33.64 12.76 L18.32 25.62 A3 3 -40 0 1 14.09 25.25 L9.59 19.88 A3 3 -40 0 1 9.96 15.66 Z" fill="#C98A3A"/>
    <path class="sh" d="M28.03 19.42 A2.5 2.5 40 0 1 31.24 15.59 L45.8 27.8 A2.5 2.5 40 0 1 42.58 31.64 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M28.03 19.42 A2.5 2.5 40 0 1 31.24 15.59 L45.8 27.8 A2.5 2.5 40 0 1 42.58 31.64 Z" fill="#C98A3A"/>
    <path d="M12.9 14.49 L19.97 22.92 M23.63 5.5 L30.7 13.92" fill="none" stroke="#996b37" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FF5263"/>
    <path d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z" fill="#fff"/>
    <path d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="base0">
    <path class="gap" d="M6.6 37 H27.4 A2.6 2.6 0 0 1 30 39.6 V41.8 A2.6 2.6 0 0 1 27.4 44.4 H6.6 A2.6 2.6 0 0 1 4 41.8 V39.6 A2.6 2.6 0 0 1 6.6 37 Z"/>
    <path d="M6.6 37 H27.4 A2.6 2.6 0 0 1 30 39.6 V41.8 A2.6 2.6 0 0 1 27.4 44.4 H6.6 A2.6 2.6 0 0 1 4 41.8 V39.6 A2.6 2.6 0 0 1 6.6 37 Z"/>
    </g>
    <g data-part="gavel">
    <path class="gap" d="M9.96 15.66 L25.28 2.8 A3 3 -40 0 1 29.51 3.17 L34.01 8.53 A3 3 -40 0 1 33.64 12.76 L18.32 25.62 A3 3 -40 0 1 14.09 25.25 L9.59 19.88 A3 3 -40 0 1 9.96 15.66 Z"/>
    <path d="M9.96 15.66 L25.28 2.8 A3 3 -40 0 1 29.51 3.17 L34.01 8.53 A3 3 -40 0 1 33.64 12.76 L18.32 25.62 A3 3 -40 0 1 14.09 25.25 L9.59 19.88 A3 3 -40 0 1 9.96 15.66 Z"/>
    <path class="gap" d="M28.03 19.42 A2.5 2.5 40 0 1 31.24 15.59 L45.8 27.8 A2.5 2.5 40 0 1 42.58 31.64 Z"/>
    <path d="M28.03 19.42 A2.5 2.5 40 0 1 31.24 15.59 L45.8 27.8 A2.5 2.5 40 0 1 42.58 31.64 Z"/>
    <path class="ko" d="M12.82 14.56 Q11.83 15.4 12.66 16.39 L18.06 22.83 Q18.9 23.82 19.9 22.99 L20.05 22.85 Q21.05 22.02 20.21 21.02 L14.82 14.59 Q13.98 13.59 12.98 14.43 Z"/>
    <path class="ko" d="M23.55 5.56 Q22.55 6.4 23.39 7.39 L28.79 13.83 Q29.62 14.82 30.62 13.99 L30.78 13.86 Q31.78 13.02 30.94 12.02 L25.54 5.59 Q24.7 4.59 23.71 5.43 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z"/>
    <path class="ko" d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="base0">
    <path class="s a2" d="M6.6 37 H27.4 A2.6 2.6 0 0 1 30 39.6 V41.8 A2.6 2.6 0 0 1 27.4 44.4 H6.6 A2.6 2.6 0 0 1 4 41.8 V39.6 A2.6 2.6 0 0 1 6.6 37 Z"/>
    </g>
    <g data-part="gavel">
    <path class="s" d="M9.96 15.66 L25.28 2.8 A3 3 -40 0 1 29.51 3.17 L34.01 8.53 A3 3 -40 0 1 33.64 12.76 L18.32 25.62 A3 3 -40 0 1 14.09 25.25 L9.59 19.88 A3 3 -40 0 1 9.96 15.66 Z"/>
    <path class="s" d="M28.03 19.42 A2.5 2.5 40 0 1 31.24 15.59 L45.8 27.8 A2.5 2.5 40 0 1 42.58 31.64 Z"/>
    <path d="M12.9 14.49 L19.97 22.92 M23.63 5.5 L30.7 13.92"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M32.7 31.7 L38.5 37.5 M38.5 31.7 L32.7 37.5"/>
    </g>`,
  pen: { 0: "M5.3 40.7 L28.7 40.7", 1: [26, 6.2], 2: "M28.87 16.86 L44.96 30.36", 4: [1.4, 6.2] },
  parts: { base: null, base0: "base", gavel: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 9, cycles: 1, tone: "none", sfx: "knock", part: "base0" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
