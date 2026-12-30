// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "burrito", label: "Burrito", group: "Food", story: "Unwraps a little", color: "#E9B872", accent: "#8FA6C6",
  body: "food", size: 0.5,
  glass: { front: ["roll"], back: ["foil", "fill"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="roll">
    <path class="sh" d="M33.96 6.17 L35.66 7.23 A9 9 32 0 1 38.52 19.63 L31.1 31.5 A9 9 32 0 1 18.7 34.37 L17 33.31 A9 9 32 0 1 14.14 20.91 L21.56 9.03 A9 9 32 0 1 33.96 6.17 Z" fill="#b18d61" transform="translate(0 1.6)"/>
    <path d="M33.96 6.17 L35.66 7.23 A9 9 32 0 1 38.52 19.63 L31.1 31.5 A9 9 32 0 1 18.7 34.37 L17 33.31 A9 9 32 0 1 14.14 20.91 L21.56 9.03 A9 9 32 0 1 33.96 6.17 Z" fill="#E9B872"/>
    </g>
    <g data-part="foil">
    <path class="sh" d="M15.07 14.88 L17.53 21.14 L25.8 21.12 L29.41 28.56 L36.11 28.03 L27.63 41.6 A7 7 32 0 1 17.98 43.82 L8.82 38.1 A7 7 32 0 1 6.6 28.45 Z" fill="#6e809f" transform="translate(0 1.6)"/>
    <path d="M15.07 14.88 L17.53 21.14 L25.8 21.12 L29.41 28.56 L36.11 28.03 L27.63 41.6 A7 7 32 0 1 17.98 43.82 L8.82 38.1 A7 7 32 0 1 6.6 28.45 Z" fill="#8FA6C6"/>
    </g>
    <g data-part="fill">
    <path class="sh" d="M27.6 10.4 A2.8 2.8 0 1 0 33.2 10.4 A2.8 2.8 0 1 0 27.6 10.4 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M27.6 10.4 A2.8 2.8 0 1 0 33.2 10.4 A2.8 2.8 0 1 0 27.6 10.4 Z" fill="#FF5263"/>
    <path class="sh" d="M33 14 A2.6 2.6 0 1 0 38.2 14 A2.6 2.6 0 1 0 33 14 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M33 14 A2.6 2.6 0 1 0 38.2 14 A2.6 2.6 0 1 0 33 14 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="roll">
    <path class="gap" d="M33.96 6.17 L35.66 7.23 A9 9 32 0 1 38.52 19.63 L31.1 31.5 A9 9 32 0 1 18.7 34.37 L17 33.31 A9 9 32 0 1 14.14 20.91 L21.56 9.03 A9 9 32 0 1 33.96 6.17 Z"/>
    <path d="M33.96 6.17 L35.66 7.23 A9 9 32 0 1 38.52 19.63 L31.1 31.5 A9 9 32 0 1 18.7 34.37 L17 33.31 A9 9 32 0 1 14.14 20.91 L21.56 9.03 A9 9 32 0 1 33.96 6.17 Z"/>
    </g>
    <g data-part="foil">
    <path class="gap" d="M15.07 14.88 L17.53 21.14 L25.8 21.12 L29.41 28.56 L36.11 28.03 L27.63 41.6 A7 7 32 0 1 17.98 43.82 L8.82 38.1 A7 7 32 0 1 6.6 28.45 Z"/>
    <path d="M15.07 14.88 L17.53 21.14 L25.8 21.12 L29.41 28.56 L36.11 28.03 L27.63 41.6 A7 7 32 0 1 17.98 43.82 L8.82 38.1 A7 7 32 0 1 6.6 28.45 Z"/>
    </g>
    <g data-part="fill">
    <path class="gap" d="M27.6 10.4 A2.8 2.8 0 1 0 33.2 10.4 A2.8 2.8 0 1 0 27.6 10.4 Z"/>
    <path d="M27.6 10.4 A2.8 2.8 0 1 0 33.2 10.4 A2.8 2.8 0 1 0 27.6 10.4 Z"/>
    <path class="gap" d="M33 14 A2.6 2.6 0 1 0 38.2 14 A2.6 2.6 0 1 0 33 14 Z"/>
    <path d="M33 14 A2.6 2.6 0 1 0 38.2 14 A2.6 2.6 0 1 0 33 14 Z"/>
    </g>`,
  line: `
    <g data-part="roll">
    <path class="s" d="M33.96 6.17 L35.66 7.23 A9 9 32 0 1 38.52 19.63 L31.1 31.5 A9 9 32 0 1 18.7 34.37 L17 33.31 A9 9 32 0 1 14.14 20.91 L21.56 9.03 A9 9 32 0 1 33.96 6.17 Z"/>
    </g>
    <g data-part="foil">
    <path class="s ac" d="M15.07 14.88 L17.53 21.14 L25.8 21.12 L29.41 28.56 L36.11 28.03 L27.63 41.6 A7 7 32 0 1 17.98 43.82 L8.82 38.1 A7 7 32 0 1 6.6 28.45 Z"/>
    </g>
    <g data-part="fill">
    <path class="s ac" d="M27.6 10.4 A2.8 2.8 0 1 0 33.2 10.4 A2.8 2.8 0 1 0 27.6 10.4 Z"/>
    <path class="s ac" d="M33 14 A2.6 2.6 0 1 0 38.2 14 A2.6 2.6 0 1 0 33 14 Z"/>
    </g>`,
  pen: { 0: [71, 6.4], 1: [37.4, 6.7] },
  parts: { roll: null, foil: null, fill: null },
  motion: [
    { verb: "slide", part: "foil", by: [-2, 2.8], hold: 50, sfx: "rustle" },
  ],
};
