// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tram-stop", label: "Tram stop", group: "Street", story: "Next one in two minutes", color: "#FF8A3D", accent: "#4A90FF",
  body: "metal", size: 3,
  glass: { front: ["tram"], back: ["pole", "sign"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="pole">
    <path class="sh" d="M9.7 6 A2.3 2.3 0 0 1 14.3 6 L14.3 44 A2.3 2.3 0 0 1 9.7 44 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M9.7 6 A2.3 2.3 0 0 1 14.3 6 L14.3 44 A2.3 2.3 0 0 1 9.7 44 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="sign">
    <path class="sh" d="M4 11 A8 8 0 1 0 20 11 A8 8 0 1 0 4 11 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M4 11 A8 8 0 1 0 20 11 A8 8 0 1 0 4 11 Z" fill="#4A90FF"/>
    <circle cx="12" cy="11" r="2.8" fill="#fff"/>
    </g>
    <g data-part="tram">
    <path class="sh" d="M27.6 14 H39.4 A4.6 4.6 0 0 1 44 18.6 V35.4 A4.6 4.6 0 0 1 39.4 40 H27.6 A4.6 4.6 0 0 1 23 35.4 V18.6 A4.6 4.6 0 0 1 27.6 14 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M27.6 14 H39.4 A4.6 4.6 0 0 1 44 18.6 V35.4 A4.6 4.6 0 0 1 39.4 40 H27.6 A4.6 4.6 0 0 1 23 35.4 V18.6 A4.6 4.6 0 0 1 27.6 14 Z" fill="#FF8A3D"/>
    <path d="M28 19 H39 A1.6 1.6 0 0 1 40.6 20.6 V26.4 A1.6 1.6 0 0 1 39 28 H28 A1.6 1.6 0 0 1 26.4 26.4 V20.6 A1.6 1.6 0 0 1 28 19 Z" fill="#ffe5d4"/>
    <circle cx="28" cy="34" r="1.7" fill="#fff"/>
    <circle cx="39" cy="34" r="1.7" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="pole">
    <path class="gap" d="M9.7 6 A2.3 2.3 0 0 1 14.3 6 L14.3 44 A2.3 2.3 0 0 1 9.7 44 Z"/>
    <path d="M9.7 6 A2.3 2.3 0 0 1 14.3 6 L14.3 44 A2.3 2.3 0 0 1 9.7 44 Z"/>
    </g>
    <g data-part="sign">
    <path class="gap" d="M4 11 A8 8 0 1 0 20 11 A8 8 0 1 0 4 11 Z"/>
    <path d="M4 11 A8 8 0 1 0 20 11 A8 8 0 1 0 4 11 Z"/>
    <circle class="ko" cx="12" cy="11" r="2.8"/>
    </g>
    <g data-part="tram">
    <path class="gap" d="M27.6 14 H39.4 A4.6 4.6 0 0 1 44 18.6 V35.4 A4.6 4.6 0 0 1 39.4 40 H27.6 A4.6 4.6 0 0 1 23 35.4 V18.6 A4.6 4.6 0 0 1 27.6 14 Z"/>
    <path d="M27.6 14 H39.4 A4.6 4.6 0 0 1 44 18.6 V35.4 A4.6 4.6 0 0 1 39.4 40 H27.6 A4.6 4.6 0 0 1 23 35.4 V18.6 A4.6 4.6 0 0 1 27.6 14 Z"/>
    <path class="ko" d="M28 19 H39 A1.6 1.6 0 0 1 40.6 20.6 V26.4 A1.6 1.6 0 0 1 39 28 H28 A1.6 1.6 0 0 1 26.4 26.4 V20.6 A1.6 1.6 0 0 1 28 19 Z"/>
    <circle class="ko" cx="28" cy="34" r="1.7"/>
    <circle class="ko" cx="39" cy="34" r="1.7"/>
    </g>`,
  line: `
    <g data-part="pole">
    <path class="s ac" d="M9.7 6 A2.3 2.3 0 0 1 14.3 6 L14.3 44 A2.3 2.3 0 0 1 9.7 44 Z"/>
    </g>
    <g data-part="sign">
    <path class="s ac" d="M4 11 A8 8 0 1 0 20 11 A8 8 0 1 0 4 11 Z"/>
    <circle class="dot" cx="12" cy="11" r="2.38"/>
    </g>
    <g data-part="tram">
    <path class="s" d="M27.6 14 H39.4 A4.6 4.6 0 0 1 44 18.6 V35.4 A4.6 4.6 0 0 1 39.4 40 H27.6 A4.6 4.6 0 0 1 23 35.4 V18.6 A4.6 4.6 0 0 1 27.6 14 Z"/>
    <path class="s lt" d="M28 19 H39 A1.6 1.6 0 0 1 40.6 20.6 V26.4 A1.6 1.6 0 0 1 39 28 H28 A1.6 1.6 0 0 1 26.4 26.4 V20.6 A1.6 1.6 0 0 1 28 19 Z"/>
    <circle class="dot" cx="28" cy="34" r="1.44"/>
    <circle class="dot" cx="39" cy="34" r="1.44"/>
    </g>`,
  pen: { 0: "M12 5.2 L12 44.8", 1: [26.6, 6.2], 3: [20.6, 6.3] },
  parts: { pole: null, sign: null, tram: null },
  motion: [
    { verb: "slide", part: "tram", by: [-3, 0], hold: 50, sfx: "tram-bell" },
  ],
};
