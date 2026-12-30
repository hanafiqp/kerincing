// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "leopard", label: "Leopard", group: "Wild animals", story: "Spots flicker", color: "#FFBE2E", accent: "#D98A1E",
  body: "creature", size: 2,
  glass: { front: ["head"], back: ["ears"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ears">
    <path class="sh" d="M3.6 11 A6.4 6.4 0 1 0 16.4 11 A6.4 6.4 0 1 0 3.6 11 Z" fill="#a56b23" transform="translate(0 1.6)"/>
    <path d="M3.6 11 A6.4 6.4 0 1 0 16.4 11 A6.4 6.4 0 1 0 3.6 11 Z" fill="#D98A1E"/>
    <path class="sh" d="M31.6 11 A6.4 6.4 0 1 0 44.4 11 A6.4 6.4 0 1 0 31.6 11 Z" fill="#a56b23" transform="translate(0 1.6)"/>
    <path d="M31.6 11 A6.4 6.4 0 1 0 44.4 11 A6.4 6.4 0 1 0 31.6 11 Z" fill="#D98A1E"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M6 26 A18 18 0 1 0 42 26 A18 18 0 1 0 6 26 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M6 26 A18 18 0 1 0 42 26 A18 18 0 1 0 6 26 Z" fill="#FFBE2E"/>
    <path d="M21 36.6 L24 34 L27 36.6" fill="none" stroke="#26315C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="16.6" cy="24" r="2.1" fill="#26315C"/>
    <circle cx="31.4" cy="24" r="2.1" fill="#26315C"/>
    <circle cx="24" cy="31.4" r="2.5" fill="#26315C"/>
    <circle cx="24" cy="13.4" r="2" fill="#26315C"/>
    <circle cx="17" cy="15" r="1.8" fill="#26315C"/>
    <circle cx="31" cy="15" r="1.8" fill="#26315C"/>
    <circle cx="10.4" cy="23" r="1.7" fill="#26315C"/>
    <circle cx="37.6" cy="23" r="1.7" fill="#26315C"/>
    <circle cx="11.4" cy="32" r="1.8" fill="#26315C"/>
    <circle cx="36.6" cy="32" r="1.8" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ears">
    <path class="gap" d="M3.6 11 A6.4 6.4 0 1 0 16.4 11 A6.4 6.4 0 1 0 3.6 11 Z"/>
    <path d="M3.6 11 A6.4 6.4 0 1 0 16.4 11 A6.4 6.4 0 1 0 3.6 11 Z"/>
    <path class="gap" d="M31.6 11 A6.4 6.4 0 1 0 44.4 11 A6.4 6.4 0 1 0 31.6 11 Z"/>
    <path d="M31.6 11 A6.4 6.4 0 1 0 44.4 11 A6.4 6.4 0 1 0 31.6 11 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M6 26 A18 18 0 1 0 42 26 A18 18 0 1 0 6 26 Z"/>
    <path d="M6 26 A18 18 0 1 0 42 26 A18 18 0 1 0 6 26 Z"/>
    <path class="ko" d="M21.07 36.68 Q21.92 37.66 22.9 36.81 L23.4 36.38 Q24 35.86 24.6 36.38 L25.1 36.81 Q26.08 37.66 26.93 36.68 L27.07 36.52 Q27.92 35.54 26.94 34.69 L24.6 32.67 Q24 32.14 23.4 32.67 L21.06 34.69 Q20.08 35.54 20.93 36.52 Z"/>
    <circle class="ko" cx="16.6" cy="24" r="2.1"/>
    <circle class="ko" cx="31.4" cy="24" r="2.1"/>
    <circle class="ko" cx="24" cy="31.4" r="2.5"/>
    <circle class="ko" cx="24" cy="13.4" r="2"/>
    <circle class="ko" cx="17" cy="15" r="1.8"/>
    <circle class="ko" cx="31" cy="15" r="1.8"/>
    <circle class="ko" cx="10.4" cy="23" r="1.7"/>
    <circle class="ko" cx="37.6" cy="23" r="1.7"/>
    <circle class="ko" cx="11.4" cy="32" r="1.8"/>
    <circle class="ko" cx="36.6" cy="32" r="1.8"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ears">
    <path class="s ac" d="M3.6 11 A6.4 6.4 0 1 0 16.4 11 A6.4 6.4 0 1 0 3.6 11 Z"/>
    <path class="s ac" d="M31.6 11 A6.4 6.4 0 1 0 44.4 11 A6.4 6.4 0 1 0 31.6 11 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M6 26 A18 18 0 1 0 42 26 A18 18 0 1 0 6 26 Z"/>
    <path d="M21 36.6 L24 34 L27 36.6"/>
    <circle class="dot" cx="16.6" cy="24" r="1.78"/>
    <circle class="dot" cx="31.4" cy="24" r="1.78"/>
    <circle class="dot" cx="24" cy="31.4" r="2.13"/>
    <circle class="dot" cx="24" cy="13.4" r="1.7"/>
    <circle class="dot" cx="17" cy="15" r="1.53"/>
    <circle class="dot" cx="31" cy="15" r="1.53"/>
    <circle class="dot" cx="10.4" cy="23" r="1.44"/>
    <circle class="dot" cx="37.6" cy="23" r="1.44"/>
    <circle class="dot" cx="11.4" cy="32" r="1.53"/>
    <circle class="dot" cx="36.6" cy="32" r="1.53"/>
    </g>
    </g>`,
  pen: { 2: [32.6, 7.4] },
  parts: { all: null, ears: "all", head: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, -3], hold: 50, sfx: "rasp" },
  ],
};
