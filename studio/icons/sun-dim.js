// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sun-dim", label: "Sun dim", group: "Weather", story: "Dims down", color: "#FFC94A",
  body: "ui", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="sun">
    <path class="sh" d="M14.4 24 A9.6 9.6 0 1 0 33.6 24 A9.6 9.6 0 1 0 14.4 24 Z" fill="#c19a43" transform="translate(0 1.6)"/>
    <path d="M14.4 24 A9.6 9.6 0 1 0 33.6 24 A9.6 9.6 0 1 0 14.4 24 Z" fill="#FFC94A"/>
    <path class="sh" d="M39.1 24 A2.7 2.7 0 1 0 44.5 24 A2.7 2.7 0 1 0 39.1 24 Z" fill="#c19a43" transform="translate(0 1.6)"/>
    <path d="M39.1 24 A2.7 2.7 0 1 0 44.5 24 A2.7 2.7 0 1 0 39.1 24 Z" fill="#FFC94A"/>
    <path class="sh" d="M33.89 36.59 A2.7 2.7 0 1 0 39.29 36.59 A2.7 2.7 0 1 0 33.89 36.59 Z" fill="#c19a43" transform="translate(0 1.6)"/>
    <path d="M33.89 36.59 A2.7 2.7 0 1 0 39.29 36.59 A2.7 2.7 0 1 0 33.89 36.59 Z" fill="#FFC94A"/>
    <path class="sh" d="M21.3 41.8 A2.7 2.7 0 1 0 26.7 41.8 A2.7 2.7 0 1 0 21.3 41.8 Z" fill="#c19a43" transform="translate(0 1.6)"/>
    <path d="M21.3 41.8 A2.7 2.7 0 1 0 26.7 41.8 A2.7 2.7 0 1 0 21.3 41.8 Z" fill="#FFC94A"/>
    <path class="sh" d="M8.71 36.59 A2.7 2.7 0 1 0 14.11 36.59 A2.7 2.7 0 1 0 8.71 36.59 Z" fill="#c19a43" transform="translate(0 1.6)"/>
    <path d="M8.71 36.59 A2.7 2.7 0 1 0 14.11 36.59 A2.7 2.7 0 1 0 8.71 36.59 Z" fill="#FFC94A"/>
    <path class="sh" d="M3.5 24 A2.7 2.7 0 1 0 8.9 24 A2.7 2.7 0 1 0 3.5 24 Z" fill="#c19a43" transform="translate(0 1.6)"/>
    <path d="M3.5 24 A2.7 2.7 0 1 0 8.9 24 A2.7 2.7 0 1 0 3.5 24 Z" fill="#FFC94A"/>
    <path class="sh" d="M8.71 11.41 A2.7 2.7 0 1 0 14.11 11.41 A2.7 2.7 0 1 0 8.71 11.41 Z" fill="#c19a43" transform="translate(0 1.6)"/>
    <path d="M8.71 11.41 A2.7 2.7 0 1 0 14.11 11.41 A2.7 2.7 0 1 0 8.71 11.41 Z" fill="#FFC94A"/>
    <path class="sh" d="M21.3 6.2 A2.7 2.7 0 1 0 26.7 6.2 A2.7 2.7 0 1 0 21.3 6.2 Z" fill="#c19a43" transform="translate(0 1.6)"/>
    <path d="M21.3 6.2 A2.7 2.7 0 1 0 26.7 6.2 A2.7 2.7 0 1 0 21.3 6.2 Z" fill="#FFC94A"/>
    <path class="sh" d="M33.89 11.41 A2.7 2.7 0 1 0 39.29 11.41 A2.7 2.7 0 1 0 33.89 11.41 Z" fill="#c19a43" transform="translate(0 1.6)"/>
    <path d="M33.89 11.41 A2.7 2.7 0 1 0 39.29 11.41 A2.7 2.7 0 1 0 33.89 11.41 Z" fill="#FFC94A"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="sun">
    <path class="gap" d="M14.4 24 A9.6 9.6 0 1 0 33.6 24 A9.6 9.6 0 1 0 14.4 24 Z"/>
    <path d="M14.4 24 A9.6 9.6 0 1 0 33.6 24 A9.6 9.6 0 1 0 14.4 24 Z"/>
    <path class="gap" d="M39.1 24 A2.7 2.7 0 1 0 44.5 24 A2.7 2.7 0 1 0 39.1 24 Z"/>
    <path d="M39.1 24 A2.7 2.7 0 1 0 44.5 24 A2.7 2.7 0 1 0 39.1 24 Z"/>
    <path class="gap" d="M33.89 36.59 A2.7 2.7 0 1 0 39.29 36.59 A2.7 2.7 0 1 0 33.89 36.59 Z"/>
    <path d="M33.89 36.59 A2.7 2.7 0 1 0 39.29 36.59 A2.7 2.7 0 1 0 33.89 36.59 Z"/>
    <path class="gap" d="M21.3 41.8 A2.7 2.7 0 1 0 26.7 41.8 A2.7 2.7 0 1 0 21.3 41.8 Z"/>
    <path d="M21.3 41.8 A2.7 2.7 0 1 0 26.7 41.8 A2.7 2.7 0 1 0 21.3 41.8 Z"/>
    <path class="gap" d="M8.71 36.59 A2.7 2.7 0 1 0 14.11 36.59 A2.7 2.7 0 1 0 8.71 36.59 Z"/>
    <path d="M8.71 36.59 A2.7 2.7 0 1 0 14.11 36.59 A2.7 2.7 0 1 0 8.71 36.59 Z"/>
    <path class="gap" d="M3.5 24 A2.7 2.7 0 1 0 8.9 24 A2.7 2.7 0 1 0 3.5 24 Z"/>
    <path d="M3.5 24 A2.7 2.7 0 1 0 8.9 24 A2.7 2.7 0 1 0 3.5 24 Z"/>
    <path class="gap" d="M8.71 11.41 A2.7 2.7 0 1 0 14.11 11.41 A2.7 2.7 0 1 0 8.71 11.41 Z"/>
    <path d="M8.71 11.41 A2.7 2.7 0 1 0 14.11 11.41 A2.7 2.7 0 1 0 8.71 11.41 Z"/>
    <path class="gap" d="M21.3 6.2 A2.7 2.7 0 1 0 26.7 6.2 A2.7 2.7 0 1 0 21.3 6.2 Z"/>
    <path d="M21.3 6.2 A2.7 2.7 0 1 0 26.7 6.2 A2.7 2.7 0 1 0 21.3 6.2 Z"/>
    <path class="gap" d="M33.89 11.41 A2.7 2.7 0 1 0 39.29 11.41 A2.7 2.7 0 1 0 33.89 11.41 Z"/>
    <path d="M33.89 11.41 A2.7 2.7 0 1 0 39.29 11.41 A2.7 2.7 0 1 0 33.89 11.41 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="sun">
    <path class="s" d="M14.4 24 A9.6 9.6 0 1 0 33.6 24 A9.6 9.6 0 1 0 14.4 24 Z"/>
    <path class="s" d="M39.1 24 A2.7 2.7 0 1 0 44.5 24 A2.7 2.7 0 1 0 39.1 24 Z"/>
    <path class="s" d="M33.89 36.59 A2.7 2.7 0 1 0 39.29 36.59 A2.7 2.7 0 1 0 33.89 36.59 Z"/>
    <path class="s" d="M21.3 41.8 A2.7 2.7 0 1 0 26.7 41.8 A2.7 2.7 0 1 0 21.3 41.8 Z"/>
    <path class="s" d="M8.71 36.59 A2.7 2.7 0 1 0 14.11 36.59 A2.7 2.7 0 1 0 8.71 36.59 Z"/>
    <path class="s" d="M3.5 24 A2.7 2.7 0 1 0 8.9 24 A2.7 2.7 0 1 0 3.5 24 Z"/>
    <path class="s" d="M8.71 11.41 A2.7 2.7 0 1 0 14.11 11.41 A2.7 2.7 0 1 0 8.71 11.41 Z"/>
    <path class="s" d="M21.3 6.2 A2.7 2.7 0 1 0 26.7 6.2 A2.7 2.7 0 1 0 21.3 6.2 Z"/>
    <path class="s" d="M33.89 11.41 A2.7 2.7 0 1 0 39.29 11.41 A2.7 2.7 0 1 0 33.89 11.41 Z"/>
    </g>
    </g>`,
  pen: { 0: [33.2, 5.6] },
  parts: { all: null, sun: "all" },
  motion: [
    { verb: "pop", part: "all", scale: 0.88, sfx: "click" },
  ],
};
