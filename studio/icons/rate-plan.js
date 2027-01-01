// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "rate-plan", label: "Rate plan", group: "Hotel desk", story: "Weekends cost more", color: "#FF5C93", accent: "#FFBE2E",
  body: "ui", size: 0.6,
  glass: { front: ["high"], back: ["page", "pins"], top: ["bars"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M8 7 H36 A5 5 0 0 1 41 12 V39 A5 5 0 0 1 36 44 H8 A5 5 0 0 1 3 39 V12 A5 5 0 0 1 8 7 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M8 7 H36 A5 5 0 0 1 41 12 V39 A5 5 0 0 1 36 44 H8 A5 5 0 0 1 3 39 V12 A5 5 0 0 1 8 7 Z" fill="#FF5C93"/>
    <path d="M4.4 17 L39.6 17" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="pins">
    <path class="sh" d="M10.9 4 A2.1 2.1 0 0 1 15.1 4 L15.1 10 A2.1 2.1 0 0 1 10.9 10 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M10.9 4 A2.1 2.1 0 0 1 15.1 4 L15.1 10 A2.1 2.1 0 0 1 10.9 10 Z" fill="#26315C"/>
    <path class="sh" d="M28.9 4 A2.1 2.1 0 0 1 33.1 4 L33.1 10 A2.1 2.1 0 0 1 28.9 10 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M28.9 4 A2.1 2.1 0 0 1 33.1 4 L33.1 10 A2.1 2.1 0 0 1 28.9 10 Z" fill="#26315C"/>
    </g>
    <g data-part="bars">
    <path class="sh" d="M9.8 34 A2.2 2.2 0 0 1 14.2 34 L14.2 37 A2.2 2.2 0 0 1 9.8 37 Z" fill="#c110NaN" transform="translate(0 1.6)"/>
    <path d="M9.8 34 A2.2 2.2 0 0 1 14.2 34 L14.2 37 A2.2 2.2 0 0 1 9.8 37 Z" fill="#fff"/>
    <path class="sh" d="M18.4 29 A2.2 2.2 0 0 1 22.8 29 L22.8 37 A2.2 2.2 0 0 1 18.4 37 Z" fill="#c110NaN" transform="translate(0 1.6)"/>
    <path d="M18.4 29 A2.2 2.2 0 0 1 22.8 29 L22.8 37 A2.2 2.2 0 0 1 18.4 37 Z" fill="#fff"/>
    </g>
    <g data-part="high">
    <path class="sh" d="M25.2 34 A10.4 10.4 0 1 0 46 34 A10.4 10.4 0 1 0 25.2 34 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M25.2 34 A10.4 10.4 0 1 0 46 34 A10.4 10.4 0 1 0 25.2 34 Z" fill="#FFBE2E"/>
    <path d="M38.52 30.9 L33.88 30.22 L33.02 33.14 L38.18 34.86 L37.32 37.96 L32.68 37.1 M35.6 28.32 L35.6 39.68" fill="none" stroke="#fff" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="page">
    <path class="gap" d="M8 7 H36 A5 5 0 0 1 41 12 V39 A5 5 0 0 1 36 44 H8 A5 5 0 0 1 3 39 V12 A5 5 0 0 1 8 7 Z"/>
    <path d="M8 7 H36 A5 5 0 0 1 41 12 V39 A5 5 0 0 1 36 44 H8 A5 5 0 0 1 3 39 V12 A5 5 0 0 1 8 7 Z"/>
    <path class="ko" d="M4.4 17.11 Q4.4 18.51 5.8 18.51 L38.2 18.51 Q39.6 18.51 39.6 17.11 L39.6 16.89 Q39.6 15.49 38.2 15.49 L5.8 15.49 Q4.4 15.49 4.4 16.89 Z"/>
    </g>
    <g data-part="pins">
    <path class="gap" d="M10.9 4 A2.1 2.1 0 0 1 15.1 4 L15.1 10 A2.1 2.1 0 0 1 10.9 10 Z"/>
    <path d="M10.9 4 A2.1 2.1 0 0 1 15.1 4 L15.1 10 A2.1 2.1 0 0 1 10.9 10 Z"/>
    <path class="gap" d="M28.9 4 A2.1 2.1 0 0 1 33.1 4 L33.1 10 A2.1 2.1 0 0 1 28.9 10 Z"/>
    <path d="M28.9 4 A2.1 2.1 0 0 1 33.1 4 L33.1 10 A2.1 2.1 0 0 1 28.9 10 Z"/>
    </g>
    <g data-part="bars">
    <path class="gap" d="M9.8 34 A2.2 2.2 0 0 1 14.2 34 L14.2 37 A2.2 2.2 0 0 1 9.8 37 Z"/>
    <path d="M9.8 34 A2.2 2.2 0 0 1 14.2 34 L14.2 37 A2.2 2.2 0 0 1 9.8 37 Z"/>
    <path class="gap" d="M18.4 29 A2.2 2.2 0 0 1 22.8 29 L22.8 37 A2.2 2.2 0 0 1 18.4 37 Z"/>
    <path d="M18.4 29 A2.2 2.2 0 0 1 22.8 29 L22.8 37 A2.2 2.2 0 0 1 18.4 37 Z"/>
    </g>
    <g data-part="high">
    <path class="gap" d="M25.2 34 A10.4 10.4 0 1 0 46 34 A10.4 10.4 0 1 0 25.2 34 Z"/>
    <path d="M25.2 34 A10.4 10.4 0 1 0 46 34 A10.4 10.4 0 1 0 25.2 34 Z"/>
    <path class="ko" d="M38.54 30.8 Q38.74 29.46 37.4 29.26 L33.63 28.71 Q32.84 28.59 32.61 29.36 L31.45 33.31 Q31.22 34.08 31.98 34.33 L36.17 35.73 Q36.4 35.8 36.34 36.04 L36.34 36.04 Q36.27 36.28 36.03 36.23 L34.27 35.91 Q32.94 35.66 32.7 36.99 L32.66 37.2 Q32.41 38.53 33.74 38.78 L37.58 39.49 Q38.37 39.63 38.58 38.86 L39.74 34.69 Q39.96 33.92 39.2 33.66 L34.99 32.26 Q34.82 32.2 34.87 32.02 L34.87 32.02 Q34.92 31.84 35.11 31.87 L36.97 32.15 Q38.31 32.35 38.51 31.01 Z"/>
    <path class="ko" d="M35.49 28.32 Q34.14 28.32 34.14 29.67 L34.14 38.33 Q34.14 39.68 35.49 39.68 L35.71 39.68 Q37.06 39.68 37.06 38.33 L37.06 29.67 Q37.06 28.32 35.71 28.32 Z"/>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M8 7 H36 A5 5 0 0 1 41 12 V39 A5 5 0 0 1 36 44 H8 A5 5 0 0 1 3 39 V12 A5 5 0 0 1 8 7 Z"/>
    <path d="M4.4 17 L39.6 17"/>
    </g>
    <g data-part="pins">
    <path class="s ac" d="M10.9 4 A2.1 2.1 0 0 1 15.1 4 L15.1 10 A2.1 2.1 0 0 1 10.9 10 Z"/>
    <path class="s ac" d="M28.9 4 A2.1 2.1 0 0 1 33.1 4 L33.1 10 A2.1 2.1 0 0 1 28.9 10 Z"/>
    </g>
    <g data-part="bars">
    <path class="s ac" d="M9.8 34 A2.2 2.2 0 0 1 14.2 34 L14.2 37 A2.2 2.2 0 0 1 9.8 37 Z"/>
    <path class="s ac" d="M18.4 29 A2.2 2.2 0 0 1 22.8 29 L22.8 37 A2.2 2.2 0 0 1 18.4 37 Z"/>
    </g>
    <g data-part="high">
    <path class="s ac" d="M25.2 34 A10.4 10.4 0 1 0 46 34 A10.4 10.4 0 1 0 25.2 34 Z"/>
    <path d="M38.52 30.9 L33.88 30.22 L33.02 33.14 L38.18 34.86 L37.32 37.96 L32.68 37.1 M35.6 28.32 L35.6 39.68"/>
    </g>`,
  pen: { 0: [10.4, 7.4], 2: "M13 3.4 L13 10.6", 3: "M31 3.4 L31 10.6", 4: "M12 33.3 L12 37.7", 5: "M20.6 28.3 L20.6 37.7" },
  parts: { page: null, pins: null, bars: null, high: null },
  motion: [
    { verb: "pop", part: "high", scale: 1.14, sfx: "coin" },
  ],
};
