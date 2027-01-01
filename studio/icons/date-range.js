// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "date-range", label: "Date range", group: "UI parts", story: "From Friday to Sunday", color: "#FF5C93", accent: "#FFBE2E",
  body: "ui", size: 0.5,
  glass: { front: ["range"], back: ["page", "pins"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M8.4 7 H39.6 A5.4 5.4 0 0 1 45 12.4 V39.6 A5.4 5.4 0 0 1 39.6 45 H8.4 A5.4 5.4 0 0 1 3 39.6 V12.4 A5.4 5.4 0 0 1 8.4 7 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M8.4 7 H39.6 A5.4 5.4 0 0 1 45 12.4 V39.6 A5.4 5.4 0 0 1 39.6 45 H8.4 A5.4 5.4 0 0 1 3 39.6 V12.4 A5.4 5.4 0 0 1 8.4 7 Z" fill="#FF5C93"/>
    <path d="M4.4 17 L43.6 17" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="pins">
    <path class="sh" d="M11.8 4 A2.2 2.2 0 0 1 16.2 4 L16.2 10 A2.2 2.2 0 0 1 11.8 10 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M11.8 4 A2.2 2.2 0 0 1 16.2 4 L16.2 10 A2.2 2.2 0 0 1 11.8 10 Z" fill="#26315C"/>
    <path class="sh" d="M31.8 4 A2.2 2.2 0 0 1 36.2 4 L36.2 10 A2.2 2.2 0 0 1 31.8 10 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M31.8 4 A2.2 2.2 0 0 1 36.2 4 L36.2 10 A2.2 2.2 0 0 1 31.8 10 Z" fill="#26315C"/>
    </g>
    <g data-part="range">
    <path class="sh" d="M14.4 24.6 H33.6 A5.4 5.4 0 0 1 39 30 V31.2 A5.4 5.4 0 0 1 33.6 36.6 H14.4 A5.4 5.4 0 0 1 9 31.2 V30 A5.4 5.4 0 0 1 14.4 24.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M14.4 24.6 H33.6 A5.4 5.4 0 0 1 39 30 V31.2 A5.4 5.4 0 0 1 33.6 36.6 H14.4 A5.4 5.4 0 0 1 9 31.2 V30 A5.4 5.4 0 0 1 14.4 24.6 Z" fill="#FFBE2E"/>
    <circle cx="15" cy="30.6" r="2.7" fill="#26315C"/>
    <circle cx="33" cy="30.6" r="2.7" fill="#26315C"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="page">
    <path class="gap" d="M8.4 7 H39.6 A5.4 5.4 0 0 1 45 12.4 V39.6 A5.4 5.4 0 0 1 39.6 45 H8.4 A5.4 5.4 0 0 1 3 39.6 V12.4 A5.4 5.4 0 0 1 8.4 7 Z"/>
    <path d="M8.4 7 H39.6 A5.4 5.4 0 0 1 45 12.4 V39.6 A5.4 5.4 0 0 1 39.6 45 H8.4 A5.4 5.4 0 0 1 3 39.6 V12.4 A5.4 5.4 0 0 1 8.4 7 Z"/>
    <path class="ko" d="M4.4 17.11 Q4.4 18.51 5.8 18.51 L42.2 18.51 Q43.6 18.51 43.6 17.11 L43.6 16.89 Q43.6 15.49 42.2 15.49 L5.8 15.49 Q4.4 15.49 4.4 16.89 Z"/>
    </g>
    <g data-part="pins">
    <path class="gap" d="M11.8 4 A2.2 2.2 0 0 1 16.2 4 L16.2 10 A2.2 2.2 0 0 1 11.8 10 Z"/>
    <path d="M11.8 4 A2.2 2.2 0 0 1 16.2 4 L16.2 10 A2.2 2.2 0 0 1 11.8 10 Z"/>
    <path class="gap" d="M31.8 4 A2.2 2.2 0 0 1 36.2 4 L36.2 10 A2.2 2.2 0 0 1 31.8 10 Z"/>
    <path d="M31.8 4 A2.2 2.2 0 0 1 36.2 4 L36.2 10 A2.2 2.2 0 0 1 31.8 10 Z"/>
    </g>
    <g data-part="range">
    <path class="gap" d="M14.4 24.6 H33.6 A5.4 5.4 0 0 1 39 30 V31.2 A5.4 5.4 0 0 1 33.6 36.6 H14.4 A5.4 5.4 0 0 1 9 31.2 V30 A5.4 5.4 0 0 1 14.4 24.6 Z"/>
    <path d="M14.4 24.6 H33.6 A5.4 5.4 0 0 1 39 30 V31.2 A5.4 5.4 0 0 1 33.6 36.6 H14.4 A5.4 5.4 0 0 1 9 31.2 V30 A5.4 5.4 0 0 1 14.4 24.6 Z"/>
    <circle class="ko" cx="15" cy="30.6" r="2.7"/>
    <circle class="ko" cx="33" cy="30.6" r="2.7"/>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M8.4 7 H39.6 A5.4 5.4 0 0 1 45 12.4 V39.6 A5.4 5.4 0 0 1 39.6 45 H8.4 A5.4 5.4 0 0 1 3 39.6 V12.4 A5.4 5.4 0 0 1 8.4 7 Z"/>
    <path d="M4.4 17 L43.6 17"/>
    </g>
    <g data-part="pins">
    <path class="s ac" d="M11.8 4 A2.2 2.2 0 0 1 16.2 4 L16.2 10 A2.2 2.2 0 0 1 11.8 10 Z"/>
    <path class="s ac" d="M31.8 4 A2.2 2.2 0 0 1 36.2 4 L36.2 10 A2.2 2.2 0 0 1 31.8 10 Z"/>
    </g>
    <g data-part="range">
    <path class="s ac" d="M14.4 24.6 H33.6 A5.4 5.4 0 0 1 39 30 V31.2 A5.4 5.4 0 0 1 33.6 36.6 H14.4 A5.4 5.4 0 0 1 9 31.2 V30 A5.4 5.4 0 0 1 14.4 24.6 Z"/>
    <circle class="dot" cx="15" cy="30.6" r="2.29"/>
    <circle class="dot" cx="33" cy="30.6" r="2.29"/>
    </g>`,
  pen: { 0: [51.8, 7.4], 2: "M14 3.3 L14 10.7", 3: "M34 3.3 L34 10.7" },
  parts: { page: null, pins: null, range: null },
  motion: [
    { verb: "pop", part: "range", scale: 1.1, sfx: "grow" },
  ],
};
