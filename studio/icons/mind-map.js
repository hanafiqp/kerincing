// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mind-map", label: "Mind map", group: "Plans & scans", story: "One thought, four more", color: "#FF5C93", accent: "#FFBE2E",
  body: "ui", size: 0.6,
  glass: { front: ["idea"], back: ["lines", "ends"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="lines">
    <path class="sh" d="M25.3 22.61 A1.9 1.9 0 0 1 22.7 25.39 L7.7 11.39 A1.9 1.9 0 0 1 10.3 8.61 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M25.3 22.61 A1.9 1.9 0 0 1 22.7 25.39 L7.7 11.39 A1.9 1.9 0 0 1 10.3 8.61 Z" fill="#7C8DB5"/>
    <path class="sh" d="M25.3 25.39 A1.9 1.9 0 0 1 22.7 22.61 L37.7 8.61 A1.9 1.9 0 0 1 40.3 11.39 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M25.3 25.39 A1.9 1.9 0 0 1 22.7 22.61 L37.7 8.61 A1.9 1.9 0 0 1 40.3 11.39 Z" fill="#7C8DB5"/>
    <path class="sh" d="M22.7 22.61 A1.9 1.9 0 0 1 25.3 25.39 L10.3 39.39 A1.9 1.9 0 0 1 7.7 36.61 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M22.7 22.61 A1.9 1.9 0 0 1 25.3 25.39 L10.3 39.39 A1.9 1.9 0 0 1 7.7 36.61 Z" fill="#7C8DB5"/>
    <path class="sh" d="M22.7 25.39 A1.9 1.9 0 0 1 25.3 22.61 L40.3 36.61 A1.9 1.9 0 0 1 37.7 39.39 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M22.7 25.39 A1.9 1.9 0 0 1 25.3 22.61 L40.3 36.61 A1.9 1.9 0 0 1 37.7 39.39 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="idea">
    <path class="sh" d="M14.4 24 A9.6 9.6 0 1 0 33.6 24 A9.6 9.6 0 1 0 14.4 24 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M14.4 24 A9.6 9.6 0 1 0 33.6 24 A9.6 9.6 0 1 0 14.4 24 Z" fill="#FF5C93"/>
    </g>
    <g data-part="ends">
    <path class="sh" d="M2.6 9 A5.4 5.4 0 1 0 13.4 9 A5.4 5.4 0 1 0 2.6 9 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M2.6 9 A5.4 5.4 0 1 0 13.4 9 A5.4 5.4 0 1 0 2.6 9 Z" fill="#FFBE2E"/>
    <path class="sh" d="M34.6 9 A5.4 5.4 0 1 0 45.4 9 A5.4 5.4 0 1 0 34.6 9 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M34.6 9 A5.4 5.4 0 1 0 45.4 9 A5.4 5.4 0 1 0 34.6 9 Z" fill="#FFBE2E"/>
    <path class="sh" d="M2.6 39 A5.4 5.4 0 1 0 13.4 39 A5.4 5.4 0 1 0 2.6 39 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M2.6 39 A5.4 5.4 0 1 0 13.4 39 A5.4 5.4 0 1 0 2.6 39 Z" fill="#FFBE2E"/>
    <path class="sh" d="M34.6 39 A5.4 5.4 0 1 0 45.4 39 A5.4 5.4 0 1 0 34.6 39 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M34.6 39 A5.4 5.4 0 1 0 45.4 39 A5.4 5.4 0 1 0 34.6 39 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="lines">
    <path class="gap" d="M25.3 22.61 A1.9 1.9 0 0 1 22.7 25.39 L7.7 11.39 A1.9 1.9 0 0 1 10.3 8.61 Z"/>
    <path d="M25.3 22.61 A1.9 1.9 0 0 1 22.7 25.39 L7.7 11.39 A1.9 1.9 0 0 1 10.3 8.61 Z"/>
    <path class="gap" d="M25.3 25.39 A1.9 1.9 0 0 1 22.7 22.61 L37.7 8.61 A1.9 1.9 0 0 1 40.3 11.39 Z"/>
    <path d="M25.3 25.39 A1.9 1.9 0 0 1 22.7 22.61 L37.7 8.61 A1.9 1.9 0 0 1 40.3 11.39 Z"/>
    <path class="gap" d="M22.7 22.61 A1.9 1.9 0 0 1 25.3 25.39 L10.3 39.39 A1.9 1.9 0 0 1 7.7 36.61 Z"/>
    <path d="M22.7 22.61 A1.9 1.9 0 0 1 25.3 25.39 L10.3 39.39 A1.9 1.9 0 0 1 7.7 36.61 Z"/>
    <path class="gap" d="M22.7 25.39 A1.9 1.9 0 0 1 25.3 22.61 L40.3 36.61 A1.9 1.9 0 0 1 37.7 39.39 Z"/>
    <path d="M22.7 25.39 A1.9 1.9 0 0 1 25.3 22.61 L40.3 36.61 A1.9 1.9 0 0 1 37.7 39.39 Z"/>
    </g>
    <g data-part="idea">
    <path class="gap" d="M14.4 24 A9.6 9.6 0 1 0 33.6 24 A9.6 9.6 0 1 0 14.4 24 Z"/>
    <path d="M14.4 24 A9.6 9.6 0 1 0 33.6 24 A9.6 9.6 0 1 0 14.4 24 Z"/>
    </g>
    <g data-part="ends">
    <path class="gap" d="M2.6 9 A5.4 5.4 0 1 0 13.4 9 A5.4 5.4 0 1 0 2.6 9 Z"/>
    <path d="M2.6 9 A5.4 5.4 0 1 0 13.4 9 A5.4 5.4 0 1 0 2.6 9 Z"/>
    <path class="gap" d="M34.6 9 A5.4 5.4 0 1 0 45.4 9 A5.4 5.4 0 1 0 34.6 9 Z"/>
    <path d="M34.6 9 A5.4 5.4 0 1 0 45.4 9 A5.4 5.4 0 1 0 34.6 9 Z"/>
    <path class="gap" d="M2.6 39 A5.4 5.4 0 1 0 13.4 39 A5.4 5.4 0 1 0 2.6 39 Z"/>
    <path d="M2.6 39 A5.4 5.4 0 1 0 13.4 39 A5.4 5.4 0 1 0 2.6 39 Z"/>
    <path class="gap" d="M34.6 39 A5.4 5.4 0 1 0 45.4 39 A5.4 5.4 0 1 0 34.6 39 Z"/>
    <path d="M34.6 39 A5.4 5.4 0 1 0 45.4 39 A5.4 5.4 0 1 0 34.6 39 Z"/>
    </g>`,
  line: `
    <g data-part="lines">
    <path class="s ac" d="M25.3 22.61 A1.9 1.9 0 0 1 22.7 25.39 L7.7 11.39 A1.9 1.9 0 0 1 10.3 8.61 Z"/>
    <path class="s ac" d="M25.3 25.39 A1.9 1.9 0 0 1 22.7 22.61 L37.7 8.61 A1.9 1.9 0 0 1 40.3 11.39 Z"/>
    <path class="s ac" d="M22.7 22.61 A1.9 1.9 0 0 1 25.3 25.39 L10.3 39.39 A1.9 1.9 0 0 1 7.7 36.61 Z"/>
    <path class="s ac" d="M22.7 25.39 A1.9 1.9 0 0 1 25.3 22.61 L40.3 36.61 A1.9 1.9 0 0 1 37.7 39.39 Z"/>
    </g>
    <g data-part="idea">
    <path class="s" d="M14.4 24 A9.6 9.6 0 1 0 33.6 24 A9.6 9.6 0 1 0 14.4 24 Z"/>
    </g>
    <g data-part="ends">
    <path class="s ac" d="M2.6 9 A5.4 5.4 0 1 0 13.4 9 A5.4 5.4 0 1 0 2.6 9 Z"/>
    <path class="s ac" d="M34.6 9 A5.4 5.4 0 1 0 45.4 9 A5.4 5.4 0 1 0 34.6 9 Z"/>
    <path class="s ac" d="M2.6 39 A5.4 5.4 0 1 0 13.4 39 A5.4 5.4 0 1 0 2.6 39 Z"/>
    <path class="s ac" d="M34.6 39 A5.4 5.4 0 1 0 45.4 39 A5.4 5.4 0 1 0 34.6 39 Z"/>
    </g>`,
  pen: { 0: "M24.29 24.27 L8.71 9.73", 1: "M23.71 24.27 L39.29 9.73", 2: "M24.29 23.73 L8.71 38.27", 3: "M23.71 23.73 L39.29 38.27", 4: [42.2, 6.2] },
  parts: { lines: null, idea: null, ends: null },
  motion: [
    { verb: "pop", part: "idea", scale: 1.12, sfx: "flap" },
    { verb: "pop", part: "ends", scale: 1.2, sfx: "dots", delay: 120 },
  ],
};
