// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sword", label: "Sword", group: "Games & toys", story: "Rings from its sheath", color: "#8FA3C8", accent: "#FFBE2E",
  body: "metal", size: 1.4,
  glass: { front: ["blade"], back: ["hilt"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="blade">
    <path class="sh" d="M39.84 8.16 L38.85 16.22 L23.29 31.78 L16.22 24.71 L31.78 9.15 Z" fill="#6e7ea0" transform="translate(0 1.6)"/>
    <path d="M39.84 8.16 L38.85 16.22 L23.29 31.78 L16.22 24.71 L31.78 9.15 Z" fill="#8FA3C8"/>
    <path d="M34.61 13.39 L21.88 26.12" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="hilt">
    <path class="sh" d="M13.68 20.75 L27.25 34.32 A2.4 2.4 45 0 1 27.25 37.72 L26.4 38.57 A2.4 2.4 45 0 1 23.01 38.57 L9.43 24.99 A2.4 2.4 45 0 1 9.43 21.6 L10.28 20.75 A2.4 2.4 45 0 1 13.68 20.75 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M13.68 20.75 L27.25 34.32 A2.4 2.4 45 0 1 27.25 37.72 L26.4 38.57 A2.4 2.4 45 0 1 23.01 38.57 L9.43 24.99 A2.4 2.4 45 0 1 9.43 21.6 L10.28 20.75 A2.4 2.4 45 0 1 13.68 20.75 Z" fill="#FFBE2E"/>
    <path class="sh" d="M16.5 30.65 L17.35 31.5 A2.4 2.4 45 0 1 17.35 34.89 L12.26 39.98 A2.4 2.4 45 0 1 8.87 39.98 L8.02 39.13 A2.4 2.4 45 0 1 8.02 35.74 L13.11 30.65 A2.4 2.4 45 0 1 16.5 30.65 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M16.5 30.65 L17.35 31.5 A2.4 2.4 45 0 1 17.35 34.89 L12.26 39.98 A2.4 2.4 45 0 1 8.87 39.98 L8.02 39.13 A2.4 2.4 45 0 1 8.02 35.74 L13.11 30.65 A2.4 2.4 45 0 1 16.5 30.65 Z" fill="#FFBE2E"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="blade">
    <path class="gap" d="M39.84 8.16 L38.85 16.22 L23.29 31.78 L16.22 24.71 L31.78 9.15 Z"/>
    <path d="M39.84 8.16 L38.85 16.22 L23.29 31.78 L16.22 24.71 L31.78 9.15 Z"/>
    <path class="ko" d="M34.53 13.32 Q33.61 12.4 32.69 13.32 L21.81 24.21 Q20.89 25.13 21.81 26.05 L21.95 26.19 Q22.87 27.11 23.79 26.19 L34.68 15.31 Q35.6 14.39 34.68 13.47 Z"/>
    </g>
    <g data-part="hilt">
    <path class="gap" d="M13.68 20.75 L27.25 34.32 A2.4 2.4 45 0 1 27.25 37.72 L26.4 38.57 A2.4 2.4 45 0 1 23.01 38.57 L9.43 24.99 A2.4 2.4 45 0 1 9.43 21.6 L10.28 20.75 A2.4 2.4 45 0 1 13.68 20.75 Z"/>
    <path d="M13.68 20.75 L27.25 34.32 A2.4 2.4 45 0 1 27.25 37.72 L26.4 38.57 A2.4 2.4 45 0 1 23.01 38.57 L9.43 24.99 A2.4 2.4 45 0 1 9.43 21.6 L10.28 20.75 A2.4 2.4 45 0 1 13.68 20.75 Z"/>
    <path class="gap" d="M16.5 30.65 L17.35 31.5 A2.4 2.4 45 0 1 17.35 34.89 L12.26 39.98 A2.4 2.4 45 0 1 8.87 39.98 L8.02 39.13 A2.4 2.4 45 0 1 8.02 35.74 L13.11 30.65 A2.4 2.4 45 0 1 16.5 30.65 Z"/>
    <path d="M16.5 30.65 L17.35 31.5 A2.4 2.4 45 0 1 17.35 34.89 L12.26 39.98 A2.4 2.4 45 0 1 8.87 39.98 L8.02 39.13 A2.4 2.4 45 0 1 8.02 35.74 L13.11 30.65 A2.4 2.4 45 0 1 16.5 30.65 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="blade">
    <path class="s" d="M39.84 8.16 L38.85 16.22 L23.29 31.78 L16.22 24.71 L31.78 9.15 Z"/>
    <path d="M34.61 13.39 L21.88 26.12"/>
    </g>
    <g data-part="hilt">
    <path class="s ac" d="M13.68 20.75 L27.25 34.32 A2.4 2.4 45 0 1 27.25 37.72 L26.4 38.57 A2.4 2.4 45 0 1 23.01 38.57 L9.43 24.99 A2.4 2.4 45 0 1 9.43 21.6 L10.28 20.75 A2.4 2.4 45 0 1 13.68 20.75 Z"/>
    <path class="s ac" d="M16.5 30.65 L17.35 31.5 A2.4 2.4 45 0 1 17.35 34.89 L12.26 39.98 A2.4 2.4 45 0 1 8.87 39.98 L8.02 39.13 A2.4 2.4 45 0 1 8.02 35.74 L13.11 30.65 A2.4 2.4 45 0 1 16.5 30.65 Z"/>
    </g>
    </g>`,
  parts: { all: null, blade: "all", hilt: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [9, 39], amp: 13, cycles: 1, tone: "none", sfx: "clink" },
  ],
};
