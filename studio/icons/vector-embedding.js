// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "vector-embedding", label: "Vector embedding", group: "AI & data", story: "Words become points in space", color: "#FF5C93", accent: "#5B6BD6",
  body: "ui", size: 0.2,
  glass: { front: ["points"], back: ["axes"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="axes">
    <path class="sh" d="M8.9 5 Q6.7 5 6.7 7.2 L6.7 39.7 Q6.7 41.3 8.3 41.3 L40.8 41.3 Q43 41.3 43 39.1 L43 38.9 Q43 36.7 40.8 36.7 L12.9 36.7 Q11.3 36.7 11.3 35.1 L11.3 7.2 Q11.3 5 9.1 5 Z" fill="#4854ab" transform="translate(0 1.6)"/>
    <path d="M8.9 5 Q6.7 5 6.7 7.2 L6.7 39.7 Q6.7 41.3 8.3 41.3 L40.8 41.3 Q43 41.3 43 39.1 L43 38.9 Q43 36.7 40.8 36.7 L12.9 36.7 Q11.3 36.7 11.3 35.1 L11.3 7.2 Q11.3 5 9.1 5 Z" fill="#5B6BD6"/>
    <path class="sh" d="M10.41 40.41 A2 2 0 0 1 7.59 37.59 L18.59 26.59 A2 2 0 0 1 21.41 29.41 Z" fill="#4854ab" transform="translate(0 1.6)"/>
    <path d="M10.41 40.41 A2 2 0 0 1 7.59 37.59 L18.59 26.59 A2 2 0 0 1 21.41 29.41 Z" fill="#5B6BD6"/>
    </g>
    <g data-part="points">
    <path class="sh" d="M17.4 13 A4.6 4.6 0 1 0 26.6 13 A4.6 4.6 0 1 0 17.4 13 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M17.4 13 A4.6 4.6 0 1 0 26.6 13 A4.6 4.6 0 1 0 17.4 13 Z" fill="#FF5C93"/>
    <path class="sh" d="M28.4 9 A4.6 4.6 0 1 0 37.6 9 A4.6 4.6 0 1 0 28.4 9 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M28.4 9 A4.6 4.6 0 1 0 37.6 9 A4.6 4.6 0 1 0 28.4 9 Z" fill="#FF5C93"/>
    <path class="sh" d="M26.4 21 A4.6 4.6 0 1 0 35.6 21 A4.6 4.6 0 1 0 26.4 21 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M26.4 21 A4.6 4.6 0 1 0 35.6 21 A4.6 4.6 0 1 0 26.4 21 Z" fill="#FF5C93"/>
    <path class="sh" d="M35.4 28 A4 4 0 1 0 43.4 28 A4 4 0 1 0 35.4 28 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M35.4 28 A4 4 0 1 0 43.4 28 A4 4 0 1 0 35.4 28 Z" fill="#FF5C93"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="axes">
    <path class="gap" d="M8.9 5 Q6.7 5 6.7 7.2 L6.7 39.7 Q6.7 41.3 8.3 41.3 L40.8 41.3 Q43 41.3 43 39.1 L43 38.9 Q43 36.7 40.8 36.7 L12.9 36.7 Q11.3 36.7 11.3 35.1 L11.3 7.2 Q11.3 5 9.1 5 Z"/>
    <path d="M8.9 5 Q6.7 5 6.7 7.2 L6.7 39.7 Q6.7 41.3 8.3 41.3 L40.8 41.3 Q43 41.3 43 39.1 L43 38.9 Q43 36.7 40.8 36.7 L12.9 36.7 Q11.3 36.7 11.3 35.1 L11.3 7.2 Q11.3 5 9.1 5 Z"/>
    <path class="gap" d="M10.41 40.41 A2 2 0 0 1 7.59 37.59 L18.59 26.59 A2 2 0 0 1 21.41 29.41 Z"/>
    <path d="M10.41 40.41 A2 2 0 0 1 7.59 37.59 L18.59 26.59 A2 2 0 0 1 21.41 29.41 Z"/>
    </g>
    <g data-part="points">
    <path class="gap" d="M17.4 13 A4.6 4.6 0 1 0 26.6 13 A4.6 4.6 0 1 0 17.4 13 Z"/>
    <path d="M17.4 13 A4.6 4.6 0 1 0 26.6 13 A4.6 4.6 0 1 0 17.4 13 Z"/>
    <path class="gap" d="M28.4 9 A4.6 4.6 0 1 0 37.6 9 A4.6 4.6 0 1 0 28.4 9 Z"/>
    <path d="M28.4 9 A4.6 4.6 0 1 0 37.6 9 A4.6 4.6 0 1 0 28.4 9 Z"/>
    <path class="gap" d="M26.4 21 A4.6 4.6 0 1 0 35.6 21 A4.6 4.6 0 1 0 26.4 21 Z"/>
    <path d="M26.4 21 A4.6 4.6 0 1 0 35.6 21 A4.6 4.6 0 1 0 26.4 21 Z"/>
    <path class="gap" d="M35.4 28 A4 4 0 1 0 43.4 28 A4 4 0 1 0 35.4 28 Z"/>
    <path d="M35.4 28 A4 4 0 1 0 43.4 28 A4 4 0 1 0 35.4 28 Z"/>
    </g>`,
  line: `
    <g data-part="axes">
    <path class="s ac" d="M8.9 5 Q6.7 5 6.7 7.2 L6.7 39.7 Q6.7 41.3 8.3 41.3 L40.8 41.3 Q43 41.3 43 39.1 L43 38.9 Q43 36.7 40.8 36.7 L12.9 36.7 Q11.3 36.7 11.3 35.1 L11.3 7.2 Q11.3 5 9.1 5 Z"/>
    <path class="s ac" d="M10.41 40.41 A2 2 0 0 1 7.59 37.59 L18.59 26.59 A2 2 0 0 1 21.41 29.41 Z"/>
    </g>
    <g data-part="points">
    <path class="s" d="M17.4 13 A4.6 4.6 0 1 0 26.6 13 A4.6 4.6 0 1 0 17.4 13 Z"/>
    <path class="s" d="M28.4 9 A4.6 4.6 0 1 0 37.6 9 A4.6 4.6 0 1 0 28.4 9 Z"/>
    <path class="s" d="M26.4 21 A4.6 4.6 0 1 0 35.6 21 A4.6 4.6 0 1 0 26.4 21 Z"/>
    <path class="s" d="M35.4 28 A4 4 0 1 0 43.4 28 A4 4 0 1 0 35.4 28 Z"/>
    </g>`,
  pen: { 0: "M9 5 L9 36.4 Q9 39 11.6 39 L43 39", 1: "M8.65 39.35 L20.35 27.65" },
  parts: { axes: null, points: null },
  motion: [
    { verb: "pop", part: "points", scale: 1.2, sfx: "dots", beats: 2 },
  ],
};
