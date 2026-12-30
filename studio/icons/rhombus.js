// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "rhombus", label: "Rhombus", group: "Basics", story: "Glints", color: "#FF6FA5",
  body: "glass", size: 0.7,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="sign">
    <path class="sh" d="M41.76 19.76 Q46 24 41.76 28.24 L28.24 41.76 Q24 46 19.76 41.76 L6.24 28.24 Q2 24 6.24 19.76 L19.76 6.24 Q24 2 28.24 6.24 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M41.76 19.76 Q46 24 41.76 28.24 L28.24 41.76 Q24 46 19.76 41.76 L6.24 28.24 Q2 24 6.24 19.76 L19.76 6.24 Q24 2 28.24 6.24 Z" fill="#FF6FA5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="sign">
    <path class="gap" d="M41.76 19.76 Q46 24 41.76 28.24 L28.24 41.76 Q24 46 19.76 41.76 L6.24 28.24 Q2 24 6.24 19.76 L19.76 6.24 Q24 2 28.24 6.24 Z"/>
    <path d="M41.76 19.76 Q46 24 41.76 28.24 L28.24 41.76 Q24 46 19.76 41.76 L6.24 28.24 Q2 24 6.24 19.76 L19.76 6.24 Q24 2 28.24 6.24 Z"/>
    </g>`,
  line: `
    <g data-part="sign">
    <path class="s" d="M41.76 19.76 Q46 24 41.76 28.24 L28.24 41.76 Q24 46 19.76 41.76 L6.24 28.24 Q2 24 6.24 19.76 L19.76 6.24 Q24 2 28.24 6.24 Z"/>
    </g>`,
  pen: { 0: [104.6, 7.4] },
  parts: { sign: null },
  motion: [
    { verb: "pop", part: "sign", scale: 1.14, sfx: "corners" },
  ],
};
