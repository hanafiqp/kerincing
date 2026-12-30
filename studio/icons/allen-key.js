// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "allen-key", label: "Allen key", group: "Tools", story: "Fits every flat pack", color: "#16B8C4",
  body: "metal", size: 0.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="key">
    <path class="sh" d="M11.3 5 Q9.3 5 9.3 7 L9.3 30.53 Q9.3 35.53 12.84 39.07 L13.93 40.16 Q17.47 43.7 22.47 43.7 L41 43.7 Q43 43.7 43 41.7 L43 38.3 Q43 36.3 41 36.3 L23.24 36.3 Q20.53 36.3 18.62 34.38 L18.62 34.38 Q16.7 32.47 16.7 29.76 L16.7 7 Q16.7 5 14.7 5 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M11.3 5 Q9.3 5 9.3 7 L9.3 30.53 Q9.3 35.53 12.84 39.07 L13.93 40.16 Q17.47 43.7 22.47 43.7 L41 43.7 Q43 43.7 43 41.7 L43 38.3 Q43 36.3 41 36.3 L23.24 36.3 Q20.53 36.3 18.62 34.38 L18.62 34.38 Q16.7 32.47 16.7 29.76 L16.7 7 Q16.7 5 14.7 5 Z" fill="#16B8C4"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="key">
    <path class="gap" d="M11.3 5 Q9.3 5 9.3 7 L9.3 30.53 Q9.3 35.53 12.84 39.07 L13.93 40.16 Q17.47 43.7 22.47 43.7 L41 43.7 Q43 43.7 43 41.7 L43 38.3 Q43 36.3 41 36.3 L23.24 36.3 Q20.53 36.3 18.62 34.38 L18.62 34.38 Q16.7 32.47 16.7 29.76 L16.7 7 Q16.7 5 14.7 5 Z"/>
    <path d="M11.3 5 Q9.3 5 9.3 7 L9.3 30.53 Q9.3 35.53 12.84 39.07 L13.93 40.16 Q17.47 43.7 22.47 43.7 L41 43.7 Q43 43.7 43 41.7 L43 38.3 Q43 36.3 41 36.3 L23.24 36.3 Q20.53 36.3 18.62 34.38 L18.62 34.38 Q16.7 32.47 16.7 29.76 L16.7 7 Q16.7 5 14.7 5 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="key">
    <path class="s" d="M11.3 5 Q9.3 5 9.3 7 L9.3 30.53 Q9.3 35.53 12.84 39.07 L13.93 40.16 Q17.47 43.7 22.47 43.7 L41 43.7 Q43 43.7 43 41.7 L43 38.3 Q43 36.3 41 36.3 L23.24 36.3 Q20.53 36.3 18.62 34.38 L18.62 34.38 Q16.7 32.47 16.7 29.76 L16.7 7 Q16.7 5 14.7 5 Z"/>
    </g>
    </g>`,
  pen: { 0: "M13 5 L13 29.76 Q13 34 16 37 Q19 40 23.24 40 L43 40" },
  parts: { all: null, key: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [13, 38], amp: 12, cycles: 1, tone: "none", sfx: "click" },
  ],
};
