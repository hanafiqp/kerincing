// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chevron-last", label: "Chevron last", group: "Basic arrows", story: "Jumps to the very end", color: "#2F9BFF",
  body: "ui", size: 0.8,
  glass: { front: ["chevron"], back: ["bar"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bar">
    <path class="sh" d="M41 38 Q41 41 38 41 L36 41 Q33 41 33 38 L33 10 Q33 7 36 7 L38 7 Q41 7 41 10 Z" fill="#14958f" transform="translate(0 1.6)"/>
    <path d="M41 38 Q41 41 38 41 L36 41 Q33 41 33 38 L33 10 Q33 7 36 7 L38 7 Q41 7 41 10 Z" fill="#16C2B0"/>
    </g>
    <g data-part="chevron">
    <path class="sh" d="M12.15 40.37 Q14.29 42.17 16.09 40.03 L28.34 25.53 Q29.63 24 28.34 22.47 L16.09 7.97 Q14.29 5.83 12.15 7.63 L9.85 9.57 Q7.71 11.37 9.52 13.51 L17.08 22.47 Q18.37 24 17.08 25.53 L9.52 34.49 Q7.71 36.63 9.85 38.43 Z" fill="#2778c9" transform="translate(0 1.6)"/>
    <path d="M12.15 40.37 Q14.29 42.17 16.09 40.03 L28.34 25.53 Q29.63 24 28.34 22.47 L16.09 7.97 Q14.29 5.83 12.15 7.63 L9.85 9.57 Q7.71 11.37 9.52 13.51 L17.08 22.47 Q18.37 24 17.08 25.53 L9.52 34.49 Q7.71 36.63 9.85 38.43 Z" fill="#2F9BFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bar">
    <path class="gap" d="M41 38 Q41 41 38 41 L36 41 Q33 41 33 38 L33 10 Q33 7 36 7 L38 7 Q41 7 41 10 Z"/>
    <path d="M41 38 Q41 41 38 41 L36 41 Q33 41 33 38 L33 10 Q33 7 36 7 L38 7 Q41 7 41 10 Z"/>
    </g>
    <g data-part="chevron">
    <path class="gap" d="M12.15 40.37 Q14.29 42.17 16.09 40.03 L28.34 25.53 Q29.63 24 28.34 22.47 L16.09 7.97 Q14.29 5.83 12.15 7.63 L9.85 9.57 Q7.71 11.37 9.52 13.51 L17.08 22.47 Q18.37 24 17.08 25.53 L9.52 34.49 Q7.71 36.63 9.85 38.43 Z"/>
    <path d="M12.15 40.37 Q14.29 42.17 16.09 40.03 L28.34 25.53 Q29.63 24 28.34 22.47 L16.09 7.97 Q14.29 5.83 12.15 7.63 L9.85 9.57 Q7.71 11.37 9.52 13.51 L17.08 22.47 Q18.37 24 17.08 25.53 L9.52 34.49 Q7.71 36.63 9.85 38.43 Z"/>
    </g>`,
  line: `
    <g data-part="bar">
    <path class="s" d="M41 38 Q41 41 38 41 L36 41 Q33 41 33 38 L33 10 Q33 7 36 7 L38 7 Q41 7 41 10 Z"/>
    </g>
    <g data-part="chevron">
    <path class="s" d="M12.15 40.37 Q14.29 42.17 16.09 40.03 L28.34 25.53 Q29.63 24 28.34 22.47 L16.09 7.97 Q14.29 5.83 12.15 7.63 L9.85 9.57 Q7.71 11.37 9.52 13.51 L17.08 22.47 Q18.37 24 17.08 25.53 L9.52 34.49 Q7.71 36.63 9.85 38.43 Z"/>
    </g>`,
  pen: { 0: "M37 8.5 V39.5", 1: "M11 39.4 L22.06 26.29 Q24 24 22.06 21.71 L11 8.6" },
  parts: { bar: null, chevron: null },
  motion: [
    { verb: "slide", part: "chevron", by: [3.4, 0], hold: 60, material: "switch", sfx: "arrive" },
    { verb: "slide", part: "bar", by: [1.8, 0], hold: 40, sfx: "none", delay: 150 },
  ],
};
