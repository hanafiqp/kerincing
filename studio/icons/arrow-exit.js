// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arrow-exit", label: "Arrow exit", group: "Arrows & navigation", story: "Steps outside", color: "#FF5263", accent: "#5B6BD6",
  body: "ui", size: 0.2,
  glass: { front: ["arrow"], back: ["door"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="door">
    <path class="sh" d="M20 6.2 Q20 3.6 17.4 3.6 L6.6 3.6 Q3.6 3.6 3.6 6.6 L3.6 41.4 Q3.6 44.4 6.6 44.4 L17.4 44.4 Q20 44.4 20 41.8 L20 41.4 Q20 38.8 17.4 38.8 L12.2 38.8 Q9.2 38.8 9.2 35.8 L9.2 12.2 Q9.2 9.2 12.2 9.2 L17.4 9.2 Q20 9.2 20 6.6 Z" fill="#4854ab" transform="translate(0 1.6)"/>
    <path d="M20 6.2 Q20 3.6 17.4 3.6 L6.6 3.6 Q3.6 3.6 3.6 6.6 L3.6 41.4 Q3.6 44.4 6.6 44.4 L17.4 44.4 Q20 44.4 20 41.8 L20 41.4 Q20 38.8 17.4 38.8 L12.2 38.8 Q9.2 38.8 9.2 35.8 L9.2 12.2 Q9.2 9.2 12.2 9.2 L17.4 9.2 Q20 9.2 20 6.6 Z" fill="#5B6BD6"/>
    </g>
    <g data-part="arrow">
    <path class="sh" d="M19 27 A3 3 0 0 1 19 21 L36 21 A3 3 0 0 1 36 27 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M19 27 A3 3 0 0 1 19 21 L36 21 A3 3 0 0 1 36 27 Z" fill="#FF5263"/>
    <path class="sh" d="M45.34 23.44 Q46.4 24 45.34 24.56 L31.48 31.9 Q30.42 32.46 30.42 31.26 L30.42 16.74 Q30.42 15.54 31.48 16.1 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M45.34 23.44 Q46.4 24 45.34 24.56 L31.48 31.9 Q30.42 32.46 30.42 31.26 L30.42 16.74 Q30.42 15.54 31.48 16.1 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="door">
    <path class="gap" d="M20 6.2 Q20 3.6 17.4 3.6 L6.6 3.6 Q3.6 3.6 3.6 6.6 L3.6 41.4 Q3.6 44.4 6.6 44.4 L17.4 44.4 Q20 44.4 20 41.8 L20 41.4 Q20 38.8 17.4 38.8 L12.2 38.8 Q9.2 38.8 9.2 35.8 L9.2 12.2 Q9.2 9.2 12.2 9.2 L17.4 9.2 Q20 9.2 20 6.6 Z"/>
    <path d="M20 6.2 Q20 3.6 17.4 3.6 L6.6 3.6 Q3.6 3.6 3.6 6.6 L3.6 41.4 Q3.6 44.4 6.6 44.4 L17.4 44.4 Q20 44.4 20 41.8 L20 41.4 Q20 38.8 17.4 38.8 L12.2 38.8 Q9.2 38.8 9.2 35.8 L9.2 12.2 Q9.2 9.2 12.2 9.2 L17.4 9.2 Q20 9.2 20 6.6 Z"/>
    </g>
    <g data-part="arrow">
    <path class="gap" d="M19 27 A3 3 0 0 1 19 21 L36 21 A3 3 0 0 1 36 27 Z"/>
    <path d="M19 27 A3 3 0 0 1 19 21 L36 21 A3 3 0 0 1 36 27 Z"/>
    <path class="gap" d="M45.34 23.44 Q46.4 24 45.34 24.56 L31.48 31.9 Q30.42 32.46 30.42 31.26 L30.42 16.74 Q30.42 15.54 31.48 16.1 Z"/>
    <path d="M45.34 23.44 Q46.4 24 45.34 24.56 L31.48 31.9 Q30.42 32.46 30.42 31.26 L30.42 16.74 Q30.42 15.54 31.48 16.1 Z"/>
    </g>`,
  line: `
    <g data-part="door">
    <path class="s ac" d="M20 6.2 Q20 3.6 17.4 3.6 L6.6 3.6 Q3.6 3.6 3.6 6.6 L3.6 41.4 Q3.6 44.4 6.6 44.4 L17.4 44.4 Q20 44.4 20 41.8 L20 41.4 Q20 38.8 17.4 38.8 L12.2 38.8 Q9.2 38.8 9.2 35.8 L9.2 12.2 Q9.2 9.2 12.2 9.2 L17.4 9.2 Q20 9.2 20 6.6 Z"/>
    </g>
    <g data-part="arrow">
    <path class="s" d="M19 27 A3 3 0 0 1 19 21 L36 21 A3 3 0 0 1 36 27 Z"/>
    <path class="s" d="M45.34 23.44 Q46.4 24 45.34 24.56 L31.48 31.9 Q30.42 32.46 30.42 31.26 L30.42 16.74 Q30.42 15.54 31.48 16.1 Z"/>
    </g>`,
  parts: { door: null, arrow: null },
  motion: [
    { verb: "slide", part: "arrow", by: [4, 0], hold: 50, material: "drawer", sfx: "glide" },
  ],
};
