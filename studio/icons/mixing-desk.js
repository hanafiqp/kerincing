// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mixing-desk", label: "Mixing desk", group: "Music", story: "Slides the faders", color: "#8B5CF6", accent: "#FFBE2E",
  body: "plastic", size: 1.4,
  glass: { front: ["desk"], back: ["faders"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="desk">
    <path class="sh" d="M8.6 6 H39.4 A5 5 0 0 1 44.4 11 V37 A5 5 0 0 1 39.4 42 H8.6 A5 5 0 0 1 3.6 37 V11 A5 5 0 0 1 8.6 6 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M8.6 6 H39.4 A5 5 0 0 1 44.4 11 V37 A5 5 0 0 1 39.4 42 H8.6 A5 5 0 0 1 3.6 37 V11 A5 5 0 0 1 8.6 6 Z" fill="#8B5CF6"/>
    <path d="M13 12 L13 36 M24 12 L24 36 M35 12 L35 36" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="faders">
    <path class="sh" d="M10.4 16 H15.6 A2 2 0 0 1 17.6 18 V20 A2 2 0 0 1 15.6 22 H10.4 A2 2 0 0 1 8.4 20 V18 A2 2 0 0 1 10.4 16 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M10.4 16 H15.6 A2 2 0 0 1 17.6 18 V20 A2 2 0 0 1 15.6 22 H10.4 A2 2 0 0 1 8.4 20 V18 A2 2 0 0 1 10.4 16 Z" fill="#FFBE2E"/>
    <path class="sh" d="M21.4 26 H26.6 A2 2 0 0 1 28.6 28 V30 A2 2 0 0 1 26.6 32 H21.4 A2 2 0 0 1 19.4 30 V28 A2 2 0 0 1 21.4 26 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M21.4 26 H26.6 A2 2 0 0 1 28.6 28 V30 A2 2 0 0 1 26.6 32 H21.4 A2 2 0 0 1 19.4 30 V28 A2 2 0 0 1 21.4 26 Z" fill="#FFBE2E"/>
    <path class="sh" d="M32.4 19 H37.6 A2 2 0 0 1 39.6 21 V23 A2 2 0 0 1 37.6 25 H32.4 A2 2 0 0 1 30.4 23 V21 A2 2 0 0 1 32.4 19 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M32.4 19 H37.6 A2 2 0 0 1 39.6 21 V23 A2 2 0 0 1 37.6 25 H32.4 A2 2 0 0 1 30.4 23 V21 A2 2 0 0 1 32.4 19 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="desk">
    <path class="gap" d="M8.6 6 H39.4 A5 5 0 0 1 44.4 11 V37 A5 5 0 0 1 39.4 42 H8.6 A5 5 0 0 1 3.6 37 V11 A5 5 0 0 1 8.6 6 Z"/>
    <path d="M8.6 6 H39.4 A5 5 0 0 1 44.4 11 V37 A5 5 0 0 1 39.4 42 H8.6 A5 5 0 0 1 3.6 37 V11 A5 5 0 0 1 8.6 6 Z"/>
    <path class="ko" d="M12.88 12 Q11.38 12 11.38 13.5 L11.38 34.5 Q11.38 36 12.88 36 L13.12 36 Q14.62 36 14.62 34.5 L14.62 13.5 Q14.62 12 13.12 12 Z"/>
    <path class="ko" d="M23.88 12 Q22.38 12 22.38 13.5 L22.38 34.5 Q22.38 36 23.88 36 L24.12 36 Q25.62 36 25.62 34.5 L25.62 13.5 Q25.62 12 24.12 12 Z"/>
    <path class="ko" d="M34.88 12 Q33.38 12 33.38 13.5 L33.38 34.5 Q33.38 36 34.88 36 L35.12 36 Q36.62 36 36.62 34.5 L36.62 13.5 Q36.62 12 35.12 12 Z"/>
    </g>
    <g data-part="faders">
    <path class="gap" d="M10.4 16 H15.6 A2 2 0 0 1 17.6 18 V20 A2 2 0 0 1 15.6 22 H10.4 A2 2 0 0 1 8.4 20 V18 A2 2 0 0 1 10.4 16 Z"/>
    <path d="M10.4 16 H15.6 A2 2 0 0 1 17.6 18 V20 A2 2 0 0 1 15.6 22 H10.4 A2 2 0 0 1 8.4 20 V18 A2 2 0 0 1 10.4 16 Z"/>
    <path class="gap" d="M21.4 26 H26.6 A2 2 0 0 1 28.6 28 V30 A2 2 0 0 1 26.6 32 H21.4 A2 2 0 0 1 19.4 30 V28 A2 2 0 0 1 21.4 26 Z"/>
    <path d="M21.4 26 H26.6 A2 2 0 0 1 28.6 28 V30 A2 2 0 0 1 26.6 32 H21.4 A2 2 0 0 1 19.4 30 V28 A2 2 0 0 1 21.4 26 Z"/>
    <path class="gap" d="M32.4 19 H37.6 A2 2 0 0 1 39.6 21 V23 A2 2 0 0 1 37.6 25 H32.4 A2 2 0 0 1 30.4 23 V21 A2 2 0 0 1 32.4 19 Z"/>
    <path d="M32.4 19 H37.6 A2 2 0 0 1 39.6 21 V23 A2 2 0 0 1 37.6 25 H32.4 A2 2 0 0 1 30.4 23 V21 A2 2 0 0 1 32.4 19 Z"/>
    </g>`,
  line: `
    <g data-part="desk">
    <path class="s" d="M8.6 6 H39.4 A5 5 0 0 1 44.4 11 V37 A5 5 0 0 1 39.4 42 H8.6 A5 5 0 0 1 3.6 37 V11 A5 5 0 0 1 8.6 6 Z"/>
    <path d="M13 12 L13 36 M24 12 L24 36 M35 12 L35 36"/>
    </g>
    <g data-part="faders">
    <path class="s ac" d="M10.4 16 H15.6 A2 2 0 0 1 17.6 18 V20 A2 2 0 0 1 15.6 22 H10.4 A2 2 0 0 1 8.4 20 V18 A2 2 0 0 1 10.4 16 Z"/>
    <path class="s ac" d="M21.4 26 H26.6 A2 2 0 0 1 28.6 28 V30 A2 2 0 0 1 26.6 32 H21.4 A2 2 0 0 1 19.4 30 V28 A2 2 0 0 1 21.4 26 Z"/>
    <path class="s ac" d="M32.4 19 H37.6 A2 2 0 0 1 39.6 21 V23 A2 2 0 0 1 37.6 25 H32.4 A2 2 0 0 1 30.4 23 V21 A2 2 0 0 1 32.4 19 Z"/>
    </g>`,
  pen: { 0: [40.4, 7.4] },
  parts: { desk: null, faders: null },
  motion: [
    { verb: "slide", part: "faders", by: [0, 4], hold: 120, sfx: "click" },
  ],
};
