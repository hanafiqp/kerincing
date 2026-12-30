// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "slash", label: "Slash", group: "Basics", story: "Cuts across", color: "#FF6FA5",
  body: "ui", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="sign">
    <path class="sh" d="M14.22 41.79 Q17.37 43.82 19.4 40.68 L37.33 12.97 Q39.37 9.82 36.22 7.79 L33.78 6.21 Q30.63 4.18 28.6 7.32 L10.67 35.03 Q8.63 38.18 11.78 40.21 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M14.22 41.79 Q17.37 43.82 19.4 40.68 L37.33 12.97 Q39.37 9.82 36.22 7.79 L33.78 6.21 Q30.63 4.18 28.6 7.32 L10.67 35.03 Q8.63 38.18 11.78 40.21 Z" fill="#FF6FA5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="sign">
    <path class="gap" d="M14.22 41.79 Q17.37 43.82 19.4 40.68 L37.33 12.97 Q39.37 9.82 36.22 7.79 L33.78 6.21 Q30.63 4.18 28.6 7.32 L10.67 35.03 Q8.63 38.18 11.78 40.21 Z"/>
    <path d="M14.22 41.79 Q17.37 43.82 19.4 40.68 L37.33 12.97 Q39.37 9.82 36.22 7.79 L33.78 6.21 Q30.63 4.18 28.6 7.32 L10.67 35.03 Q8.63 38.18 11.78 40.21 Z"/>
    </g>`,
  line: `
    <g data-part="sign">
    <path class="s" d="M14.22 41.79 Q17.37 43.82 19.4 40.68 L37.33 12.97 Q39.37 9.82 36.22 7.79 L33.78 6.21 Q30.63 4.18 28.6 7.32 L10.67 35.03 Q8.63 38.18 11.78 40.21 Z"/>
    </g>`,
  pen: { 0: "M13 41 L35 7" },
  parts: { sign: null },
  motion: [
    { verb: "ring", part: "sign", pivot: [24, 24], amp: 16, cycles: 2, tone: "none", sfx: "swipe" },
  ],
};
