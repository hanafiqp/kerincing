// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "shapes-exclude", label: "Shapes exclude", group: "Align & arrange", story: "Overlap pops out", color: "#FF8F4A",
  body: "rubber", size: 0.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="a">
    <path class="sh" d="M4 8 Q4 4 8 4 L27 4 Q31 4 31 8 L31 11 Q31 15 27 15 L16.4 15 Q15 15 15 16.4 L15 27 Q15 31 11 31 L8 31 Q4 31 4 27 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M4 8 Q4 4 8 4 L27 4 Q31 4 31 8 L31 11 Q31 15 27 15 L16.4 15 Q15 15 15 16.4 L15 27 Q15 31 11 31 L8 31 Q4 31 4 27 Z" fill="#FF8F4A"/>
    </g>
    <g data-part="b">
    <path class="sh" d="M44 40 Q44 44 40 44 L21 44 Q17 44 17 40 L17 37 Q17 33 21 33 L31.6 33 Q33 33 33 31.6 L33 21 Q33 17 37 17 L40 17 Q44 17 44 21 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M44 40 Q44 44 40 44 L21 44 Q17 44 17 40 L17 37 Q17 33 21 33 L31.6 33 Q33 33 33 31.6 L33 21 Q33 17 37 17 L40 17 Q44 17 44 21 Z" fill="#FF8F4A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="a">
    <path class="gap" d="M4 8 Q4 4 8 4 L27 4 Q31 4 31 8 L31 11 Q31 15 27 15 L16.4 15 Q15 15 15 16.4 L15 27 Q15 31 11 31 L8 31 Q4 31 4 27 Z"/>
    <path d="M4 8 Q4 4 8 4 L27 4 Q31 4 31 8 L31 11 Q31 15 27 15 L16.4 15 Q15 15 15 16.4 L15 27 Q15 31 11 31 L8 31 Q4 31 4 27 Z"/>
    </g>
    <g data-part="b">
    <path class="gap" d="M44 40 Q44 44 40 44 L21 44 Q17 44 17 40 L17 37 Q17 33 21 33 L31.6 33 Q33 33 33 31.6 L33 21 Q33 17 37 17 L40 17 Q44 17 44 21 Z"/>
    <path d="M44 40 Q44 44 40 44 L21 44 Q17 44 17 40 L17 37 Q17 33 21 33 L31.6 33 Q33 33 33 31.6 L33 21 Q33 17 37 17 L40 17 Q44 17 44 21 Z"/>
    </g>`,
  line: `
    <g data-part="a">
    <path class="s" d="M4 8 Q4 4 8 4 L27 4 Q31 4 31 8 L31 11 Q31 15 27 15 L16.4 15 Q15 15 15 16.4 L15 27 Q15 31 11 31 L8 31 Q4 31 4 27 Z"/>
    </g>
    <g data-part="b">
    <path class="s" d="M44 40 Q44 44 40 44 L21 44 Q17 44 17 40 L17 37 Q17 33 21 33 L31.6 33 Q33 33 33 31.6 L33 21 Q33 17 37 17 L40 17 Q44 17 44 21 Z"/>
    </g>`,
  pen: { 0: "M9.51 29.7 L9.49 9.49 L29.7 9.51", 1: "M38.49 18.3 L38.51 38.51 L18.3 38.49" },
  parts: { a: null, b: null },
  motion: [
    { verb: "slide", part: "a", by: [-2.4, -2.4], hold: 50, sfx: "split" },
    { verb: "slide", part: "b", by: [2.4, 2.4], hold: 50, sfx: "none" },
  ],
};
