// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cloud-settings", label: "Cloud settings", group: "Cloud & servers", story: "Cloud drifts, gear turns", color: "#4DA6F2",
  body: "cloth", size: 1.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cloud">
    <path class="sh" d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z" fill="#3d80c0" transform="translate(0 1.8)"/>
    <path d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z" fill="#4DA6F2"/>
    <g data-part="mark">
    <path d="M30.91 24.67 L33.37 24.9 L33.37 27.9 L30.91 28.13 L29.99 30.34 L31.56 32.25 L29.45 34.36 L27.54 32.79 L25.33 33.71 L25.1 36.17 L22.1 36.17 L21.87 33.71 L19.66 32.79 L17.75 34.36 L15.64 32.25 L17.21 30.34 L16.29 28.13 L13.83 27.9 L13.83 24.9 L16.29 24.67 L17.21 22.46 L15.64 20.55 L17.75 18.44 L19.66 20.01 L21.87 19.09 L22.1 16.63 L25.1 16.63 L25.33 19.09 L27.54 20.01 L29.45 18.44 L31.56 20.55 L29.99 22.46 Z" fill="#d8ebfc"/>
    <path d="M20.44 26.4 A3.16 3.16 0 1 0 26.76 26.4 A3.16 3.16 0 1 0 20.44 26.4 Z" fill="#4DA6F2"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cloud">
    <path d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z"/>
    <g data-part="mark">
    <path class="ko" d="M30.91 24.67 L33.37 24.9 L33.37 27.9 L30.91 28.13 L29.99 30.34 L31.56 32.25 L29.45 34.36 L27.54 32.79 L25.33 33.71 L25.1 36.17 L22.1 36.17 L21.87 33.71 L19.66 32.79 L17.75 34.36 L15.64 32.25 L17.21 30.34 L16.29 28.13 L13.83 27.9 L13.83 24.9 L16.29 24.67 L17.21 22.46 L15.64 20.55 L17.75 18.44 L19.66 20.01 L21.87 19.09 L22.1 16.63 L25.1 16.63 L25.33 19.09 L27.54 20.01 L29.45 18.44 L31.56 20.55 L29.99 22.46 Z"/>
    <path d="M20.44 26.4 A3.16 3.16 0 1 0 26.76 26.4 A3.16 3.16 0 1 0 20.44 26.4 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="cloud">
    <path class="s" d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M30.91 24.67 L33.37 24.9 L33.37 27.9 L30.91 28.13 L29.99 30.34 L31.56 32.25 L29.45 34.36 L27.54 32.79 L25.33 33.71 L25.1 36.17 L22.1 36.17 L21.87 33.71 L19.66 32.79 L17.75 34.36 L15.64 32.25 L17.21 30.34 L16.29 28.13 L13.83 27.9 L13.83 24.9 L16.29 24.67 L17.21 22.46 L15.64 20.55 L17.75 18.44 L19.66 20.01 L21.87 19.09 L22.1 16.63 L25.1 16.63 L25.33 19.09 L27.54 20.01 L29.45 18.44 L31.56 20.55 L29.99 22.46 Z"/>
    <circle class="s" cx="23.6" cy="26.4" r="2.96"/>
    </g>
    </g>`,
  pen: { 0: [48.8, 7.4] },
  parts: { cloud: null, mark: "cloud" },
  motion: [
    { verb: "slide", part: "cloud", by: [2.4, 0], hold: 40, material: "whoosh" },
    { verb: "spin", part: "mark", pivot: [23.6, 26.4], turns: 1, duration: 900, sfx: "cog", delay: 150 },
  ],
};
