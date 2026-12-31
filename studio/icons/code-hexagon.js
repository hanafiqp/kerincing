// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "code-hexagon", label: "Code hexagon", group: "Hexagon & road signs", story: "Nut turns, brackets type", color: "#B98CFF",
  body: "metal", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z" fill="#8d6dc9" transform="translate(0 1.7)"/>
    <path d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z" fill="#B98CFF"/>
    <g data-part="mark">
    <path d="M18.64 16.52 A1.75 1.75 0 0 1 21.15 18.95 L15.11 25.22 A1.75 1.75 0 0 1 12.59 22.78 Z" fill="#f0e6ff"/>
    <path d="M12.59 25.22 A1.75 1.75 0 0 1 15.11 22.78 L21.15 29.05 A1.75 1.75 0 0 1 18.64 31.48 Z" fill="#f0e6ff"/>
    <path d="M26.85 18.95 A1.75 1.75 0 0 1 29.36 16.52 L35.41 22.78 A1.75 1.75 0 0 1 32.89 25.22 Z" fill="#f0e6ff"/>
    <path d="M32.89 22.78 A1.75 1.75 0 0 1 35.41 25.22 L29.36 31.48 A1.75 1.75 0 0 1 26.85 29.05 Z" fill="#f0e6ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18.64 16.52 A1.75 1.75 0 0 1 21.15 18.95 L15.11 25.22 A1.75 1.75 0 0 1 12.59 22.78 Z"/>
    <path class="ko" d="M12.59 25.22 A1.75 1.75 0 0 1 15.11 22.78 L21.15 29.05 A1.75 1.75 0 0 1 18.64 31.48 Z"/>
    <path class="ko" d="M26.85 18.95 A1.75 1.75 0 0 1 29.36 16.52 L35.41 22.78 A1.75 1.75 0 0 1 32.89 25.22 Z"/>
    <path class="ko" d="M32.89 22.78 A1.75 1.75 0 0 1 35.41 25.22 L29.36 31.48 A1.75 1.75 0 0 1 26.85 29.05 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z"/>
    <g data-part="mark">
    <path d="M19.9 17.74 L13.85 24 L19.9 30.26 M28.1 17.74 L34.15 24 L28.1 30.26"/>
    </g>
    </g>`,
  pen: { 0: [98.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "spin", part: "face1", pivot: [24, 24], turns: 1, duration: 700, sfx: "none" },
    { verb: "pop", part: "mark", scale: 1.18, sfx: "pair", beats: 2, gap: 190, delay: 150 },
  ],
};
